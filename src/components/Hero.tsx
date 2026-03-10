import { useState, useEffect } from "react";
import { Phone, MapPin, Smartphone, Tablet, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onContactClick?: () => void;
}

const Hero = ({ onContactClick }: HeroProps) => {
  const [scrollOpacity, setScrollOpacity] = useState(1);

  // Logic για το Fade Out στο scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Το βελάκι αρχίζει να σβήνει αμέσως και εξαφανίζεται τελείως στα 150px scroll
      const newOpacity = Math.max(0, 1 - scrollPosition / 150);
      setScrollOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById('phones-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Track phone call button click
  const handlePhoneClick = () => {
    // Track with Meta Pixel (if marketing consent given)
    if (window.fbq) {
      window.fbq('track', 'Contact', { content_name: 'Phone Call' });
    }
    
    // Track with Google Analytics (if analytics consent given)
    if (window.gtag) {
      window.gtag('event', 'generate_lead', { 'method': 'phone' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container relative z-10 px-4 py-4 md:py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Εξυπηρέτηση σε όλη την Αττική</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="text-gradient">FixMyMobile</span>
            <br />
            <span className="text-foreground">Επισκευές στον</span>
            <br />
            <span className="text-foreground">Χώρο σας</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Εξυπηρέτηση κατ' οίκον & στον χώρο εργασίας.  
            Επισκευάζουμε iPhone, Samsung, Xiaomi, Huawei και tablets γρήγορα και αξιόπιστα.
          </p>

          {/* Device Icons */}
          <div className="flex justify-center gap-8 mb-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            
            {/* LINK ΓΙΑ ΚΙΝΗΤΑ */}
            <a href="#phones-section" className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="p-4 rounded-2xl bg-card border border-border group-hover:border-primary/50 group-hover:scale-105 transition-all card-glow">
                <Smartphone className="w-10 h-10 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">Κινητά</span>
            </a>

            {/* LINK ΓΙΑ TABLETS */}
            <a href="#tablets-section" className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="p-4 rounded-2xl bg-card border border-border group-hover:border-secondary/50 group-hover:scale-105 transition-all card-glow">
                <Tablet className="w-10 h-10 text-secondary" />
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-secondary transition-colors">Tablets</span>
            </a>

          </div>

          {/* HEARTBEAT ARROW - ΣΤΗ ΜΕΣΗ (Between Icons & Buttons) */}
          <div 
            className="flex justify-center mb-6 animate-fade-in" 
            style={{ 
              animationDelay: '0.35s',
              opacity: scrollOpacity,
              pointerEvents: scrollOpacity === 0 ? 'none' : 'auto',
              transition: 'opacity 0.3s ease-out'
            }}
          >
            <button
              onClick={scrollToServices}
              className="relative group cursor-pointer outline-none"
              aria-label="Scroll to services"
            >
              {/* Glowing Pulse Effect behind */}
              <div className="absolute inset-0 bg-primary/40 rounded-full blur-md animate-ping-slow" />
              
              {/* The Icon itself with Heartbeat */}
              <div className="relative p-2 rounded-full bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-all animate-heartbeat">
                <ChevronDown className="w-6 h-6 text-primary" />
              </div>
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="tel:2103002616" onClick={handlePhoneClick}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-cyan animate-pulse-glow text-lg px-8 py-6">
                <Phone className="w-5 h-5 mr-2" />
                Καλέστε μας: 2103002616
              </Button>
            </a>
            <a href="#phones-section">
              <Button size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 text-lg px-8 py-6">
                Δείτε τις υπηρεσίες μας
              </Button>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 pt-6 border-t border-border animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-xl">⚡</span>
              <span className="text-sm">Επισκευή σε 30 λεπτά</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground border-x border-border/30 px-6">
              <span className="text-xl">🔍</span>
              <span className="text-sm font-medium">Δωρεάν Διάγνωση</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-xl">🛡️</span>
              <span className="text-sm">Εγγύηση εργασιών</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-xl">🏠</span>
              <span className="text-sm">Κατ' οίκον εξυπηρέτηση</span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for Heartbeat & Ping */}
      <style>{`
        @keyframes heartbeat {
          0% { transform: scale(1); }
          15% { transform: scale(1.15); }
          30% { transform: scale(1); }
          45% { transform: scale(1.15); }
          60% { transform: scale(1); }
          100% { transform: scale(1); }
        }

        .animate-heartbeat {
          animation: heartbeat 2s ease-in-out infinite;
        }

        @keyframes ping-slow {
          75%, 100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
