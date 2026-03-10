const TermsOfService = () => {
  return (
    <div className="space-y-6 text-foreground/90">
      <div>
        <p className="text-sm text-muted-foreground mb-6">
          Τελευταία ενημέρωση: {new Date().toLocaleDateString('el-GR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <p className="leading-relaxed mb-6">
          Οι παρόντες Όροι Χρήσης διέπουν τη χρήση των υπηρεσιών επισκευής που προσφέρει η FixMyMobile. 
          Παρακαλούμε διαβάστε προσεκτικά τους ακόλουθους όρους πριν χρησιμοποιήσετε τις υπηρεσίες μας.
        </p>
      </div>

      <div className="space-y-5">
        {/* Point 1 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">1. Γενικοί Όροι</h3>
          <p className="leading-relaxed">
            Η FixMyMobile παρέχει υπηρεσίες επισκευής συσκευών είτε στον χώρο του πελάτη (on-site), 
            είτε μέσω παραλαβής και παράδοσης (Pick up & Return) εφόσον η φύση της επισκευής το απαιτεί.
          </p>
        </div>

        {/* Point 2 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">2. Διάγνωση Συσκευής</h3>
          <p className="leading-relaxed">
            Η διάγνωση στον χώρο σας δεν εγγυάται ότι η επισκευή είναι εφικτή, ούτε αποτελεί δέσμευση 
            επιτυχούς αποκατάστασης.
          </p>
        </div>

        {/* Point 3 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">3. Χρόνοι Επισκευής</h3>
          <p className="leading-relaxed">
            Οι χρόνοι που αναφέρονται είναι ενδεικτικοί. Ο τελικός χρόνος μπορεί να διαφοροποιηθεί 
            ανάλογα με τη φύση της βλάβης, τη διαθεσιμότητα ανταλλακτικών και τις τεχνικές προκλήσεις.
          </p>
        </div>

        {/* Point 4 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">4. Προϋπάρχουσες Βλάβες</h3>
          <p className="leading-relaxed">
            Δεν φέρουμε ευθύνη για προβλήματα που προϋπήρχαν ή οφείλονται σε πτώση, υγρασία ή κακή χρήση.
          </p>
        </div>

        {/* Point 5 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">5. Παρέμβαση Τρίτου</h3>
          <p className="leading-relaxed">
            Καμία ευθύνη δεν φέρουμε για συσκευές που έχουν ανοιχτεί από μη εξουσιοδοτημένο τεχνικό στο 
            παρελθόν.
          </p>
        </div>

        {/* Point 6 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">6. Βρεγμένες Συσκευές</h3>
          <p className="leading-relaxed">
            Σε συσκευές με υγρασία δεν παρέχεται καμία εγγύηση και η επισκευή γίνεται με αποκλειστική 
            ευθύνη του πελάτη.
          </p>
        </div>

        {/* Point 7 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">7. Επισκευές Πλακέτας</h3>
          <p className="leading-relaxed">
            Είναι σύνθετες εργασίες και η διάγνωση δεν εγγυάται επιτυχή επισκευή.
          </p>
        </div>

        {/* Point 8 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">8. Δεδομένα Πελάτη</h3>
          <p className="leading-relaxed">
            Ο πελάτης είναι αποκλειστικά υπεύθυνος για το backup των δεδομένων του. Η FixMyMobile δεν 
            φέρει ευθύνη για τυχόν απώλεια δεδομένων.
          </p>
        </div>

        {/* Point 9 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">9. Εγγύηση Επισκευών</h3>
          <p className="leading-relaxed">
            Παρέχεται εγγύηση 6 μηνών αποκλειστικά για το ανταλλακτικό και την εργασία που 
            πραγματοποιήθηκε.
          </p>
        </div>

        {/* Point 10 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">10. Χώρος Επισκευής</h3>
          <p className="leading-relaxed">
            Για on-site επισκευές, ο πελάτης οφείλει να παρέχει έναν βασικό χώρο (τραπέζι, φωτισμό).
          </p>
        </div>

        {/* Point 11 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">11. Ακύρωση Ραντεβού</h3>
          <p className="leading-relaxed">
            Η επιχείρηση διατηρεί το δικαίωμα αλλαγής ώρας ραντεβού λόγω ανωτέρας βίας (κίνηση, έκτακτες 
            συνθήκες).
          </p>
        </div>

        {/* Point 12 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">12. Περιορισμός Ευθύνης</h3>
          <p className="leading-relaxed">
            Δεν ευθυνόμαστε για έμμεσες ζημίες ή απώλεια εισοδήματος από τη χρήση της συσκευής.
          </p>
        </div>

        {/* Point 13 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">13. Πολιτική Απορρήτου</h3>
          <p className="leading-relaxed">
            Τα στοιχεία επικοινωνίας χρησιμοποιούνται αποκλειστικά για την εξυπηρέτηση του ραντεβού και 
            την έκδοση παραστατικών.
          </p>
        </div>

        {/* Point 14 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">14. Εφαρμοστέο Δίκαιο</h3>
          <p className="leading-relaxed">
            Αρμόδια για κάθε διαφορά είναι τα δικαστήρια Αθηνών.
          </p>
        </div>

        {/* Point 15 */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">15. Δυνατότητα Μεταφοράς & Tablets</h3>
          <p className="leading-relaxed">
            Λόγω τεχνικών απαιτήσεων και ανάγκης ειδικού εξοπλισμού, οι επισκευές σε Tablets και σύνθετες 
            βλάβες σε κινητά ενδέχεται να πραγματοποιούνται αποκλειστικά στο εργαστήριο. Η FixMyMobile 
            δύναται να παραλάβει τη συσκευή και να την επιστρέψει σε χρόνο που θα συμφωνηθεί ανάλογα με 
            τις συνθήκες της επισκευής.
          </p>
        </div>

                {/* Point 16 - Blends in perfectly */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">16. Κόστος Διάγνωσης & Μετάβασης</h3>
          <p className="leading-relaxed">
            Η διάγνωση της βλάβης παρέχεται δωρεάν αποκλειστικά στην περίπτωση που ο πελάτης αποδεχθεί το 
            κόστος και προχωρήσει στην επισκευή της συσκευής. Εάν μετά τη μετάβαση του τεχνικού στον χώρο 
            σας ή τη διάγνωση στο εργαστήριο, ο πελάτης επιλέξει να μην προχωρήσει στην επισκευή, 
            ισχύει ελάχιστη χρέωση ελέγχου και μετάβασης 20€ για την κάλυψη των εξόδων κίνησης και του 
            χρόνου απασχόλησης του τεχνικού.
          </p>
        </div>

        {/* Point 17 - Samsung Warranty & OEM Screens */}
        <div className="border-l-2 border-primary/50 pl-4">
          <h3 className="text-lg font-semibold text-primary mb-2">17. Ειδικοί Όροι Εγγύησης Samsung & OEM Ανταλλακτικών</h3>
          <p className="leading-relaxed">
            Λόγω της ιδιαίτερης τεχνολογίας των πάνελ της Samsung, η εγγύηση 6 μηνών παρέχεται αποκλειστικά 
            και μόνο σε γνήσια ανταλλακτικά (Service Pack). Σε περίπτωση που ο πελάτης επιλέξει την τοποθέτηση 
            συμβατής οθόνης (OEM/Copy) για λόγους κόστους, η εγγύηση καλύπτει την ορθή λειτουργία αποκλειστικά 
            κατά την παράδοση της συσκευής. Η εγγύηση ΔΕΝ καλύπτει μελλοντικές δυσλειτουργίες του πάνελ όπως: 
            κάθετες ή οριζόντιες γραμμές, μαύρα στίγματα (spots), αλλοίωση χρωμάτων, τρεμόπαιγμα (flickering), 
            απώλεια απόκρισης αφής (ghost touching) ή ολική παύση λειτουργίας (μαύρη οθόνη) μετά από πτώση, 
            πίεση ή επαφή με υγρασία, ακόμη και αν το εξωτερικό κρύσταλλο της συσκευής παραμένει άθικτο.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="border-t border-border/50 pt-6 mt-8">
        <h3 className="text-lg font-semibold text-foreground mb-3">Επικοινωνία</h3>
        <p className="leading-relaxed mb-4">
          Για οποιαδήποτε ερώτηση ή διευκρίνιση σχετικά με τους Όρους Χρήσης, μπορείτε να επικοινωνήσετε 
          μαζί μας:
        </p>
        <div className="space-y-2 text-sm bg-muted/30 p-4 rounded-lg">
          <p><strong>Email:</strong> info@fixmymobile.gr</p>
          <p><strong>Τηλέφωνο:</strong> 210 300 2616</p>
          <p><strong>ΑΦΜ:</strong> 173734279</p>
          <p><strong>ΓΕΜΗ:</strong> 188065703000</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
