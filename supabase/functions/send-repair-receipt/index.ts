import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { PDFDocument, rgb } from "https://esm.sh/pdf-lib@1.17.1";
import fontkit from "https://esm.sh/@pdf-lib/fontkit@1.1.1";
import { REGULAR_FONT_BASE64, BOLD_FONT_BASE64, TECH_SIGNATURE_BASE64 } from "./fonts.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// ========================================
// GREEK LABELS FOR PDF
// ========================================
const checklistLabels: Record<string, string> = {
  check_screen: "Οθόνη",
  check_battery: "Μπαταρία",
  check_charging_port: "Θύρα Φόρτισης",
  check_front_camera: "Μπροστινή Κάμερα",
  check_rear_camera: "Πίσω Κάμερα",
  check_faceid: "Face ID",
  check_touchid: "Touch ID",
  check_earpiece: "Ακουστικό",
  check_speakers: "Ηχεία",
  check_wifi: "Wi-Fi",
  check_bluetooth: "Bluetooth",
  check_buttons: "Κουμπιά",
  check_microphones: "Μικρόφωνα",
  check_proximity_sensor: "Αισθητήρας Εγγύτητας",
  check_liquid_contact: "Επαφή με υγρά",
};

const warrantyLabels: Record<string, string> = {
  "6 μήνες": "6 Μήνες",
  "Χωρίς εγγύηση": "Χωρίς Εγγύηση",
};

