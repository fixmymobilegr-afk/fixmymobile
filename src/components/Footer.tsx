import { Building2, Phone, Mail, Facebook, Instagram, Music2 } from "lucide-react";

interface FooterProps {
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
  onOpenHowItWorks: () => void;
  onOpenContact: () => void;
}

const Footer = ({ onOpenTerms, onOpenPrivacy, onOpenHowItWorks, onOpenContact }: FooterProps) => {
  return (
    <footer className="bg-card border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand & Tagline */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-3">FixMyMobile</h3>
            <p className="text-lg text-foreground/90 font-medium mb-4">
              Εξυπηρετούμε όλη την Αττική
            </p>
            <p className="text-sm text-muted-foreground">
              Επαγγελματικές επισκευές κινητών και tablets
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-4">
              Επικοινωνία
            </h4>
            <div className="space-y-3">
              <a 
                href="tel:2103002616" 
                className="flex items-center gap-2 text-foreground/90 hover:text-primary transition-colors group"
              >
                <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span>210 300 2616</span>
              </a>
              <button
                onClick={onOpenContact}
                className="flex items-center gap-2 text-foreground/90 hover:text-primary transition-colors group w-full text-left"
              >
                <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span>info@fixmymobile.gr</span>
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-3">
                Ακολουθήστε μας
              </h4>
              <div className="flex items-center gap-4">
                <a
                  href="https://facebook.com/fixmymobile.gr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/70 hover:text-primary transition-colors group"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://instagram.com/fixmymobile.gr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/70 hover:text-primary transition-colors group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://tiktok.com/@fixmymobile.gr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/70 hover:text-primary transition-colors group"
                  aria-label="TikTok"
                >
                  <Music2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Business Info */}
          <div>
            <h4 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-4">
              Στοιχεία Επιχείρησης
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <Building2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p>ΓΕΜΗ: 188065703000</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/30 my-8"></div>

        {/* Bottom Bar - Mobile: centered, Desktop: left */}
        <div className="flex flex-col items-center md:flex-row md:justify-start md:items-center gap-4 text-sm text-muted-foreground">
          <p className="text-center md:text-left">© {new Date().getFullYear()} FixMyMobile. All rights reserved.</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-6 md:ml-8">
            <button
              onClick={onOpenTerms}
              className="hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              Όροι Χρήσης
            </button>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              Πολιτική Απορρήτου
            </button>
            <button
              onClick={onOpenHowItWorks}
              className="hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              Πώς Δουλεύουμε
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
