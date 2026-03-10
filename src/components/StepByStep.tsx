import { Calendar, Search, Wrench } from "lucide-react";

const StepByStep = () => {
  const steps = [
    {
      number: "01",
      title: "Ραντεβού",
      description: "Κλείσε το ραντεβού σου εύκολα με ένα τηλέφωνο ή online, την ώρα που σε βολεύει.",
      icon: <Calendar className="w-8 h-8" />,
      color: "primary",
      delay: "0s"
    },
    {
      number: "02",
      title: "Διάγνωση",
      description: "Ερχόμαστε στον χώρο σου και εντοπίζουμε αμέσως τη βλάβη με επαγγελματικό εξοπλισμό.",
      icon: <Search className="w-8 h-8" />,
      color: "secondary",
      delay: "0.1s"
    },
    {
      number: "03",
      title: "Επισκευή",
      description: "Φτιάχνουμε τη συσκευή σου επί τόπου και σου παραδίδουμε γραπτή εγγύηση.",
      icon: <Wrench className="w-8 h-8" />,
      color: "cyan",
      delay: "0.2s"
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Gradient Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Πώς Λειτουργεί
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Τρία απλά βήματα για να φτιάξεις τη συσκευή σου γρήγορα και εύκολα
          </p>
        </div>

        {/* Steps Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-fade-in"
              style={{ animationDelay: step.delay }}
            >
              {/* Card */}
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 transition-all duration-300 hover:border-primary/30 card-glow group relative">
                {/* Step Number Badge */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center border border-primary/20">
                  <span className="text-primary font-bold text-lg">{step.number}</span>
                </div>

                {/* Icon Container */}
                <div className="mb-6 relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                    step.color === 'primary' ? 'from-primary/20 to-primary/10' :
                    step.color === 'secondary' ? 'from-secondary/20 to-secondary/10' :
                    'from-cyan/20 to-cyan/10'
                  } flex items-center justify-center border ${
                    step.color === 'primary' ? 'border-primary/20' :
                    step.color === 'secondary' ? 'border-secondary/20' :
                    'border-cyan/20'
                  } group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`${
                      step.color === 'primary' ? 'text-primary' :
                      step.color === 'secondary' ? 'text-secondary' :
                      'text-cyan'
                    }`}>
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Glow Effect on Hover */}
                  <div className={`absolute inset-0 rounded-2xl ${
                    step.color === 'primary' ? 'bg-primary/10' :
                    step.color === 'secondary' ? 'bg-secondary/10' :
                    'bg-cyan/10'
                  } blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-gradient transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Badge */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-primary font-medium">⚡</span>
            <span className="text-foreground text-sm font-medium">
              Ολοκληρώνουμε την επισκευή σε 30 λεπτά!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepByStep;
