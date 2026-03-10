import { useState } from "react";
import { 
  Smartphone, Battery, Zap, Camera, Volume2, Mic, Power, 
  VolumeX, EyeOff, Wifi, Droplets, Search, ChevronDown,
  Tablet, RectangleVertical, WifiOff, ToggleLeft
} from "lucide-react";

// Service Categories for Phones
const phoneServiceCategories = {
  frequent: {
    title: "Συχνές Επισκευές",
    icon: "🔧",
    services: [
      { title: "Αλλαγή Οθόνης", icon: <Smartphone className="w-6 h-6" />, price: "Από 50€", desc: "Επιλογές για iPhone, Samsung, Xiaomi, Huawei: LCD, OLED ή Original(Service Pack)." },
      { title: "Αλλαγή Μπαταρίας", icon: <Battery className="w-6 h-6" />, price: "Από 35€", desc: "Διαθέσιμες σε High Quality ή Original(Service Pack)." },
      { title: "Θύρα Φόρτισης", icon: <Zap className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση θύρας φόρτισης." },
      { title: "Πίσω Κάμερα", icon: <Camera className="w-6 h-6" />, price: "Από 45€", desc: "Αντικατάσταση πίσω κάμερας." },
      { title: "Επισκευή Πίσω Όψης (Πλάτη)", icon: <RectangleVertical className="w-6 h-6" />, price: "Επικοινωνήστε μαζί μας", desc: "Αντικατάσταση σπασμένης πίσω όψης σε iPhone και Android." },
    ]
  },
  other: {
    title: "Λοιπές Επισκευές & Περιφερειακά",
    icon: "⚙️",
    services: [
      { title: "Εμπρός Κάμερα (Selfie)", icon: <Camera className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση εμπρός κάμερας (selfie)." },
      { title: "Ακουστικό", icon: <Volume2 className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση ακουστικού συνομιλίας." },
      { title: "Ηχείο (Loudspeaker)", icon: <VolumeX className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση εξωτερικού ηχείου." },
      { title: "Μικρόφωνο", icon: <Mic className="w-6 h-6" />, price: "Από 35€", desc: "Αντικατάσταση μικροφώνου." },
      { title: "Κουμπί Ενεργοποίησης (Power)", icon: <Power className="w-6 h-6" />, price: "Από 35€", desc: "Αντικατάσταση κουμπιού power." },
      { title: "Κουμπιά Έντασης (Volume)", icon: <ToggleLeft className="w-6 h-6" />, price: "Από 35€", desc: "Αντικατάσταση κουμπιών αυξομείωσης έντασης." },
      { title: "Αισθητήρας Εγγύτητας", icon: <EyeOff className="w-6 h-6" />, price: "Επικοινωνήστε μαζί μας", desc: "Διόρθωση δυσλειτουργίας της οθόνης κατά τη διάρκεια ή μετά το πέρας της κλήσης." },
      { title: "Κεραία WiFi / Bluetooth / 5G", icon: <Wifi className="w-6 h-6" />, price: "Επικοινωνήστε μαζί μας", desc: "Διόρθωση προβλημάτων ασθενούς σήματος ή αποσυνδέσεων." },
      { title: "Καθαρισμός από Υγρασία", icon: <Droplets className="w-6 h-6" />, price: "30€", desc: "Επαγγελματικός καθαρισμός πλακέτας (χωρίς εγγύηση)." },
    ]
  }
};

// Service Categories for Tablets
const tabletServiceCategories = {
  frequent: {
    title: "Συχνές Επισκευές",
    icon: "🔧",
    services: [
      { title: "Αλλαγή Οθόνης / Αφής", icon: <Tablet className="w-6 h-6" />, price: "Από 60€", desc: "Αντικατάσταση LCD ή digitizer για iPad & Android." },
      { title: "Αλλαγή Μπαταρίας", icon: <Battery className="w-6 h-6" />, price: "Από 50€", desc: "Διαθέσιμες σε High Quality ή Original." },
      { title: "Θύρα Φόρτισης", icon: <Zap className="w-6 h-6" />, price: "Από 45€", desc: "Αντικατάσταση θύρας φόρτισης." },
      { title: "Πίσω Κάμερα", icon: <Camera className="w-6 h-6" />, price: "Επικοινωνήστε μαζί μας", desc: "Αντικατάσταση πίσω κάμερας." },
    ]
  },
  other: {
    title: "Λοιπές Επισκευές & Περιφερειακά",
    icon: "⚙️",
    services: [
      { title: "Εμπρός Κάμερα (Selfie)", icon: <Camera className="w-6 h-6" />, price: "Επικοινωνήστε μαζί μας", desc: "Αντικατάσταση εμπρός κάμερας." },
      { title: "Ακουστικό", icon: <Volume2 className="w-6 h-6" />, price: "Από 45€", desc: "Αντικατάσταση ακουστικού συνομιλίας." },
      { title: "Ηχείο (Loudspeaker)", icon: <VolumeX className="w-6 h-6" />, price: "Από 45€", desc: "Αντικατάσταση εξωτερικού ηχείου." },
      { title: "Μικρόφωνο", icon: <Mic className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση μικροφώνου." },
      { title: "Κουμπί Ενεργοποίησης (Power)", icon: <Power className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση κουμπιού power." },
      { title: "Κουμπιά Έντασης (Volume)", icon: <ToggleLeft className="w-6 h-6" />, price: "Από 40€", desc: "Αντικατάσταση κουμπιών έντασης." },
      { title: "Κεραία WiFi / Bluetooth", icon: <WifiOff className="w-6 h-6" />, price: "Επικοινωνήστε μαζί μας", desc: "Αντικατάσταση κεραίας ή WiFi module." },
      { title: "Καθαρισμός από Υγρασία", icon: <Droplets className="w-6 h-6" />, price: "30€", desc: "Επαγγελματικός καθαρισμός πλακέτας (χωρίς εγγύηση)." },
    ]
  }
};

// Free Diagnosis Card Component
interface FreeDiagnosisCardProps {
  deviceType: "phone" | "tablet";
}

const FreeDiagnosisCard = ({ deviceType }: FreeDiagnosisCardProps) => {
  return (
    <div className="bg-card p-6 rounded-xl border-2 border-secondary/30 hover:border-secondary/50 transition-all relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-4">
          <div className="text-secondary">
            <Search className="w-6 h-6" />
          </div>
          <span className="font-bold text-secondary text-sm">Δωρεάν*</span>
        </div>
        
        <h4 className="text-foreground font-semibold mb-1 text-base">
          Δωρεάν Διάγνωση
        </h4>
        
        <p className="text-muted-foreground text-xs">
          Τεχνικός έλεγχος {deviceType === "phone" ? "κινητού" : "tablet"} στον χώρο σας (ισχύουν όροι).
        </p>
      </div>
    </div>
  );
};

interface AccordionItemProps {
  category: 'frequent' | 'other';
  categoryData: typeof phoneServiceCategories | typeof tabletServiceCategories;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem = ({ category, categoryData, isOpen, onToggle }: AccordionItemProps) => {
  const { title, icon, services } = categoryData[category];

  // Check αν η τιμή είναι "Επικοινωνήστε μαζί μας"
  const isContactPrice = (price: string) => price.includes("Επικοινωνήστε");

  return (
    <div className="mb-4">
      <button onClick={onToggle} className="w-full group">
        <div className="flex items-center justify-between p-6 bg-card/50 border border-border hover:border-primary/30 rounded-xl transition-all card-glow">
          <div className="flex items-center gap-4">
            <div className="text-3xl">{icon}</div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">
                {services.length} {services.length === 1 ? 'υπηρεσία' : 'υπηρεσίες'}
              </p>
            </div>
          </div>
          <ChevronDown 
            className={`w-6 h-6 text-primary transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen 
            ? 'grid-rows-[1fr] opacity-100 mt-4' 
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, i) => {
              const needsContact = isContactPrice(service.price);
              
              // Αν χρειάζεται επικοινωνία, κάνε το card clickable link
              const CardWrapper = needsContact ? 'a' : 'div';
              const cardProps = needsContact 
                ? { href: 'tel:2103002616', className: 'block' }
                : {};

              return (
                <CardWrapper key={i} {...cardProps}>
                  <div 
                    className={`bg-card p-6 rounded-xl border border-border transition-all animate-fade-in min-h-[180px] flex flex-col ${
                      needsContact 
                        ? 'hover:border-primary/50 cursor-pointer' 
                        : 'hover:border-secondary/30'
                    }`}
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-secondary">{service.icon}</div>
                      <span className={`font-bold text-sm ${
                        needsContact ? 'text-primary' : 'text-foreground'
                      }`}>
                        {service.price}
                      </span>
                    </div>
                    <h4 className="text-foreground font-semibold mb-1 text-base">{service.title}</h4>
                    <p className="text-muted-foreground text-xs">{service.desc}</p>
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const [openPhoneCategory, setOpenPhoneCategory] = useState<'frequent' | 'other' | null>('frequent');
  const [openTabletCategory, setOpenTabletCategory] = useState<'frequent' | 'other' | null>('frequent');

  const handlePhoneToggle = (category: 'frequent' | 'other') => {
    setOpenPhoneCategory(openPhoneCategory === category ? null : category);
  };

  const handleTabletToggle = (category: 'frequent' | 'other') => {
    setOpenTabletCategory(openTabletCategory === category ? null : category);
  };

  return (
    <section id="phones-section" className="py-12 bg-background scroll-mt-10">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ενδεικτικός Τιμοκατάλογος Επισκευών
          </h2>
          <p className="text-muted-foreground">
            Επαγγελματικές επισκευές στον χώρο σας με γραπτή εγγύηση ανταλλακτικού.
          </p>
        </div>

        <div className="mb-24">
          <h3 className="text-2xl font-bold text-secondary mb-8 border-l-4 border-secondary pl-4">
            Επισκευές Κινητών
          </h3>
          
          <div className="max-w-6xl mx-auto">
            <div className="mb-4">
              <FreeDiagnosisCard deviceType="phone" />
            </div>
            
            <AccordionItem
              category="frequent"
              categoryData={phoneServiceCategories}
              isOpen={openPhoneCategory === 'frequent'}
              onToggle={() => handlePhoneToggle('frequent')}
            />
            <AccordionItem
              category="other"
              categoryData={phoneServiceCategories}
              isOpen={openPhoneCategory === 'other'}
              onToggle={() => handlePhoneToggle('other')}
            />
          </div>
        </div>

        <div id="tablets-section" className="mb-16 scroll-mt-24">
          <h3 className="text-2xl font-bold text-secondary mb-8 border-l-4 border-secondary pl-4">
            Επισκευές Tablets
          </h3>
          
          <div className="max-w-6xl mx-auto">
            <div className="mb-4">
              <FreeDiagnosisCard deviceType="tablet" />
            </div>
            
            <AccordionItem
              category="frequent"
              categoryData={tabletServiceCategories}
              isOpen={openTabletCategory === 'frequent'}
              onToggle={() => handleTabletToggle('frequent')}
            />
            <AccordionItem
              category="other"
              categoryData={tabletServiceCategories}
              isOpen={openTabletCategory === 'other'}
              onToggle={() => handleTabletToggle('other')}
            />
          </div>
        </div>

        <div className="mt-12 p-6 bg-secondary/5 rounded-2xl border border-secondary/10 max-w-3xl mx-auto">
          <p className="text-[11px] text-muted-foreground leading-relaxed text-center">
            * Οι τιμές είναι ενδεικτικές και διαφέρουν ανάλογα με το μοντέλο της συσκευής και το κόστος των ανταλλακτικών. Η εργασία στον χώρο σας περιλαμβάνεται στην τελική τιμή. 
            <br /><br />
            * Η διάγνωση παρέχεται δωρεάν εφόσον πραγματοποιηθεί η επισκευή. Σε περίπτωση που μετά τη διάγνωση στον χώρο σας (ή στο εργαστήριο) επιλέξετε να μην προχωρήσετε σε επισκευή, υπάρχει μια ελάχιστη χρέωση ελέγχου και μετάβασης (20€).
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