// ========================================
// MEMORY-EFFICIENT BASE64 TO UINT8ARRAY
// ========================================
function base64ToUint8Array(base64: string): Uint8Array {
  const cleanBase64 = base64.replace(/\s/g, '');
  const binaryString = atob(cleanBase64);
  const length = binaryString.length;
  const bytes = new Uint8Array(length);
  
  for (let i = 0; i < length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  
  return bytes;
}

// ========================================
// HELPER: FORMAT GREEK NAME FOR EMAIL (VOCATIVE CASE)
// ========================================
function formatGreekName(fullName: string): string {
  const firstName = fullName.trim().split(" ")[0];
  
  // Check if name ends with -ος (male Greek name in nominative case)
  if (firstName.endsWith("ος")) {
    // Convert to vocative case: -ος → -ο (e.g., Πέτρος → Πέτρο)
    return `Αγαπητέ ${firstName.slice(0, -2)}ο`;
  }
  
  // Check if name ends with -ης (male Greek name in nominative case)
  if (firstName.endsWith("ης")) {
    // Convert to vocative case: -ης → -η (e.g., Δημήτρης → Δημήτρη)
    return `Αγαπητέ ${firstName.slice(0, -2)}η`;
  }
  
  // For all other names (Greek female names, international names)
  return `Αγαπητέ/ή ${firstName}`;
}

// ========================================
// HELPER: LOAD GREEK FONTS (FROM BASE64)
// ========================================
function loadGreekFonts(): { regularBytes: Uint8Array; boldBytes: Uint8Array } {
  try {
    console.log("Loading Roboto TTF fonts from Base64...");
    
    const regularBytes = base64ToUint8Array(REGULAR_FONT_BASE64);
    const boldBytes = base64ToUint8Array(BOLD_FONT_BASE64);
    
    console.log("Fonts loaded successfully:", {
      regular: regularBytes.byteLength,
      bold: boldBytes.byteLength,
    });

    return { regularBytes, boldBytes };
  } catch (error) {
    console.error("Font loading error:", error);
    throw new Error(`Font loading failed: ${(error as Error).message}`);
  }
}

// ========================================
// HELPER: EMBED SIGNATURE IMAGE
// ========================================
async function embedSignature(
  pdfDoc: any,
  signatureBase64: string | null
): Promise<any | null> {
  if (!signatureBase64) return null;

  try {
    console.log("Processing signature...");
    
    let base64Data = signatureBase64;
    if (base64Data.includes(",")) {
      base64Data = base64Data.split(",")[1];
    }

    const bytes = base64ToUint8Array(base64Data);
    console.log("Signature bytes length:", bytes.length);

    const signatureImage = await pdfDoc.embedPng(bytes);
    console.log("Signature embedded successfully");
    
    return signatureImage;
  } catch (error) {
    console.error("Signature embedding error:", error);
    return null;
  }
}

// ========================================
// HELPER: WORD WRAP TEXT (CRITICAL FIX)
// ========================================
function wrapText(
  text: string,
  font: any,
  fontSize: number,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const width = font.widthOfTextAtSize(testLine, fontSize);

    if (width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
    
    // AGGRESSIVE FIX: If single word exceeds maxWidth, break it character-by-character
    while (font.widthOfTextAtSize(currentLine, fontSize) > maxWidth) {
      let fitChars = "";
      for (let i = 0; i < currentLine.length; i++) {
        const testChars = currentLine.substring(0, i + 1);
        if (font.widthOfTextAtSize(testChars, fontSize) <= maxWidth) {
          fitChars = testChars;
        } else {
          break;
        }
      }
      
      if (fitChars.length > 0) {
        lines.push(fitChars);
        currentLine = currentLine.substring(fitChars.length);
      } else {
        // Edge case: even single character is too wide
        lines.push(currentLine[0]);
        currentLine = currentLine.substring(1);
      }
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

// ========================================
// HELPER: DRAW VECTOR CHECKMARK
// ========================================
function drawVectorCheckmark(
  page: any,
  x: number,
  y: number,
  white: any,
  size: number = 8
) {
  // Draw white "V" shape using page.drawLine
  // Left stroke of V
  page.drawLine({
    start: { x: x + size * 0.25, y: y + size * 0.5 },
    end: { x: x + size * 0.45, y: y + size * 0.2 },
    thickness: 1.5,
    color: white,
  });
  
  // Right stroke of V
  page.drawLine({
    start: { x: x + size * 0.45, y: y + size * 0.2 },
    end: { x: x + size * 0.75, y: y + size * 0.7 },
    thickness: 1.5,
    color: white,
  });
}

// ========================================
// MAIN: GENERATE PDF
// ========================================
async function generatePDF(data: any) {
  console.log("=== STARTING PDF GENERATION ===");
  console.log("Data received:", {
    has_name: !!data.customer_name,
    has_email: !!data.email,
    has_signature: !!data.customer_signature,
    repair_number: data.repair_number,
    receipt_type: data.receipt_type,
    has_invoice_ref: !!data.invoice_ref,
  });

  // ========================================
  // CRITICAL PRIVACY REQUIREMENT:
  // The following fields must NEVER appear in the PDF:
  // - data.device_passcode (customer's device security code)
  // - data.internal_notes (technician-only internal notes)
  // These are for internal use only and exposing them would violate privacy
  // ========================================

  const pdfDoc = await PDFDocument.create();
  pdfDoc.registerFontkit(fontkit);

  const { regularBytes, boldBytes } = loadGreekFonts();
  const font = await pdfDoc.embedFont(regularBytes);
  const fontBold = await pdfDoc.embedFont(boldBytes);

  // ========================================
  // LOAD TECHNICIAN SIGNATURE
  // ========================================
  const techSigBytes = base64ToUint8Array(TECH_SIGNATURE_BASE64);
  const techSigImage = await pdfDoc.embedPng(techSigBytes);

  const page = pdfDoc.addPage([595, 842]);
  const { width, height } = page.getSize();

  // Colors
  const primaryBlue = rgb(0.0, 0.75, 1.0);
  const darkText = rgb(0.15, 0.15, 0.15);
  const grayText = rgb(0.5, 0.5, 0.5);
  const lightBg = rgb(0.96, 0.97, 0.98);
  const white = rgb(1, 1, 1);
  const green = rgb(0.13, 0.7, 0.4);

  // Margins
  const marginL = 50;
  const marginR = width - 50;
  const contentW = marginR - marginL;

  // ========================================
  // HEADER BAR
  // ========================================
  page.drawRectangle({
    x: 0,
    y: height - 100,
    width: width,
    height: 100,
    color: primaryBlue,
  });

  page.drawText("FixMyMobile", {
    x: marginL,
    y: height - 50,
    size: 28,
    font: fontBold,
    color: white,
  });

  // Business header - Professional info
  page.drawText("Υπηρεσίες Επισκευής Κινητών Συσκευών", {
    x: marginL,
    y: height - 67,
    size: 8,
    font: font,
    color: rgb(0.85, 0.9, 0.95),
  });

  page.drawText("Τηλ: 2103002616 | Web: fixmymobile.gr | Email: info@fixmymobile.gr", {
    x: marginL,
    y: height - 78,
    size: 7.5,
    font: font,
    color: rgb(0.85, 0.9, 0.95),
  });

  // ========================================
  // FIX #2: DYNAMIC TITLE BASED ON RECEIPT_TYPE (TOP RIGHT)
  // ========================================
  const pdfTitle = data.receipt_type === "receipt" 
    ? "ΔΕΛΤΙΟ ΠΑΡΑΛΑΒΗΣ"  // Receipt: Pickup document (NO WARRANTY)
    : "ΔΕΛΤΙΟ ΠΑΡΑΔΟΣΗΣ & ΕΓΓΥΗΣΗΣ";  // Delivery: Delivery & Warranty

  const titleWidth = fontBold.widthOfTextAtSize(pdfTitle, 13);
  page.drawText(pdfTitle, {
    x: marginR - titleWidth,
    y: height - 50,
    size: 13,
    font: fontBold,
    color: white,
  });

  // ========================================
  // REPAIR NUMBER CARD (PDF HEADER FIX - MOVED LOWER)
  // ========================================
  let y = height - 140; // Moved down from 125 to 140 for safe distance from header
  
  page.drawRectangle({
    x: marginL,
    y: y - 10,
    width: contentW,
    height: 40,
    color: lightBg,
    borderColor: rgb(0.85, 0.85, 0.9),
    borderWidth: 1,
  });

  page.drawText(`Αρ. Δελτίου: ${data.repair_number || "—"}`, {
    x: marginL + 15,
    y: y + 10,
    size: 14,
    font: fontBold,
    color: primaryBlue,
  });

  const dateStr = new Date().toLocaleString("el-GR", { dateStyle: 'short', timeStyle: 'short' });
  page.drawText(`Ημερομηνία: ${dateStr}`, {
    x: marginL + 15,
    y: y - 5,
    size: 9,
    font: font,
    color: grayText,
  });

  // Invoice Reference (if exists) - Right side
  if (data.invoice_ref && data.invoice_ref.trim()) {
    const invoiceText = `Σχετικό Παραστατικό: ${data.invoice_ref}`;
    const invoiceWidth = font.widthOfTextAtSize(invoiceText, 9);
    page.drawText(invoiceText, {
      x: marginR - invoiceWidth - 15,
      y: y + 10,
      size: 9,
      font: fontBold,
      color: rgb(0.2, 0.5, 0.9),
    });
  }

  y -= 55;

  // ========================================
  // HELPER FUNCTIONS FOR SECTIONS
  // ========================================
  function drawSectionTitle(title: string) {
    page.drawRectangle({
      x: marginL,
      y: y - 5,
      width: contentW,
      height: 20,
      color: rgb(0.93, 0.95, 0.97),
    });
    page.drawText(title, {
      x: marginL + 12,
      y: y,
      size: 10,
      font: fontBold,
      color: primaryBlue,
    });
    y -= 24;
  }

  function drawField(label: string, value: string) {
    const labelText = `${label}:`;
    const labelWidth = font.widthOfTextAtSize(labelText, 9);
    
    page.drawText(labelText, {
      x: marginL + 12,
      y: y,
      size: 9,
      font: fontBold,
      color: darkText,
    });

    page.drawText(value || "—", {
      x: marginL + 12 + labelWidth + 5,
      y: y,
      size: 9,
      font: font,
      color: darkText,
    });

    y -= 13;
  }

  // ========================================
  // CUSTOMER INFO
  // ========================================
  drawSectionTitle("ΣΤΟΙΧΕΙΑ ΠΕΛΑΤΗ");
  drawField("Ονοματεπώνυμο", data.customer_name || "");
  drawField("Τηλέφωνο", data.phone || "");
  drawField("Email", data.email || "");

  y -= 6;

  // ========================================
  // DEVICE INFO
  // ========================================
  drawSectionTitle("ΣΤΟΙΧΕΙΑ ΣΥΣΚΕΥΗΣ");
  drawField("Μοντέλο", data.device_model || "");
  drawField("IMEI", data.imei || "");

  y -= 6;

  // ========================================
  // TECHNICAL CHECKLIST
  // ========================================
  drawSectionTitle("ΤΕΧΝΙΚΟΣ ΕΛΕΓΧΟΣ");

  const checklistEntries = Object.entries(checklistLabels);
  const colWidth = (contentW - 25) / 2;

  for (let i = 0; i < checklistEntries.length; i++) {
    const [key, label] = checklistEntries[i];
    const isChecked = data[key] === true;
    const col = i % 2;
    const x = marginL + 15 + col * colWidth;

    // Checkbox
    page.drawRectangle({
      x: x,
      y: y - 2,
      width: 11,
      height: 11,
      borderWidth: 1,
      borderColor: rgb(0.6, 0.6, 0.6),
      color: white,
    });

    if (isChecked) {
      // Green background
      page.drawRectangle({
        x: x + 1.5,
        y: y - 0.5,
        width: 8,
        height: 8,
        color: green,
      });
      
      // Vector checkmark (white V shape using drawLine)
      drawVectorCheckmark(page, x + 1.5, y - 0.5, white, 8);
    }

    // Label
    page.drawText(label, {
      x: x + 16,
      y: y,
      size: 8,
      font: font,
      color: darkText,
    });

    // Move to next row after every 2 items
    if (col === 1 || i === checklistEntries.length - 1) {
      y -= 14;
    }
  }

  y -= 6;

  // ========================================
  // FIX #2: CONDITIONAL COST & WARRANTY SECTION
  // Only show warranty for delivery receipts
  // ========================================
  if (data.receipt_type === "delivery") {
    // DELIVERY: Show both cost and warranty
    drawSectionTitle("ΚΟΣΤΟΣ & ΕΓΓΥΗΣΗ");
    
    const costStr = data.repair_cost
      ? `${Number(data.repair_cost).toFixed(2)} €`
      : "—";
    drawField("Κόστος Επισκευής", costStr);

    const warrantyStr =
      warrantyLabels[data.warranty_duration] || data.warranty_duration || "—";
    drawField("Εγγύηση", warrantyStr);

    y -= 6;
  } else {
    // RECEIPT: Show only cost (no warranty)
    drawSectionTitle("ΚΟΣΤΟΣ ΕΠΙΣΚΕΥΗΣ");
    
    const costStr = data.repair_cost
      ? `${Number(data.repair_cost).toFixed(2)} €`
      : "—";
    drawField("Κόστος", costStr);

    y -= 6;
  }

  // ========================================
  // M360 DIAGNOSTIC REPORT URL (only if exists)
  // ========================================
  if (data.m360_url && data.m360_url.trim()) {
    drawSectionTitle("ΑΝΑΦΟΡΑ ΔΙΑΓΝΩΣΤΙΚΟΥ");
    
    const m360Lines = wrapText(data.m360_url, font, 8, contentW - 30);
    
    for (const line of m360Lines) {
      page.drawText(line, {
        x: marginL + 15,
        y: y,
        size: 8,
        font: font,
        color: primaryBlue,
      });
      y -= 11; // CRITICAL: Properly decrease y for each line
    }

    y -= 6;
  }

  // ========================================
  // FIX #3: NOTES WITH PROPER WORD WRAP
  // ========================================
  if (data.notes && data.notes.trim()) {
    drawSectionTitle("ΠΑΡΑΤΗΡΗΣΕΙΣ");
    
    // Use wrapText to properly wrap within margins
    const noteLines = wrapText(data.notes, font, 8, contentW - 30);
    
    // CRITICAL: For every line, decrease y by line height
    for (const line of noteLines) {
      page.drawText(line, {
        x: marginL + 15,
        y: y,
        size: 8,
        font: font,
        color: darkText,
      });
      y -= 11; // CRITICAL: Move down for next line (line height)
    }

    y -= 6;
  }

  // ========================================
  // SIGNATURES (with clearance from notes)
  // ========================================
  const sigY = Math.max(y - 30, 220);
  
  page.drawLine({
    start: { x: marginL, y: sigY + 40 },
    end: { x: marginR, y: sigY + 40 },
    thickness: 0.5,
    color: rgb(0.85, 0.85, 0.85),
  });

  // Technician signature (left)
  page.drawText("Υπογραφή Τεχνικού", {
    x: marginL,
    y: sigY + 28,
    size: 9,
    font: fontBold,
    color: darkText,
  });

  page.drawLine({
    start: { x: marginL, y: sigY + 5 },
    end: { x: marginL + 160, y: sigY + 5 },
    thickness: 0.5,
    color: rgb(0.7, 0.7, 0.7),
  });

  // Draw technician signature image (perfectly aligned with customer signature)
  const techSigDims = techSigImage.scaleToFit(120, 45);
  page.drawImage(techSigImage, {
    x: marginL,
    y: sigY - 35,
    width: techSigDims.width,
    height: techSigDims.height,
  });

  // Customer signature (right)
  const customerSigX = marginR - 170;
  
  page.drawText("Υπογραφή Πελάτη", {
    x: customerSigX,
    y: sigY + 28,
    size: 9,
    font: fontBold,
    color: darkText,
  });

  page.drawLine({
    start: { x: customerSigX, y: sigY + 5 },
    end: { x: marginR, y: sigY + 5 },
    thickness: 0.5,
    color: rgb(0.7, 0.7, 0.7),
  });

  // Embed customer signature if available
  const signatureImage = await embedSignature(pdfDoc, data.customer_signature);
  
  if (signatureImage) {
    const sigDims = signatureImage.scale(0.30);
    const sigW = Math.min(sigDims.width, 140);
    const sigH = Math.min(sigDims.height, 40);

    page.drawImage(signatureImage, {
      x: customerSigX + 5,
      y: sigY - 35,
      width: sigW,
      height: sigH,
    });
  }

  // ========================================
  // FOOTER - LEGAL TERMS & CONDITIONS
  // ========================================
  
  // Define legal terms starting position (above copyright footer)
  let legalY = 180;
  
  // Separator line above legal terms
  page.drawLine({
    start: { x: marginL, y: legalY + 10 },
    end: { x: marginR, y: legalY + 10 },
    thickness: 0.3,
    color: rgb(0.85, 0.85, 0.85),
  });
  
  // Legal section title
  page.drawText("ΟΡΟΙ ΕΠΙΣΚΕΥΗΣ & ΕΓΓΥΗΣΗΣ", {
    x: marginL,
    y: legalY - 2,
    size: 7.5,
    font: fontBold,
    color: darkText,
  });
  
  legalY -= 14;
  
  // Legal terms text
  const legalTerms = [
    "1. Δεδομένα: Η εταιρεία δεν φέρει καμία ευθύνη για απώλεια δεδομένων. Ο πελάτης οφείλει να έχει κρατήσει αντίγραφο ασφαλείας (backup) πριν την παράδοση της συσκευής.",
    "2. Εγκατάλειψη: Συσκευές που δεν παραλαμβάνονται εντός έξι (6) μηνών από την ημερομηνία ειδοποίησης του πελάτη, θεωρούνται αζήτητες. Η εταιρεία διατηρεί το δικαίωμα ανακύκλωσης ή διάθεσής τους για την κάλυψη των εξόδων φύλαξης.",
    "3. Εγγύηση: Η εγγύηση καλύπτει αποκλειστικά το ανταλλακτικό και την εργασία. Η εγγύηση παύει να ισχύει σε περίπτωση πτώσης, επαφής με υγρασία ή παρέμβασης στη συσκευή από τρίτο τεχνικό.",
    "4. Στεγανότητα: Μετά το άνοιγμα της συσκευής για έλεγχο ή επισκευή, η εργοστασιακή στεγανότητα (αδιαβροχοποίηση) παύει να υφίσταται.",
    "5. Προσωπικά Δεδομένα (GDPR): Τα στοιχεία σας και οι κωδικοί πρόσβασης χρησιμοποιούνται αποκλειστικά για τον τεχνικό έλεγχο και δεν διαβιβάζονται σε τρίτους."
  ];
  
  for (const term of legalTerms) {
    const termLines = wrapText(term, font, 6.5, contentW);
    
    for (const line of termLines) {
      page.drawText(line, {
        x: marginL,
        y: legalY,
        size: 6.5,
        font: font,
        color: grayText,
      });
      legalY -= 7.5;
    }
    
    legalY -= 2; // Small gap between terms
  }

  // ========================================
  // FOOTER - COPYRIGHT
  // ========================================
  page.drawText("© FixMyMobile — fixmymobile.gr — info@fixmymobile.gr", {
    x: marginL,
    y: 20,
    size: 7,
    font: font,
    color: grayText,
  });

  console.log("Saving PDF...");
  const pdfBytes = await pdfDoc.save();
  console.log("PDF saved, size:", pdfBytes.length);

  return pdfBytes;
}

// ========================================
// HELPER: UPLOAD PDF TO PRIVATE SUPABASE STORAGE
// ========================================
async function uploadPDFToStorage(
  supabaseClient: any,
  pdfBytes: Uint8Array,
  repairNumber: string
): Promise<{ filePath: string; signedUrl: string }> {
  console.log("=== UPLOADING PDF TO PRIVATE SUPABASE STORAGE ===");
  
  const filename = `${repairNumber}.pdf`;
  const bucketName = "repair-receipts";

  try {
    const { data, error } = await supabaseClient.storage
      .from(bucketName)
      .upload(filename, pdfBytes, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (error) {
      console.error("Storage upload error:", error);
      throw new Error(`Storage upload failed: ${error.message}`);
    }

    console.log("PDF uploaded successfully to private bucket:", data);

    const { data: signedUrlData, error: signedUrlError } = await supabaseClient.storage
      .from(bucketName)
      .createSignedUrl(filename, 3600);

    if (signedUrlError) {
      console.error("Signed URL generation error:", signedUrlError);
      throw new Error(`Signed URL generation failed: ${signedUrlError.message}`);
    }

    console.log("Signed URL generated successfully (expires in 1 hour)");

    return {
      filePath: filename,
      signedUrl: signedUrlData.signedUrl,
    };
  } catch (error) {
    console.error("Upload to storage error:", error);
    throw error;
  }
}

// ========================================
// HELPER: UPDATE DATABASE WITH PDF PATH
// ========================================
async function updateRepairPDFUrl(
  supabaseClient: any,
  repairNumber: string,
  filePath: string
): Promise<void> {
  console.log("=== UPDATING DATABASE WITH PDF PATH ===");

  try {
    const { error } = await supabaseClient
      .from("repairs")
      .update({ pdf_url: filePath })
      .eq("repair_number", repairNumber);

    if (error) {
      console.error("Database update error:", error);
      throw new Error(`Database update failed: ${error.message}`);
    }

    console.log("Database updated successfully with file path:", filePath);
  } catch (error) {
    console.error("Update database error:", error);
    throw error;
  }
}

// ========================================
// HELPER: SEND EMAIL VIA RESEND
// ========================================
async function sendEmail(
  apiKey: string,
  data: any,
  pdfBytes: Uint8Array
): Promise<any> {
  console.log("=== SENDING EMAIL VIA RESEND ===");

  let pdfBase64 = "";
  const chunkSize = 8192;
  
  for (let i = 0; i < pdfBytes.length; i += chunkSize) {
    const chunk = pdfBytes.slice(i, i + chunkSize);
    pdfBase64 += String.fromCharCode(...chunk);
  }
  pdfBase64 = btoa(pdfBase64);
  
  const filename = `FixMyMobile_${data.repair_number || "receipt"}.pdf`;

  // FIX #1: Format Greek name for email greeting with vocative case
  const greeting = formatGreekName(data.customer_name);

  // Dynamic email text based on receipt_type
  const emailBodyText = data.receipt_type === "receipt"
    ? "Σας επισυνάπτουμε το δελτίο παραλαβής για τη συσκευή σας."
    : "Σας επισυνάπτουμε το δελτίο παράδοσης & εγγύησης για τη συσκευή σας.";

  const emailHTML = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: linear-gradient(135deg, #00BFFF 0%, #00A0D0 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 32px; font-weight: 700;">FixMyMobile</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 14px;">Επαγγελματική Επισκευή Συσκευών</p>
      </div>
      
      <div style="background: white; padding: 40px 30px; border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 8px 8px;">
        <p style="font-size: 16px; margin: 0 0 20px 0;">${greeting},</p>
        
        <p style="font-size: 15px; line-height: 1.6; color: #555;">
          Σας ευχαριστούμε που επιλέξατε την <strong>FixMyMobile</strong>! 
          ${emailBodyText}
        </p>
        
        <div style="background: #f5f7fa; padding: 20px; border-radius: 8px; margin: 25px 0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #666; font-size: 14px;">Αρ. Δελτίου:</td>
              <td style="padding: 8px 0; text-align: right; font-weight: 600; color: #00BFFF;">${data.repair_number || "—"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-size: 14px;">Συσκευή:</td>
              <td style="padding: 8px 0; text-align: right; font-weight: 600;">${data.device_model || "—"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-size: 14px;">Ημερομηνία:</td>
              <td style="padding: 8px 0; text-align: right; font-weight: 600;">${new Date().toLocaleDateString("el-GR")}</td>
            </tr>
          </table>
        </div>
        
        <p style="font-size: 14px; line-height: 1.6; color: #666; margin: 25px 0;">
          Το συνημμένο PDF περιλαμβάνει πλήρη στοιχεία της επισκευής, τεχνικό έλεγχο και όρους εγγύησης. 
          Παρακαλούμε φυλάξτε το για μελλοντική αναφορά.
        </p>
        
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
        
        <p style="font-size: 15px; margin: 0 0 15px 0;">
          <strong>Χρειάζεστε βοήθεια;</strong>
        </p>
        <p style="font-size: 14px; color: #666; line-height: 1.6; margin: 0;">
          Επικοινωνήστε μαζί μας:<br>
          📧 <a href="mailto:info@fixmymobile.gr" style="color: #00BFFF; text-decoration: none;">info@fixmymobile.gr</a><br>
          🌐 <a href="https://fixmymobile.gr" style="color: #00BFFF; text-decoration: none;">fixmymobile.gr</a>
        </p>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; text-align: center;">
          <p style="font-size: 13px; color: #999; margin: 0;">
            Με εκτίμηση,<br>
            <strong style="color: #00BFFF;">FixMyMobile Team</strong>
          </p>
        </div>
      </div>
      
      <div style="text-align: center; padding: 20px; font-size: 12px; color: #999;">
        <p style="margin: 0;">© ${new Date().getFullYear()} FixMyMobile. Με την επιφύλαξη παντός δικαιώματος.</p>
      </div>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "FixMyMobile <info@fixmymobile.gr>",
      to: [data.email],
      subject: `Δελτίο Επισκευής ${data.repair_number || ""}`,
      html: emailHTML,
      attachments: [
        {
          filename: filename,
          content: pdfBase64,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Resend API error:", response.status, errorText);
    throw new Error(`Resend API error ${response.status}: ${errorText}`);
  }

  const result = await response.json();
  console.log("Email sent successfully:", result);
  return result;
}

// ========================================
// MAIN HANDLER
// ========================================
serve(async (req) => {
  console.log("--- VERSION: 10.0 - Technician Signature Integration ---");
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("=== EDGE FUNCTION INVOKED ===");
    console.log("Method:", req.method);

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!resendApiKey) {
      throw new Error("RESEND_API_KEY not configured in environment");
    }

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not configured in environment");
    }

    const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);

    const data = await req.json();
    console.log("Request data:", {
      repair_number: data.repair_number,
      customer_name: data.customer_name,
      email: data.email,
      has_signature: !!data.customer_signature,
      receipt_type: data.receipt_type,
    });

    if (!data.email || !data.customer_name || !data.repair_number) {
      throw new Error("Missing required fields: email, customer_name, or repair_number");
    }

    const pdfBytes = await generatePDF(data);

    const { filePath, signedUrl } = await uploadPDFToStorage(
      supabaseClient,
      pdfBytes,
      data.repair_number
    );

    await updateRepairPDFUrl(supabaseClient, data.repair_number, filePath);

    const emailResult = await sendEmail(resendApiKey, data, pdfBytes);

    return new Response(
      JSON.stringify({
        success: true,
        emailId: emailResult?.id,
        pdf_url: filePath,
        pdf_signed_url: signedUrl,
        message: "PDF generated, uploaded to private storage, database updated, and email sent successfully",
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error("=== ERROR ===");
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);

    return new Response(
      JSON.stringify({
        error: error.message || "Unknown error occurred",
        details: error.stack,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
