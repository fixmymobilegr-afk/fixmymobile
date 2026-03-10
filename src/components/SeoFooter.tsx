const SeoFooter = () => {
  return (
    <section className="border-t border-border/10 bg-background/50">
      <div className="container px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* SEO Title */}
          <h2 className="text-sm font-semibold text-muted-foreground/40 mb-4 text-center">
            Εξειδικευμένο Service Κινητών & Tablet στην Αττική
          </h2>
          
          {/* SEO Content */}
          <div className="text-[10px] text-muted-foreground/30 leading-relaxed space-y-3">
            <p>
              Στο <strong>FixMyMobile</strong> προσφέρουμε επαγγελματικές λύσεις για κάθε βλάβη. 
              Εξειδικευόμαστε στην <strong>επισκευή iPhone</strong> (όλα τα μοντέλα), 
              <strong>service Samsung Galaxy</strong>, καθώς και σε επισκευές συσκευών 
              <strong>Xiaomi</strong>, <strong>Huawei</strong> και <strong>Realme</strong>. 
              Αναλαμβάνουμε την <strong>άμεση αλλαγή οθόνης</strong>, 
              <strong>αντικατάσταση μπαταρίας</strong>, 
              <strong>επισκευή θύρας φόρτισης</strong> και αποκατάσταση βλάβης από νερό. 
              Με την υπηρεσία <strong>επισκευή κινητού στον χώρο σας</strong>, 
              καλύπτουμε όλη την <strong>Αθήνα</strong> και τα προάστια της <strong>Αττικής</strong>, 
              προσφέροντας εγγυημένη ποιότητα ανταλλακτικών και δωρεάν διάγνωση.
            </p>

            {/* Περιοχές Εξυπηρέτησης */}
            <div className="pt-2">
              <p className="font-medium text-muted-foreground/35 mb-1">
                Περιοχές Εξυπηρέτησης:
              </p>
              <p className="text-muted-foreground/30">
                <strong>Κέντρο Αθήνας</strong> • 
                <strong> Βόρεια Προάστια</strong> • 
                <strong> Νότια Προάστια</strong> • 
                <strong> Δυτικά Προάστια</strong> • 
                <strong> Πειραιάς</strong> • 
                Γλυφάδα • Χαλάνδρι • Μαρούσι • Κηφισιά • Ηλιούπολη • Αγία Παρασκευή
              </p>
            </div>

            {/* Επιπλέον Keywords */}
            <div className="pt-2">
              <p className="font-medium text-muted-foreground/35 mb-1">
                Υπηρεσίες:
              </p>
              <p className="text-muted-foreground/30">
                Service κινητών <strong>iPhone 13</strong>, <strong>iPhone 14</strong>, 
                <strong> iPhone 15</strong> • 
                Επισκευή <strong>Samsung Galaxy S21</strong>, <strong>S22</strong>, <strong>S23</strong> • 
                Service <strong>Xiaomi Redmi Note</strong> • 
                Επισκευή <strong>Huawei P30</strong>, <strong>P40</strong> • 
                Αλλαγή οθόνης <strong>iPad</strong> • 
                <strong>Επισκευή tablets Android</strong> • 
                Τεχνικός κινητών <strong>κατ' οίκον</strong> • 
                <strong>On-site service</strong> Αττική
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeoFooter;
