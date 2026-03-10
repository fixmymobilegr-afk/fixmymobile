import { Home, Zap, Shield, Wallet } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Home,
      title: "Εξυπηρέτηση κατ' οίκον",
      description: "Ερχόμαστε εμείς σε εσάς, στο σπίτι ή στον χώρο εργασίας σας σε όλη την Αττική.",
      color: "primary",
    },
    {
      icon: Zap,
      title: "Γρήγορη Επισκευή",
      description: "Τις περισσότερες επισκευές τις ολοκληρώνουμε μέσα σε 30 λεπτά.",
      color: "secondary",
    },
    {
      icon: Shield,
      title: "Εγγύηση",
      description: "Παρέχουμε εγγύηση σε όλες τις επισκευές και τα ανταλλακτικά μας.",
      color: "primary",
    },
    {
      icon: Wallet,
      title: "Ανταγωνιστικές Τιμές",
      description: "Οικονομικές λύσεις χωρίς συμβιβασμούς στην ποιότητα.",
      color: "secondary",
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container relative z-10 px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Γιατί να μας επιλέξετε</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Η εμπιστοσύνη σας είναι η προτεραιότητά μας
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-card/50 border border-border hover:border-primary/30 transition-all card-glow text-center"
            >
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl mb-4 ${
                feature.color === 'primary' 
                  ? 'bg-primary/10 group-hover:bg-primary/20' 
                  : 'bg-secondary/10 group-hover:bg-secondary/20'
              } transition-colors`}>
                <feature.icon className={`w-8 h-8 ${
                  feature.color === 'primary' ? 'text-primary' : 'text-secondary'
                }`} />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                feature.color === 'primary' 
                  ? 'bg-primary/5' 
                  : 'bg-secondary/5'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
