import { useState } from "react";
import { ChevronDown, Shield, Clock, MapPin, BadgeCheck } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  icon: React.ReactNode;
  color: string;
}

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Τι εγγύηση παρέχετε;",
      answer: "Παρέχουμε 6 μήνες γραπτή εγγύηση τόσο για την εργασία μας όσο και για τα ανταλλακτικά. Θέλουμε να έχεις το κεφάλι σου ήσυχο!",
      icon: <Shield className="w-5 h-5" />,
      color: "primary"
    },
    {
      question: "Πόσο γρήγορα μπορείτε να έρθετε;",
      answer: "Άμεση αυθημερόν εξυπηρέτηση. Ερχόμαστε γρήγορα γιατί ξέρουμε πόσο απαραίτητη σου είναι η συσκευή σου.",
      icon: <Clock className="w-5 h-5" />,
      color: "secondary"
    },
    {
      question: "Σε ποιες περιοχές εξυπηρετείτε;",
      answer: "Εξυπηρετούμε με συνέπεια κάθε γωνιά της Αττικής.",
      icon: <MapPin className="w-5 h-5" />,
      color: "cyan"
    },
    {
      question: "Πόσο κοστίζει η επίσκεψη;",
      answer: "Η διάγνωση και η επίσκεψη στον χώρο σου είναι ΔΩΡΕΑΝ εφόσον προχωρήσουμε στην επισκευή! Πληρώνεις μόνο το κόστος της επισκευής.",
      icon: <BadgeCheck className="w-5 h-5" />,
      color: "primary"
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Συχνές Ερωτήσεις
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Απαντήσεις στις πιο συχνές απορίες σου
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`bg-card/50 backdrop-blur-sm border rounded-2xl transition-all duration-300 ${
                  isOpen 
                    ? 'border-primary/50 card-glow' 
                    : 'border-border hover:border-primary/30'
                }`}>
                  {/* Question Header - Clickable */}
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between p-4 md:p-6">
                      <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                        {/* Icon */}
                        <div 
                          className={`w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                            faq.color === 'primary' 
                              ? 'bg-primary/10 border-primary/20 text-primary' 
                              : faq.color === 'secondary'
                              ? 'bg-secondary/10 border-secondary/20 text-secondary'
                              : 'bg-cyan/10 border-cyan/20 text-cyan'
                          } ${isOpen ? 'scale-110' : 'scale-100'}`}
                        >
                          {faq.icon}
                        </div>
                        
                        {/* Question */}
                        <h3 className={`text-base md:text-lg font-semibold transition-colors pr-2 ${
                          isOpen 
                            ? 'text-gradient' 
                            : 'text-foreground'
                        }`}>
                          {faq.question}
                        </h3>
                      </div>

                      {/* Chevron - Rotating */}
                      <ChevronDown 
                        className={`w-5 h-5 md:w-6 md:h-6 text-primary flex-shrink-0 transition-transform duration-300 ease-in-out ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </div>
                  </button>

                  {/* Answer - GPU-Optimized for ProMotion */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                      isOpen 
                        ? 'grid-rows-[1fr] opacity-100' 
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                    style={{
                      transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                      transform: 'translateZ(0)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden'
                    }}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="px-4 pb-4 pt-0 md:px-6 md:pb-6 md:pl-[88px]">
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note with Styled Links */}
        <div className="mt-12 text-center px-4">
          <p className="text-muted-foreground text-sm">
            Έχεις άλλη ερώτηση; 
            <a 
              href="tel:2103002616" 
              className="text-primary hover:text-primary/80 transition-colors ml-1 font-semibold"
            >
              Κάλεσέ μας τώρα
            </a>
            {' '}ή{' '}
            <a 
              href="https://wa.me/306948568144" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:text-[#25D366]/80 transition-colors font-semibold"
            >
              στείλε μας μήνυμα στο WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
