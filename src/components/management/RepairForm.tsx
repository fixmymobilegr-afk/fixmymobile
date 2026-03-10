// src/components/RepairForm.tsx
// ──────────────────────────────────────────────────────────────
// Refactored to:
//  • Use the new normalized schema (part_cost / service_fee / total_price)
//  • Call the process-repair Edge Function for new repairs (atomic)
//  • Direct Supabase update for edits (customer + repair tables)
//  • Pass checklist_data as a JSONB payload (not flat columns)
// ──────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  Loader2,
  FilePlus,
  Save,
  Eraser,
  PenTool,
  FileInput,
  FileOutput,
  Euro,
} from "lucide-react";
import TechnicalChecklist, {
  defaultChecklist,
  type ChecklistState,
} from "./TechnicalChecklist";

// ── Zod validation schema ──────────────────────────────────
const repairSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(1, "Το ονοματεπώνυμο είναι υποχρεωτικό")
    .max(100),
  phone: z
    .string()
    .trim()
    .min(10, "Το τηλέφωνο πρέπει να είναι 10 ψηφία")
    .max(10, "Το τηλέφωνο πρέπει να είναι 10 ψηφία"),
  email: z.string().trim().email("Μη έγκυρη διεύθυνση email").max(255),
  customer_address: z.string().max(500).optional(),
  device_brand: z.string().trim().max(100).optional(),
  device_model: z
    .string()
    .trim()
    .min(1, "Το μοντέλο συσκευής είναι υποχρεωτικό")
    .max(100),
  imei: z.string().regex(/^\d{15}$/, "Το IMEI πρέπει να είναι 15 ψηφία"),
  problem_description: z.string().max(300).optional(),
  part_cost: z.number().min(0, "Το κόστος δεν μπορεί να είναι αρνητικό"),
  service_fee: z.number().min(0, "Το κόστος δεν μπορεί να είναι αρνητικό"),
  warranty_duration: z.enum(["6 μήνες", "Χωρίς εγγύηση"]),
  diagnostic_link: z
    .string()
    .url("Μη έγκυρος σύνδεσμος")
    .max(500)
    .optional()
    .or(z.literal("")),
  m360_url: z
    .string()
    .url("Μη έγκυρος σύνδεσμος")
    .max(500)
    .optional()
    .or(z.literal("")),
  receipt_type: z.enum(["receipt", "delivery"]),
  device_passcode: z.string().max(100).optional(),
  pickup_address: z.string().max(500).optional(),
  delivery_address: z.string().max(500).optional(),
  invoice_ref: z.string().max(100).optional(),
  internal_notes: z.string().max(1000).optional(),
});

type RepairFormData = z.infer<typeof repairSchema>;

// ── EditRepairData shape (matches new schema JOIN result) ──
export interface EditRepairData {
  id: string;
  repair_number: string;
  customer_id: string;
  // Flattened customer fields (from JOIN)
  customer_name: string;
  phone: string;
  email: string;
  customer_address?: string;
  // Repair fields
  device_brand?: string | null;
  device_model: string;
  imei: string;
  problem_description: string | null;
  part_cost: number;
  service_fee: number;
  total_price: number;
  warranty_duration: string;
  diagnostic_link: string | null;
  m360_url?: string | null;
  receipt_type?: string;
  device_passcode?: string | null;
  pickup_address?: string | null;
  delivery_address?: string | null;
  invoice_ref?: string | null;
  internal_notes?: string | null;
  customer_signature?: string | null;
  checklist_data?: ChecklistState;
  [key: string]: unknown;
}

interface RepairFormProps {
  onRepairCreated: () => void;
  editingRepair?: EditRepairData | null;
  onCancelEdit?: () => void;
}

