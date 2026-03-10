import { CheckCircle2, ShieldCheck, Zap, Clock, Search } from "lucide-react";

const HowItWorks = () => {
  return (
    <div className="space-y-8 py-4">
      {/* Φιλοσοφία */}
      <section>
        <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" />
          Η Φιλοσοφία μας
        </h3>
        <p className="text-foreground/90 leading-relaxed">
            Αξιόπιστες επισκευές χωρίς ταλαιπωρία. Με <strong className="font-semibold text-foreground">πολυετή εξειδίκευση</strong> και <strong className="font-semibold text-foreground">χιλιάδες επιτυχημένα service</strong> σε συσκευές τελευταίας τεχνολογίας, προσφέρουμε λύσεις με απόλυτη διαφάνεια.
          </p>
      </section>

      {/* Διαδικασία & Έλεγχος */}
      <section>
        <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
          <Search className="w-6 h-6" />
          Η Διαδικασία & Έλεγχος 24+ Σημείων
        </h3>
        <p className="text-foreground/90 mb-4">
          Κάθε συσκευή περνά από έναν <strong className="text-primary">σχολαστικό έλεγχο 24+ σημείων</strong> πριν και μετά την επισκευή για να διασφαλίσουμε την άριστη λειτουργία της:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {[
            "Έλεγχος οθόνης & σωστής απόκρισης αφής",
            "Οπτικός έλεγχος μπαταρίας για τυχόν διογκώσεις", // Εδώ είσαι 100% αληθινός
            "Έλεγχος σωστής ταχύτητας φόρτισης",
            "Λειτουργία καμερών, μικροφώνων & ηχείων",
            "Σύνδεση Wi-Fi, Bluetooth & σήμα κινητής",
            "Αισθητήρες εγγύτητας (σβήσιμο οθόνης σε κλήση)",
            "Καθαρισμός θύρας φόρτισης & ακουστικού", // Αυτό δίνει extra αξία μπροστά στον πελάτη
            "Έλεγχος φυσικών κουμπιών (Power/Volume)"
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* On-site Service */}
      <section>
        <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
          <Zap className="w-6 h-6" />
          On-Site ή Εργαστήριο
        </h3>
        <p className="text-foreground/90 leading-relaxed">
          Επισκευάζουμε στον χώρο σας για άμεσες βλάβες. Για πιο σύνθετες περιπτώσεις, η συσκευή μεταφέρεται στο εργαστήριο για χρήση ειδικού εξοπλισμού και ελέγχεται με την ίδια σχολαστικότητα.
        </p>
      </section>

      {/* Στατιστικά */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border/50">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">24+</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Σημεία Ελέγχου</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">1000s</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Επισκευές</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">6</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Μήνες Εγγύηση</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">30'</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Μέση Διάρκεια</p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
