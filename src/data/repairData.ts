export interface DeviceModel {
  name: string;
  popular?: boolean;
  prices: {
    screen: string;
    battery: string;
    chargingPort: string;
  };
}

interface Brand {
  name: string;
  icon: string;
  models: DeviceModel[];
}

interface RepairDetail {
  title: string;
  duration: string;
  warranty: string;
  quality: string;
  description: string;
  process: { icon: string; step: string; description: string }[];
  features: string[];
}

export const WARRANTY_TEXT = "Εγγύηση 6-12 μήνες";
export const FREE_DIAGNOSIS_TEXT = "Δωρεάν διάγνωση βλάβης";
export const CONTACT_PHONE = "2103002616";
export const CONTACT_WHATSAPP = "306974722223";

export const repairData: Record<string, Brand> = {
  apple: {
    name: "Apple",
    icon: "🍎",
    models: [
      {
        name: "iPhone 16 Pro Max",
        popular: true,
        prices: { screen: "350€", battery: "80€", chargingPort: "70€" },
      },
      {
        name: "iPhone 16 Pro",
        popular: true,
        prices: { screen: "310€", battery: "80€", chargingPort: "70€" },
      },
      {
        name: "iPhone 16",
        prices: { screen: "250€", battery: "75€", chargingPort: "65€" },
      },
      {
        name: "iPhone 15 Pro Max",
        popular: true,
        prices: { screen: "290€", battery: "75€", chargingPort: "65€" },
      },
      {
        name: "iPhone 15 Pro",
        prices: { screen: "260€", battery: "75€", chargingPort: "65€" },
      },
      {
        name: "iPhone 15",
        prices: { screen: "200€", battery: "70€", chargingPort: "60€" },
      },
      {
        name: "iPhone 14 Pro Max",
        prices: { screen: "250€", battery: "70€", chargingPort: "60€" },
      },
      {
        name: "iPhone 14 Pro",
        prices: { screen: "220€", battery: "70€", chargingPort: "60€" },
      },
      {
        name: "iPhone 14",
        prices: { screen: "170€", battery: "65€", chargingPort: "55€" },
      },
      {
        name: "iPhone 13 Pro Max",
        prices: { screen: "200€", battery: "65€", chargingPort: "55€" },
      },
      {
        name: "iPhone 13 Pro",
        prices: { screen: "180€", battery: "65€", chargingPort: "55€" },
      },
      {
        name: "iPhone 13",
        prices: { screen: "140€", battery: "60€", chargingPort: "50€" },
      },
    ],
  },
  samsung: {
    name: "Samsung",
    icon: "📱",
    models: [
      {
        name: "Galaxy S24 Ultra",
        popular: true,
        prices: { screen: "320€", battery: "80€", chargingPort: "60€" },
      },
      {
        name: "Galaxy S24+",
        prices: { screen: "250€", battery: "75€", chargingPort: "55€" },
      },
      {
        name: "Galaxy S24",
        prices: { screen: "200€", battery: "70€", chargingPort: "55€" },
      },
      {
        name: "Galaxy S23 Ultra",
        popular: true,
        prices: { screen: "280€", battery: "75€", chargingPort: "55€" },
      },
      {
        name: "Galaxy S23",
        prices: { screen: "180€", battery: "65€", chargingPort: "50€" },
      },
      {
        name: "Galaxy A54",
        prices: { screen: "120€", battery: "55€", chargingPort: "45€" },
      },
      {
        name: "Galaxy A34",
        prices: { screen: "100€", battery: "50€", chargingPort: "40€" },
      },
      {
        name: "Galaxy A14",
        prices: { screen: "80€", battery: "45€", chargingPort: "35€" },
      },
    ],
  },
  xiaomi: {
    name: "Xiaomi",
    icon: "🔶",
    models: [
      {
        name: "Xiaomi 14 Ultra",
        popular: true,
        prices: { screen: "250€", battery: "70€", chargingPort: "50€" },
      },
      {
        name: "Xiaomi 14 Pro",
        prices: { screen: "200€", battery: "65€", chargingPort: "45€" },
      },
      {
        name: "Xiaomi 14",
        prices: { screen: "170€", battery: "60€", chargingPort: "45€" },
      },
      {
        name: "Redmi Note 13 Pro",
        popular: true,
        prices: { screen: "120€", battery: "50€", chargingPort: "40€" },
      },
      {
        name: "Redmi Note 13",
        prices: { screen: "90€", battery: "45€", chargingPort: "35€" },
      },
      {
        name: "Poco X6 Pro",
        prices: { screen: "110€", battery: "50€", chargingPort: "40€" },
      },
    ],
  },
};

