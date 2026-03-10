import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ContactProps {
  onContactClick?: () => void;
}

const Contact = ({ onContactClick }: ContactProps) => {
  return (
    <section id="contact" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="container relative z-10 px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Επικοινωνία</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Καλέστε μας ή στείλτε μήνυμα για να κλείσετε ραντεβού
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            
            {/* Card Τηλέφωνο */}
            <a href="tel:2103002616" className="block">
              <Card className="bg-card/50 border-border hover:border-primary/30 transition-all card-glow h-full">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Τηλέφωνο</p>
                  <p className="text-xl font-bold text-foreground mb-4">2103002616</p>
                  <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                    Καλέστε μας
                  </Button>
                </CardContent>
              </Card>
            </a>

            {/* Card Email - ΑΛΛΑΓΗ: Ανοίγει το Modal αντί για mailto */}
            <div 
              onClick={(e) => {
                e.preventDefault();
                onContactClick?.();
              }}
              className="cursor-pointer"
            >
              <Card className="bg-card/50 border-border hover:border-primary/30 transition-all card-glow h-full">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
                    <Mail className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-xl font-bold text-foreground mb-4">info@fixmymobile.gr</p>
                  <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 pointer-events-none">
                    Στείλτε email
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Info Grid (Ώρες & Περιοχή) */}
          <div className="grid sm:grid-cols-2 gap-6">
            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-secondary/10">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Ώρες Λειτουργίας</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-muted-foreground">Δευτέρα - Παρασκευή</span>
                    <span className="text-foreground font-medium">9:00 - 21:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Σάββατο</span>
                    <span className="text-foreground font-medium">10:00 - 15:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t border-border">
                    <span className="text-muted-foreground">Κυριακή</span>
                    <span className="text-destructive font-medium">Κλειστά</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Περιοχή Εξυπηρέτησης</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Παρέχουμε υπηρεσίες επισκευής κατ' οίκον σε όλη την ευρύτερη περιοχή της Αττικής.
                  </p>
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <p className="text-center">
                      <span className="text-2xl mb-2 block">🏠</span>
                      <span className="text-primary font-medium">Ερχόμαστε εμείς σε εσάς!</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