// ──────────────────────────────────────────────────────────────
const RepairForm = ({
  onRepairCreated,
  editingRepair,
  onCancelEdit,
}: RepairFormProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  // Signature canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [signatureImage, setSignatureImage] = useState<string | null>(null);

  // Checklist
  const [checklist, setChecklist] = useState<ChecklistState>(defaultChecklist);

  // Form state
  const emptyForm = {
    customer_name: "",
    phone: "",
    email: "",
    customer_address: "",
    device_brand: "",
    device_model: "",
    imei: "",
    problem_description: "",
    part_cost: "",
    service_fee: "",
    warranty_duration: "" as string,
    diagnostic_link: "",
    m360_url: "",
    receipt_type: "receipt" as string,
    device_passcode: "",
    pickup_address: "",
    delivery_address: "",
    invoice_ref: "",
    internal_notes: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── Computed total preview ─────────────────────────────
  const totalPreview =
    (parseFloat(formData.part_cost || "0") || 0) +
    (parseFloat(formData.service_fee || "0") || 0);

  // ── Populate form when editing ─────────────────────────
  useEffect(() => {
    if (editingRepair) {
      setFormData({
        customer_name: editingRepair.customer_name ?? "",
        phone: editingRepair.phone ?? "",
        email: editingRepair.email ?? "",
        customer_address: editingRepair.customer_address ?? "",
        device_brand: editingRepair.device_brand ?? "",
        device_model: editingRepair.device_model ?? "",
        imei: editingRepair.imei ?? "",
        problem_description: editingRepair.problem_description ?? "",
        part_cost: String(editingRepair.part_cost ?? ""),
        service_fee: String(editingRepair.service_fee ?? ""),
        warranty_duration: editingRepair.warranty_duration ?? "",
        diagnostic_link: editingRepair.diagnostic_link ?? "",
        m360_url: editingRepair.m360_url ?? "",
        receipt_type: editingRepair.receipt_type ?? "receipt",
        device_passcode: editingRepair.device_passcode ?? "",
        pickup_address: editingRepair.pickup_address ?? "",
        delivery_address: editingRepair.delivery_address ?? "",
        invoice_ref: editingRepair.invoice_ref ?? "",
        internal_notes: editingRepair.internal_notes ?? "",
      });
      setChecklist(editingRepair.checklist_data ?? defaultChecklist);
      setSignatureImage(editingRepair.customer_signature ?? null);
      setErrors({});
    }
  }, [editingRepair]);

  // ── Helpers ────────────────────────────────────────────
  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setChecklist(defaultChecklist);
    setSignatureImage(null);
    setErrors({});
  };

  const handleSelectAll = () => {
    const allExceptLiquidChecked = Object.keys(checklist).every((key) => {
      if (key === "check_liquid_contact") return true;
      return checklist[key as keyof ChecklistState];
    });

    if (allExceptLiquidChecked) {
      setChecklist(
        Object.fromEntries(
          Object.keys(checklist).map((k) => [k, false])
        ) as ChecklistState
      );
    } else {
      setChecklist(
        Object.fromEntries(
          Object.keys(checklist).map((k) => [k, k !== "check_liquid_contact"])
        ) as ChecklistState
      );
    }
  };

  // ── Signature canvas helpers ───────────────────────────
  const getPointerPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY =
      "touches" in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const pos = getPointerPos(e);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawing) return;
    const pos = getPointerPos(e);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const blank = document.createElement("canvas");
      blank.width = canvas.width;
      blank.height = canvas.height;
      if (canvas.toDataURL() !== blank.toDataURL()) {
        setSignatureImage(canvas.toDataURL("image/png"));
      }
      setIsModalOpen(false);
    }
  };

  const clearCanvas = () => {
    setSignatureImage(null);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // ── Parse & validate ───────────────────────────────────
  const parseFormData = (): RepairFormData | null => {
    const result = repairSchema.safeParse({
      ...formData,
      part_cost: parseFloat(formData.part_cost || "0"),
      service_fee: parseFloat(formData.service_fee || "0"),
      problem_description: formData.problem_description || undefined,
      diagnostic_link: formData.diagnostic_link || undefined,
      m360_url: formData.m360_url || undefined,
      device_passcode: formData.device_passcode || undefined,
      customer_address: formData.customer_address || undefined,
      device_brand: formData.device_brand || undefined,
      pickup_address: formData.pickup_address || undefined,
      delivery_address: formData.delivery_address || undefined,
      invoice_ref: formData.invoice_ref || undefined,
      internal_notes: formData.internal_notes || undefined,
    });

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) newErrors[String(err.path[0])] = err.message;
      });
      setErrors(newErrors);
      toast({
        title: "Σφάλμα Επικύρωσης",
        description: "Παρακαλώ διορθώστε τα σφάλματα στη φόρμα.",
        variant: "destructive",
      });
      return null;
    }

    return result.data;
  };

  // ── SUBMIT ─────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.id) {
      toast({
        title: "Σφάλμα",
        description: "Δεν είστε συνδεδεμένος",
        variant: "destructive",
      });
      return;
    }

    if (!signatureImage) {
      toast({
        title: "Υπογραφή Απαιτείται",
        description: "Παρακαλώ συμπληρώστε την υπογραφή του πελάτη",
        variant: "destructive",
      });
      return;
    }

    const parsed = parseFormData();
    if (!parsed) return;

    setLoading(true);

    try {
      // ── EDIT ──────────────────────────────────────────
      if (editingRepair) {
        // 1. Update customer record
        const { error: custErr } = await supabase
          .from("customers")
          .update({
            full_name: parsed.customer_name,
            email: parsed.email,
            ...(parsed.customer_address ? { address: parsed.customer_address } : {}),
          })
          .eq("id", editingRepair.customer_id);

        if (custErr) throw custErr;

        // 2. Update repair record
        const { error: repairErr } = await supabase
          .from("repairs")
          .update({
            device_brand: parsed.device_brand ?? null,
            device_model: parsed.device_model,
            imei: parsed.imei,
            problem_description: parsed.problem_description ?? null,
            part_cost: parsed.part_cost,
            service_fee: parsed.service_fee,
            checklist_data: checklist,
            warranty_duration: parsed.warranty_duration,
            receipt_type: parsed.receipt_type,
            diagnostic_link: parsed.diagnostic_link ?? null,
            m360_url: parsed.m360_url ?? null,
            device_passcode: parsed.device_passcode ?? null,
            pickup_address: parsed.pickup_address ?? null,
            delivery_address: parsed.delivery_address ?? null,
            invoice_ref: parsed.invoice_ref ?? null,
            internal_notes: parsed.internal_notes ?? null,
            customer_signature: signatureImage,
          })
          .eq("id", editingRepair.id);

        if (repairErr) throw repairErr;

        toast({
          title: "Επιτυχής Ενημέρωση",
          description: "Το δελτίο ενημερώθηκε επιτυχώς.",
        });
        resetForm();
        onRepairCreated();
        return;
      }

      // ── CREATE (via Edge Function) ────────────────────
      const { data: fnData, error: fnError } =
        await supabase.functions.invoke("process-repair", {
          body: {
            // Customer
            customer_name: parsed.customer_name,
            phone: parsed.phone,
            email: parsed.email,
            customer_address: parsed.customer_address ?? null,
            // Device
            device_brand: parsed.device_brand ?? null,
            device_model: parsed.device_model,
            imei: parsed.imei,
            // Repair
            problem_description: parsed.problem_description ?? null,
            status: "pending",
            part_cost: parsed.part_cost,
            service_fee: parsed.service_fee,
            checklist_data: checklist,
            warranty_duration: parsed.warranty_duration,
            receipt_type: parsed.receipt_type,
            diagnostic_link: parsed.diagnostic_link ?? null,
            m360_url: parsed.m360_url ?? null,
            device_passcode: parsed.device_passcode ?? null,
            pickup_address: parsed.pickup_address ?? null,
            delivery_address: parsed.delivery_address ?? null,
            invoice_ref: parsed.invoice_ref ?? null,
            internal_notes: parsed.internal_notes ?? null,
            customer_signature: signatureImage,
          },
        });

      if (fnError) throw fnError;

      if (!fnData?.success) {
        throw new Error(fnData?.error ?? "Edge Function αποτυχία");
      }

      // Optionally trigger PDF/email via the existing send-repair-receipt function
      // (pass the returned repair_number + customer info for the receipt)
      const repairNumber: string = fnData.repair_number;
      const { error: receiptErr } = await supabase.functions.invoke(
        "send-repair-receipt",
        {
          body: {
            repair_number: repairNumber,
            customer_name: parsed.customer_name,
            email: parsed.email,
            device_model: parsed.device_model,
            receipt_type: parsed.receipt_type,
            warranty_duration: parsed.warranty_duration,
            imei: parsed.imei,
            part_cost: parsed.part_cost,
            service_fee: parsed.service_fee,
            total_price: fnData.total_price,
            problem_description: parsed.problem_description ?? null,
            diagnostic_link: parsed.diagnostic_link ?? null,
            m360_url: parsed.m360_url ?? null,
            device_passcode: parsed.device_passcode ?? null,
            pickup_address: parsed.pickup_address ?? null,
            delivery_address: parsed.delivery_address ?? null,
            invoice_ref: parsed.invoice_ref ?? null,
            checklist_data: checklist,
            customer_signature: signatureImage,
            created_at: new Date().toISOString(),
          },
        }
      );

      if (receiptErr) {
        toast({
          title: "Η επισκευή αποθηκεύτηκε",
          description: "Αλλά υπήρξε πρόβλημα με την αποστολή email.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Δελτίο Επισκευής",
          description: `Το δελτίο ${repairNumber} δημιουργήθηκε και στάλθηκε`,
        });
      }

      resetForm();
      onRepairCreated();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Αποτυχία";
      toast({ title: "Σφάλμα", description: message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "bg-muted border-border text-foreground placeholder:text-muted-foreground";

  // ── Render ─────────────────────────────────────────────
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          {editingRepair ? (
            <>
              <Save className="h-5 w-5 text-primary" /> Επεξεργασία Δελτίου
            </>
          ) : (
            <>
              <FilePlus className="h-5 w-5 text-primary" /> Νέο Δελτίο Επισκευής
            </>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Receipt type */}
          <div className="space-y-2">
            <Label>Τύπος Δελτίου *</Label>
            <Select
              value={formData.receipt_type}
              onValueChange={(v) => updateField("receipt_type", v)}
            >
              <SelectTrigger className={inputClass}>
                <SelectValue placeholder="Επιλέξτε τύπο δελτίου" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="receipt">
                  <div className="flex items-center gap-2">
                    <FileOutput className="h-4 w-4" />
                    <span>Δελτίο Παραλαβής</span>
                  </div>
                </SelectItem>
                <SelectItem value="delivery">
                  <div className="flex items-center gap-2">
                    <FileInput className="h-4 w-4" />
                    <span>Δελτίο Παράδοσης</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Παραλαβή: Χωρίς εγγύηση στο PDF | Παράδοση: Με εγγύηση στο PDF
            </p>
          </div>

          {/* Customer info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Ονοματεπώνυμο Πελάτη *</Label>
              <Input
                value={formData.customer_name}
                onChange={(e) => updateField("customer_name", e.target.value)}
                placeholder="Όνομα Επώνυμο"
                className={inputClass}
              />
              {errors.customer_name && (
                <p className="text-destructive text-xs">{errors.customer_name}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Τηλέφωνο *</Label>
              <Input
                value={formData.phone}
                onChange={(e) =>
                  updateField("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="69XXXXXXXX"
                maxLength={10}
                className={inputClass}
              />
              {errors.phone && (
                <p className="text-destructive text-xs">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Email *</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="pelatis@email.com"
              className={inputClass}
            />
            {errors.email && (
              <p className="text-destructive text-xs">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Διεύθυνση Πελάτη</Label>
            <Input
              value={formData.customer_address}
              onChange={(e) => updateField("customer_address", e.target.value)}
              placeholder="Οδός, Πόλη, ΤΚ"
              className={inputClass}
            />
          </div>

          {/* Device info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Μάρκα Συσκευής</Label>
              <Input
                value={formData.device_brand}
                onChange={(e) => updateField("device_brand", e.target.value)}
                placeholder="Apple, Samsung, κ.λπ."
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label>Μοντέλο Συσκευής *</Label>
              <Input
                value={formData.device_model}
                onChange={(e) => updateField("device_model", e.target.value)}
                placeholder="iPhone 15 Pro"
                className={inputClass}
              />
              {errors.device_model && (
                <p className="text-destructive text-xs">{errors.device_model}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>IMEI *</Label>
            <Input
              value={formData.imei}
              onChange={(e) =>
                updateField("imei", e.target.value.replace(/\D/g, "").slice(0, 15))
              }
              placeholder="15 ψηφία"
              maxLength={15}
              className={inputClass}
            />
            {errors.imei && (
              <p className="text-destructive text-xs">{errors.imei}</p>
            )}
          </div>

          {/* Device passcode */}
          <div className="space-y-2">
            <Label>Κωδικός / Μοτίβο</Label>
            <Input
              value={formData.device_passcode}
              onChange={(e) => updateField("device_passcode", e.target.value)}
              placeholder="PIN, Pattern, ή Password"
              className={inputClass}
            />
            <p className="text-xs text-muted-foreground">
              Υποστηρίζει αλφαριθμητικούς κωδικούς
            </p>
          </div>

          {/* Logistics */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Διεύθυνση Παραλαβής</Label>
              <Textarea
                value={formData.pickup_address}
                onChange={(e) => updateField("pickup_address", e.target.value)}
                rows={2}
                className={`${inputClass} resize-none`}
                placeholder="Διεύθυνση, Πόλη, ΤΚ"
                style={{ resize: "none" }}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Διεύθυνση Παράδοσης</Label>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={() =>
                    updateField("delivery_address", formData.pickup_address)
                  }
                  className="text-primary hover:text-primary/80 h-auto p-0 text-xs"
                >
                  Ίδια με Παραλαβή
                </Button>
              </div>
              <Textarea
                value={formData.delivery_address}
                onChange={(e) => updateField("delivery_address", e.target.value)}
                rows={2}
                className={`${inputClass} resize-none`}
                placeholder="Διεύθυνση, Πόλη, ΤΚ"
                style={{ resize: "none" }}
              />
            </div>
          </div>

          {/* Accounting */}
          <div className="space-y-2">
            <Label>ΤΠΥ/ΑΠΥ - Α/Α</Label>
            <Input
              value={formData.invoice_ref}
              onChange={(e) => updateField("invoice_ref", e.target.value)}
              placeholder="π.χ. ΤΠΥ - 001234"
              className={inputClass}
            />
          </div>

          {/* Financials — new split cost model */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Κόστος Ανταλλακτικών (€)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.part_cost}
                  onChange={(e) => updateField("part_cost", e.target.value)}
                  placeholder="0.00"
                  className={inputClass}
                />
                {errors.part_cost && (
                  <p className="text-destructive text-xs">{errors.part_cost}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Αμοιβή Εργασίας (€)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.service_fee}
                  onChange={(e) => updateField("service_fee", e.target.value)}
                  placeholder="0.00"
                  className={inputClass}
                />
                {errors.service_fee && (
                  <p className="text-destructive text-xs">{errors.service_fee}</p>
                )}
              </div>
            </div>

            {/* Live total preview */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Euro className="h-4 w-4 text-primary" />
                Σύνολο (Αυτόματος Υπολογισμός)
              </div>
              <span className="font-bold text-primary text-lg">
                €{totalPreview.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Warranty */}
          <div className="space-y-2">
            <Label>Εγγύηση *</Label>
            <Select
              value={formData.warranty_duration}
              onValueChange={(v) => updateField("warranty_duration", v)}
            >
              <SelectTrigger className={inputClass}>
                <SelectValue placeholder="Επιλογή" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6 μήνες">6 μήνες</SelectItem>
                <SelectItem value="Χωρίς εγγύηση">Χωρίς εγγύηση</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Technical checklist */}
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-foreground">Τεχνικός Έλεγχος</Label>
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={handleSelectAll}
                className="text-primary hover:text-primary/80 h-auto p-0"
              >
                Επιλογή όλων
              </Button>
            </div>
            <TechnicalChecklist checklist={checklist} onChange={setChecklist} />
          </div>

          {/* Links */}
          <div className="space-y-2">
            <Label>M360 URL</Label>
            <Input
              value={formData.m360_url}
              onChange={(e) => updateField("m360_url", e.target.value)}
              placeholder="https://..."
              className={inputClass}
            />
            {errors.m360_url && (
              <p className="text-destructive text-xs">{errors.m360_url}</p>
            )}
          </div>

          {/* Public notes */}
          <div className="space-y-2">
            <Label>Παρατηρήσεις</Label>
            <Textarea
              value={formData.problem_description}
              onChange={(e) => updateField("problem_description", e.target.value)}
              rows={4}
              maxLength={300}
              className={`${inputClass} resize-none`}
              placeholder="μέγιστο 300 χαρακτήρες"
              style={{ resize: "none" }}
            />
            <p className="text-xs text-muted-foreground text-right">
              {formData.problem_description.length}/300
            </p>
          </div>

          {/* Internal notes */}
          <div className="space-y-2 border border-amber-500/30 bg-amber-50/10 p-4 rounded-md">
            <div className="flex items-center gap-2">
              <Label className="text-foreground">
                Εσωτερικές Σημειώσεις (Κρυφό)
              </Label>
              <span className="text-xs text-amber-600 font-medium">
                🔒 Δεν εμφανίζεται στο PDF του πελάτη
              </span>
            </div>
            <Textarea
              value={formData.internal_notes}
              onChange={(e) => updateField("internal_notes", e.target.value)}
              rows={3}
              maxLength={1000}
              className={`${inputClass} resize-none`}
              placeholder="Σημειώσεις για εσωτερική χρήση μόνο"
              style={{ resize: "none" }}
            />
            <p className="text-xs text-muted-foreground text-right">
              {formData.internal_notes.length}/1000
            </p>
          </div>

          {/* Signature */}
          <div className="space-y-2">
            <Label className="text-foreground">
              Υπογραφή Πελάτη (Απαραίτητο)
            </Label>
            {signatureImage ? (
              <div className="relative border border-border rounded-md bg-white p-2">
                <img
                  src={signatureImage}
                  alt="Signature"
                  className="h-32 mx-auto object-contain"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearCanvas}
                  className="absolute top-1 right-1 text-destructive"
                >
                  <Eraser className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-24 border-dashed border-2 flex flex-col gap-2"
                  >
                    <PenTool className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Πατήστε εδώ για υπογραφή
                    </span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[550px]">
                  <DialogHeader>
                    <DialogTitle>Υπογραφή Πελάτη</DialogTitle>
                  </DialogHeader>
                  <div className="border border-border rounded-md bg-white overflow-hidden touch-none">
                    <canvas
                      ref={canvasRef}
                      width={500}
                      height={250}
                      className="w-full h-64 bg-white cursor-crosshair"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={() => setIsDrawing(false)}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={() => setIsDrawing(false)}
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={clearCanvas}>
                      Καθαρισμός
                    </Button>
                    <Button type="button" onClick={saveSignature}>
                      Αποδοχή
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : editingRepair ? (
                "Αποθήκευση"
              ) : (
                "Δημιουργία & Αποστολή"
              )}
            </Button>
            {editingRepair && (
              <Button type="button" variant="outline" onClick={onCancelEdit}>
                Ακύρωση
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default RepairForm;