export const repairDetails: Record<string, RepairDetail> = {
  screen: {
    title: "Αλλαγή Οθόνης",
    duration: "30-60 λεπτά",
    warranty: "6 μήνες",
    quality: "Premium",
    description:
      "Αντικατάσταση οθόνης με γνήσιο ή premium aftermarket ανταλλακτικό. Η οθόνη περιλαμβάνει LCD/OLED panel, digitizer αφής και προστατευτικό γυαλί.",
    process: [
      { icon: "🔍", step: "Διάγνωση", description: "Έλεγχος βλάβης και εκτίμηση κόστους" },
      { icon: "🔧", step: "Αποσυναρμολόγηση", description: "Ασφαλής αφαίρεση σπασμένης οθόνης" },
      { icon: "📱", step: "Τοποθέτηση", description: "Εγκατάσταση νέας οθόνης" },
      { icon: "✅", step: "Δοκιμή", description: "Πλήρης έλεγχος λειτουργίας" },
    ],
    features: [
      "Γνήσια ή Premium ανταλλακτικά",
      "Εγγύηση 6 μηνών",
      "Δωρεάν διάγνωση",
      "Επισκευή στον χώρο σας",
      "Πλήρης έλεγχος αφής",
      "Έλεγχος φωτεινότητας & χρωμάτων",
    ],
  },
  battery: {
    title: "Αλλαγή Μπαταρίας",
    duration: "20-40 λεπτά",
    warranty: "6 μήνες",
    quality: "Γνήσια",
    description:
      "Αντικατάσταση μπαταρίας με νέα γνήσια ή premium μπαταρία πλήρους χωρητικότητας. Επαναφορά της αυτονομίας του κινητού σας.",
    process: [
      { icon: "🔋", step: "Έλεγχος Υγείας", description: "Μέτρηση χωρητικότητας μπαταρίας" },
      { icon: "🔧", step: "Αφαίρεση", description: "Ασφαλής αποκόλληση παλιάς μπαταρίας" },
      { icon: "🔌", step: "Εγκατάσταση", description: "Τοποθέτηση νέας μπαταρίας" },
      { icon: "✅", step: "Calibration", description: "Βαθμονόμηση και δοκιμή" },
    ],
    features: [
      "Μπαταρία πλήρους χωρητικότητας",
      "Εγγύηση 6 μηνών",
      "Δωρεάν διάγνωση",
      "Επισκευή στον χώρο σας",
      "Μέτρηση υγείας μπαταρίας",
      "Βαθμονόμηση μετά την αλλαγή",
    ],
  },
  chargingPort: {
    title: "Αλλαγή Θύρας Φόρτισης",
    duration: "30-50 λεπτά",
    warranty: "6 μήνες",
    quality: "Premium",
    description:
      "Αντικατάσταση θύρας φόρτισης (Lightning/USB-C) για αξιόπιστη φόρτιση και μεταφορά δεδομένων.",
    process: [
      { icon: "🔍", step: "Διάγνωση", description: "Έλεγχος θύρας και πλακέτας" },
      { icon: "🔧", step: "Αποσυναρμολόγηση", description: "Αφαίρεση χαλασμένης θύρας" },
      { icon: "🔌", step: "Αντικατάσταση", description: "Εγκατάσταση νέας θύρας" },
      { icon: "✅", step: "Δοκιμή", description: "Έλεγχος φόρτισης και δεδομένων" },
    ],
    features: [
      "Premium ανταλλακτικά",
      "Εγγύηση 6 μηνών",
      "Δωρεάν διάγνωση",
      "Επισκευή στον χώρο σας",
      "Έλεγχος ταχείας φόρτισης",
      "Έλεγχος μεταφοράς δεδομένων",
    ],
  },
};
