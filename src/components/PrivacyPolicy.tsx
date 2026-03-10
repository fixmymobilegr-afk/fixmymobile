const PrivacyPolicy = () => {
  return (
    <div className="space-y-8 text-foreground/90">
      <div>
        <p className="text-sm text-muted-foreground mb-6">
          Τελευταία ενημέρωση: {new Date().toLocaleDateString('el-GR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <p className="leading-relaxed">
          Η FixMyMobile δεσμεύεται για την προστασία της ιδιωτικότητας και των προσωπικών δεδομένων των 
          πελατών της. Η παρούσα Πολιτική Απορρήτου περιγράφει πώς συλλέγουμε, χρησιμοποιούμε και 
          προστατεύουμε τα προσωπικά σας δεδομένα σύμφωνα με τον Γενικό Κανονισμό Προστασίας Δεδομένων (GDPR).
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">1. Δεδομένα που Συλλέγουμε</h3>
        <p className="leading-relaxed mb-3">
          Κατά τη χρήση των υπηρεσιών μας, ενδέχεται να συλλέξουμε τα ακόλουθα προσωπικά δεδομένα:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Στοιχεία Επικοινωνίας:</strong> Ονοματεπώνυμο, αριθμός τηλεφώνου, διεύθυνση email, διεύθυνση κατοικίας για την παροχή υπηρεσιών κατ' οίκον</li>
          <li><strong>Πληροφορίες Συσκευής:</strong> Μοντέλο συσκευής, αριθμός IMEI, περιγραφή βλάβης</li>
          <li><strong>Οικονομικά Στοιχεία:</strong> Πληροφορίες πληρωμής (μόνο για την ολοκλήρωση της συναλλαγής)</li>
          <li><strong>Στοιχεία Επισκευής:</strong> Ιστορικό επισκευών, εγγυήσεις, παρατηρήσεις</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">2. Σκοπός Επεξεργασίας Δεδομένων</h3>
        <p className="leading-relaxed mb-3">
          Χρησιμοποιούμε τα προσωπικά σας δεδομένα για τους ακόλουθους σκοπούς:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Παροχή και εκτέλεση των υπηρεσιών επισκευής</li>
          <li>Επικοινωνία σχετικά με ραντεβού και την πρόοδο της επισκευής</li>
          <li>Τήρηση αρχείων για εγγυήσεις και υποστήριξη μετά την επισκευή</li>
          <li>Τιμολόγηση και λογιστική διαχείριση</li>
          <li>Βελτίωση των υπηρεσιών μας</li>
          <li>Συμμόρφωση με νομικές υποχρεώσεις</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">3. Νομική Βάση Επεξεργασίας</h3>
        <p className="leading-relaxed mb-3">
          Η επεξεργασία των προσωπικών σας δεδομένων βασίζεται σε:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Εκτέλεση σύμβασης:</strong> Για την παροχή των υπηρεσιών επισκευής που έχετε ζητήσει</li>
          <li><strong>Νόμιμο συμφέρον:</strong> Για τη βελτίωση των υπηρεσιών μας και την επικοινωνία μαζί σας</li>
          <li><strong>Νομική υποχρέωση:</strong> Για τη συμμόρφωση με φορολογικές και λογιστικές απαιτήσεις</li>
          <li><strong>Συγκατάθεση:</strong> Όπου απαιτείται, για συγκεκριμένες δραστηριότητες επεξεργασίας</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">4. Κοινοποίηση Δεδομένων</h3>
        <p className="leading-relaxed">
          Τα προσωπικά σας δεδομένα δεν πωλούνται, ενοικιάζονται ή κοινοποιούνται σε τρίτους, εκτός από 
          τις ακόλουθες περιπτώσεις:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
          <li><strong>Προμηθευτές Ανταλλακτικών:</strong> Μόνο τα απαραίτητα στοιχεία για την προμήθεια ανταλλακτικών</li>
          <li><strong>Λογιστές/Συνεργάτες:</strong> Για τη συμμόρφωση με φορολογικές υποχρεώσεις</li>
          <li><strong>Νομικές Αρχές:</strong> Όταν απαιτείται από το νόμο</li>
        </ul>
        <p className="leading-relaxed mt-3">
          Όλοι οι τρίτοι συνεργάτες μας δεσμεύονται συμβατικά να προστατεύουν τα δεδομένα σας και να 
          συμμορφώνονται με τον GDPR.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">5. Διατήρηση Δεδομένων</h3>
        <p className="leading-relaxed">
          Διατηρούμε τα προσωπικά σας δεδομένα για όσο χρονικό διάστημα είναι απαραίτητο:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
          <li><strong>Στοιχεία επισκευής:</strong> Για τη διάρκεια της εγγύησης (6 μήνες) συν το χρονικό διάστημα που απαιτείται για φορολογικούς σκοπούς</li>
          <li><strong>Οικονομικά στοιχεία:</strong> Σύμφωνα με τις φορολογικές υποχρεώσεις (τυπικά 5-10 έτη)</li>
          <li><strong>Στοιχεία επικοινωνίας:</strong> Μέχρι να ζητήσετε τη διαγραφή τους ή για λογιστικούς λόγους</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">6. Ασφάλεια Δεδομένων</h3>
        <p className="leading-relaxed">
          Λαμβάνουμε τα κατάλληλα τεχνικά και οργανωτικά μέτρα για την προστασία των προσωπικών σας 
          δεδομένων από μη εξουσιοδοτημένη πρόσβαση, απώλεια, καταστροφή ή αλλοίωση. Αυτά περιλαμβάνουν:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3 ml-4">
          <li>Κρυπτογράφηση δεδομένων όπου είναι απαραίτητο</li>
          <li>Περιορισμένη πρόσβαση μόνο σε εξουσιοδοτημένο προσωπικό</li>
          <li>Τακτικές δοκιμές ασφαλείας συστημάτων</li>
          <li>Ασφαλή αποθήκευση φυσικών και ψηφιακών αρχείων</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">7. Τα Δικαιώματά Σας</h3>
        <p className="leading-relaxed mb-3">
          Σύμφωνα με τον GDPR, έχετε τα ακόλουθα δικαιώματα:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Δικαίωμα Πρόσβασης:</strong> Να ζητήσετε αντίγραφο των προσωπικών σας δεδομένων</li>
          <li><strong>Δικαίωμα Διόρθωσης:</strong> Να ζητήσετε τη διόρθωση ανακριβών δεδομένων</li>
          <li><strong>Δικαίωμα Διαγραφής:</strong> Να ζητήσετε τη διαγραφή των δεδομένων σας (υπό προϋποθέσεις)</li>
          <li><strong>Δικαίωμα Περιορισμού:</strong> Να περιορίσετε την επεξεργασία των δεδομένων σας</li>
          <li><strong>Δικαίωμα Φορητότητας:</strong> Να λάβετε τα δεδομένα σας σε δομημένη μορφή</li>
          <li><strong>Δικαίωμα Εναντίωσης:</strong> Να αντιταχθείτε σε συγκεκριμένες επεξεργασίες</li>
          <li><strong>Δικαίωμα Ανάκλησης Συγκατάθεσης:</strong> Να ανακαλέσετε τη συγκατάθεσή σας οποτεδήποτε</li>
        </ul>
        <p className="leading-relaxed mt-4">
          Για να ασκήσετε οποιοδήποτε από τα παραπάνω δικαιώματα, επικοινωνήστε μαζί μας στο 
          <strong> info@fixmymobile.gr</strong>.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">8. Cookies και Τεχνολογίες Παρακολούθησης</h3>
        <p className="leading-relaxed mb-3">
          Η ιστοσελίδα μας χρησιμοποιεί cookies για:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Απαραίτητα Cookies:</strong> Για τη λειτουργία της ιστοσελίδας</li>
          <li><strong>Λειτουργικά Cookies:</strong> Για την αποθήκευση προτιμήσεών σας</li>
          <li><strong>Αναλυτικά Cookies:</strong> Για την κατανόηση της χρήσης της ιστοσελίδας</li>
        </ul>
        <p className="leading-relaxed mt-3">
          Μπορείτε να διαχειριστείτε τις προτιμήσεις cookies από τις ρυθμίσεις του προγράμματος περιήγησής σας.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">9. Ανήλικοι</h3>
        <p className="leading-relaxed">
          Οι υπηρεσίες μας δεν απευθύνονται σε άτομα κάτω των 18 ετών. Δεν συλλέγουμε εν γνώσει μας 
          προσωπικά δεδομένα από ανηλίκους. Εάν είστε γονέας ή κηδεμόνας και πιστεύετε ότι το παιδί σας 
          μας έχει παράσχει προσωπικά δεδομένα, παρακαλούμε επικοινωνήστε μαζί μας.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">10. Αλλαγές στην Πολιτική Απορρήτου</h3>
        <p className="leading-relaxed">
          Ενδέχεται να ενημερώσουμε την παρούσα Πολιτική Απορρήτου περιστασιακά. Θα σας ενημερώσουμε για 
          τυχόν αλλαγές δημοσιεύοντας τη νέα Πολιτική Απορρήτου στην ιστοσελίδα μας με ενημερωμένη ημερομηνία. 
          Σας συνιστούμε να επισκέπτεστε τακτικά αυτή τη σελίδα για να ενημερώνεστε.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-primary mb-4">11. Καταγγελίες</h3>
        <p className="leading-relaxed">
          Εάν πιστεύετε ότι η επεξεργασία των προσωπικών σας δεδομένων παραβιάζει τον GDPR, έχετε το 
          δικαίωμα να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα:
        </p>
        <div className="mt-4 space-y-1 text-sm bg-muted/30 p-4 rounded-lg">
          <p><strong>Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα</strong></p>
          <p>Κηφισίας 1-3, 11523 Αθήνα</p>
          <p>Τηλ: 210 6475 600</p>
          <p>Email: contact@dpa.gr</p>
          <p>Ιστοσελίδα: www.dpa.gr</p>
        </div>
      </div>

      <div className="border-t border-border/50 pt-6 mt-8">
        <h3 className="text-lg font-semibold text-foreground mb-3">Υπεύθυνος Επεξεργασίας</h3>
        <div className="space-y-2">
          <p className="leading-relaxed">
            Υπεύθυνος για την επεξεργασία των προσωπικών σας δεδομένων είναι η:
          </p>
          <div className="mt-4 space-y-2 text-sm bg-muted/30 p-4 rounded-lg">
            <p><strong>FixMyMobile</strong></p>
            <p><strong>Email:</strong> info@fixmymobile.gr</p>
            <p><strong>Τηλέφωνο:</strong> 210 300 2616</p>
            <p><strong>ΑΦΜ:</strong> 173734279</p>
            <p><strong>ΓΕΜΗ:</strong> 188065703000</p>
          </div>
        </div>
      </div>

      <div className="bg-primary/10 border border-primary/30 rounded-lg p-6 mt-8">
        <p className="text-sm leading-relaxed">
          <strong className="text-primary">Σημείωση:</strong> Εάν έχετε οποιεσδήποτε ερωτήσεις ή ανησυχίες 
          σχετικά με την επεξεργασία των προσωπικών σας δεδομένων, μη διστάσετε να επικοινωνήσετε μαζί μας. 
          Δεσμευόμαστε να απαντήσουμε σε όλα τα αιτήματα εντός 30 ημερών.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
