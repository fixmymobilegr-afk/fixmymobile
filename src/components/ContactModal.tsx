import { X, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    device: "",
    issue: "",
    acceptTerms: false
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setIsSubmitted(false);
        setIsSubmitting(false);
        setFormData({
          name: "",
          phone: "",
          device: "",
          issue: "",
          acceptTerms: false
        });
      }, 300);
    }
  }, [isOpen]);

  // Custom validation messages in Greek
  const setCustomValidity = (element: HTMLInputElement | HTMLTextAreaElement, message: string) => {
    element.setCustomValidity(message);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Custom Greek validation
    const form = e.currentTarget;
    const nameInput = form.elements.namedItem('name') as HTMLInputElement;
    const phoneInput = form.elements.namedItem('phone') as HTMLInputElement;
    const deviceInput = form.elements.namedItem('device') as HTMLInputElement;
    const issueInput = form.elements.namedItem('issue') as HTMLTextAreaElement;
    const termsInput = form.elements.namedItem('acceptTerms') as HTMLInputElement;

    // Reset custom validity
    nameInput.setCustomValidity('');
    phoneInput.setCustomValidity('');
    deviceInput.setCustomValidity('');
    issueInput.setCustomValidity('');
    termsInput.setCustomValidity('');

    // Validate in Greek
    if (!formData.name.trim()) {
      nameInput.setCustomValidity('Παρακαλώ συμπληρώστε το ονοματεπώνυμό σας');
      nameInput.reportValidity();
      return;
    }

    if (!formData.phone.trim()) {
      phoneInput.setCustomValidity('Παρακαλώ συμπληρώστε το τηλέφωνό σας');
      phoneInput.reportValidity();
      return;
    }

    if (!formData.device.trim()) {
      deviceInput.setCustomValidity('Παρακαλώ συμπληρώστε το μοντέλο της συσκευής');
      deviceInput.reportValidity();
      return;
    }

    if (!formData.issue.trim()) {
      issueInput.setCustomValidity('Παρακαλώ περιγράψτε τη βλάβη');
      issueInput.reportValidity();
      return;
    }

    if (!formData.acceptTerms) {
      termsInput.setCustomValidity('Πρέπει να αποδεχτείτε τους όρους χρήσης');
      termsInput.reportValidity();
      return;
    }

    setIsSubmitting(true);

    try {
      // Netlify Forms submission
      const formDataToSend = new FormData(form);

      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formDataToSend as any).toString(),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setIsSubmitting(false);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setIsSubmitting(false);
      alert("Παρουσιάστηκε σφάλμα κατά την αποστολή. Παρακαλώ δοκιμάστε ξανά ή καλέστε μας στο 210 300 2616");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Clear custom validity on change
    (e.target as HTMLInputElement).setCustomValidity('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/95 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[90vh] bg-card border border-primary/30 rounded-2xl shadow-2xl glow-cyan overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border/50 px-6 py-4 flex items-center justify-between backdrop-blur-sm z-10">
          <h2 className="text-2xl font-bold text-gradient">
            {isSubmitted ? "Επιτυχής Αποστολή" : "Επικοινωνία"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors group"
            aria-label="Κλείσιμο"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5 text-muted-foreground group-hover:text-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)] px-6 py-6">
          {isSubmitted ? (
            // Success Message
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Το μήνυμά σας στάλθηκε!
              </h3>
              <p className="text-muted-foreground mb-6">
                Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό για την επισκευή της συσκευής σας.
              </p>
              <a
                href="tel:2103002616"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
              >
                Ή καλέστε μας τώρα: 210 300 2616
              </a>
            </div>
          ) : (
            // Contact Form
            <form
              name="contact-fixmymobile"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
              noValidate
            >
              {/* Netlify form fields */}
              <input type="hidden" name="form-name" value="contact-fixmymobile" />
              <p className="hidden">
                <label>
                  Don't fill this out: <input name="bot-field" tabIndex={-1} />
                </label>
              </p>

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Ονοματεπώνυμο <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="π.χ. Γιάννης Παπαδόπουλος"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Τηλέφωνο <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="π.χ. 6912345678"
                />
              </div>

              {/* Device Model */}
              <div>
                <label htmlFor="device" className="block text-sm font-medium text-foreground mb-2">
                  Μοντέλο Συσκευής <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  id="device"
                  name="device"
                  required
                  value={formData.device}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="π.χ. iPhone 13, Samsung Galaxy S21, Xiaomi Redmi Note 10"
                />
              </div>

              {/* Issue Description */}
              <div>
                <label htmlFor="issue" className="block text-sm font-medium text-foreground mb-2">
                  Περιγραφή Βλάβης <span className="text-primary">*</span>
                </label>
                <textarea
                  id="issue"
                  name="issue"
                  required
                  rows={4}
                  value={formData.issue}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="π.χ. Η οθόνη έσπασε από πτώση, δεν φορτίζει, το ακουστικό δεν λειτουργεί..."
                />
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  name="acceptTerms"
                  required
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <label htmlFor="acceptTerms" className="text-sm text-muted-foreground">
                  Αποδέχομαι τους{" "}
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('openTerms'))}
                    className="text-primary hover:underline font-medium"
                    disabled={isSubmitting}
                  >
                    Όρους Χρήσης
                  </button>{" "}
                  και την{" "}
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('openPrivacyPolicy'))}
                    className="text-primary hover:underline font-medium"
                    disabled={isSubmitting}
                  >
                    Πολιτική Απορρήτου
                  </button>{" "}
                  <span className="text-primary">*</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all hover:scale-105 glow-cyan-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Αποστολή...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Αποστολή Αιτήματος
                  </>
                )}
              </button>

              <p className="text-xs text-center text-muted-foreground">
                Ή καλέστε μας απευθείας:{" "}
                <a href="tel:2103002616" className="text-primary hover:underline font-medium">
                  210 300 2616
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
