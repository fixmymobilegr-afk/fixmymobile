

# Management Panel - Δελτία Επισκευής FixMyMobile

## Overview

Δημιουργία ενός προστατευμένου εσωτερικού panel στο `/management-panel` για την έκδοση "Δελτίων Επισκευής". Το panel θα απαιτεί Supabase Authentication, θα αποθηκεύει δεδομένα στη βάση, θα παράγει PDF και θα στέλνει email μέσω Resend.

---

## Βήμα 0: Διόρθωση Υπαρχόντων Build Errors

Πριν ξεκινήσουμε, πρέπει να διορθωθούν τα build errors:

- **Hero.tsx**: Αντικατάσταση `<style jsx>` με κανονικό `<style>` (JSX styles δεν υποστηρίζονται στο Vite/React)
- **PricingSection.tsx**: Δημιουργία του missing module `src/data/repairData.ts` με τα σωστά types
- **Index.tsx**: Διόρθωση του `onContactClick` prop στο `<Hero />`

---

## Βήμα 1: Σύνδεση Supabase

Σύνδεση του project με το εξωτερικό Supabase project σας. Αυτό θα ενεργοποιήσει:
- Authentication (email/password login)
- Database (αποθήκευση επισκευών)
- Edge Functions (PDF generation + email)

---

## Βήμα 2: Database Schema

Δημιουργία table `repairs` στο Supabase:

```text
repairs
+------------------------+------------------+
| Column                 | Type             |
+------------------------+------------------+
| id                     | uuid (PK)        |
| created_at             | timestamptz      |
| customer_name          | text             |
| phone                  | text             |
| email                  | text             |
| device_model           | text             |
| imei                   | text             |
| repair_cost            | numeric          |
| check_screen           | boolean          |
| check_battery          | boolean          |
| check_charging_port    | boolean          |
| check_front_camera     | boolean          |
| check_rear_camera      | boolean          |
| check_face_touch_id    | boolean          |
| check_speakers         | boolean          |
| check_wifi             | boolean          |
| check_bluetooth        | boolean          |
| check_buttons          | boolean          |
| check_microphones      | boolean          |
| check_proximity_sensor | boolean          |
| check_liquid_contact   | boolean          |
| notes                  | text             |
| warranty_duration      | text             |
| created_by             | uuid (FK users)  |
| repair_number          | text (unique)    |
+------------------------+------------------+
```

- RLS enabled: μόνο authenticated users μπορούν να διαβάζουν/γράφουν
- Αυτόματη δημιουργία `repair_number` (π.χ. FMM-20260208-001)

---

## Βήμα 3: Authentication - Σελίδα Login

Δημιουργία `src/pages/Login.tsx`:
- Minimal dark mode login form (email + password)
- FixMyMobile branding
- Redirect στο `/management-panel` μετά το login
- Μόνο για εσωτερική χρήση (δεν χρειάζεται signup)

---

## Βήμα 4: Protected Route + Management Panel

### Route Setup (`App.tsx`)
- `/login` - Σελίδα σύνδεσης
- `/management-panel` - Protected route (redirect σε login αν δεν είναι authenticated)
- `<meta name="robots" content="noindex">` στο management panel

### Management Panel (`src/pages/ManagementPanel.tsx`)
- Dark mode dashboard design
- FixMyMobile header/branding
- Φόρμα "Νέο Δελτίο Επισκευής"
- Λίστα πρόσφατων επισκευών

---

## Βήμα 5: Φόρμα Δελτίου Επισκευής

Δημιουργία `src/components/management/RepairForm.tsx`:

**Πεδία φόρμας (στα Ελληνικά):**
- Ονοματεπώνυμο Πελάτη
- Τηλέφωνο
- Email
- Μοντέλο Συσκευής
- IMEI (15 ψηφία, validation)
- Κόστος Επισκευής (EUR)
- Τεχνικός Έλεγχος - 13 checkboxes με Lucide icons:
  - Οθόνη, Μπαταρία, Θύρα Φόρτισης, Μπροστινή Κάμερα, Πίσω Κάμερα, FaceID/TouchID, Ηχεία, Wi-Fi, Bluetooth, Κουμπιά, Μικρόφωνα, Αισθητήρας Εγγύτητας, Επαφή με υγρά
- Παρατηρήσεις / Προϋπάρχουσες Βλάβες (textarea)
- Διάρκεια Εγγύησης (dropdown: 6 μήνες, 12 μήνες, Χωρίς εγγύηση)

**Validation:** Zod schema για client-side validation, IMEI check (15 digits)

---

## Βήμα 6: Edge Function - PDF Generation + Email

### Edge Function: `send-repair-receipt`

Δημιουργία Supabase Edge Function `supabase/functions/send-repair-receipt/index.ts`:

1. Λαμβάνει τα δεδομένα της επισκευής
2. Δημιουργεί PDF "Δελτίο Παραλαβής & Εγγύησης" με:
   - FixMyMobile branding (header με λογότυπο/όνομα)
   - Αριθμός δελτίου + ημερομηνία
   - Στοιχεία πελάτη
   - Στοιχεία συσκευής + IMEI
   - Checklist τεχνικού ελέγχου
   - Κόστος επισκευής
   - Παρατηρήσεις
   - Εγγύηση
   - Όροι & Προϋποθέσεις (στα Ελληνικά):
     > "Η εγγύηση καλύπτει μόνο το ανταλλακτικό που αντικαταστάθηκε. Ακυρώνεται σε περίπτωση σπασίματος, επαφής με υγρά ή παρέμβασης από τρίτο τεχνικό."
3. Αποστολή email μέσω Resend API από `info@fixmymobile.gr`
4. Επιστρέφει confirmation

**PDF Generation:** Θα χρησιμοποιηθεί `jsPDF` μέσω npm import στο edge function για server-side PDF generation.

---

## Βήμα 7: Resend API Key Setup

Αποθήκευση του RESEND_API_KEY σαν Supabase secret ώστε να χρησιμοποιηθεί στο edge function.

---

## Βήμα 8: Auth Context + Protected Route Component

- `src/contexts/AuthContext.tsx` - Auth state management
- `src/components/ProtectedRoute.tsx` - Wrapper component

---

## Δομή Αρχείων

```text
src/
  contexts/
    AuthContext.tsx
  components/
    ProtectedRoute.tsx
    management/
      RepairForm.tsx
      RepairList.tsx
      TechnicalChecklist.tsx
  pages/
    Login.tsx
    ManagementPanel.tsx
  data/
    repairData.ts (fix existing error)

supabase/
  functions/
    send-repair-receipt/
      index.ts
```

---

## Technical Details

### Security
- Supabase Auth email/password login
- RLS policies: authenticated users can INSERT and SELECT on `repairs`
- Edge function validates auth token
- `noindex` meta tag prevents search engine indexing
- Input validation with Zod (IMEI 15-digit check, email format, required fields)
- No sensitive data logged to console

### Design
- Follows existing dark mode design system (cyan/turquoise accents)
- Mobile-responsive layout
- Lucide React icons for all checklist items
- Uses existing UI components (Button, Input, Checkbox, Card, etc.)

### PDF Content (Greek)
- Title: "Δελτίο Παραλαβής & Εγγύησης"
- All labels and content in Greek
- Professional layout with FixMyMobile branding
- Terms at the bottom in Greek

### Landing Page
- Zero modifications to the existing landing page
- All changes are in new files and routes only

