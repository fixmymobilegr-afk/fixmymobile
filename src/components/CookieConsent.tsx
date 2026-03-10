import { useState, useEffect } from "react";
import { Cookie, X, ChevronDown, ChevronUp } from "lucide-react";

interface ConsentSettings {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const GA_MEASUREMENT_ID = "G-MPHV4901WF";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<ConsentSettings>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // ==================== GOOGLE ANALYTICS LOGIC - START ====================
  
  // Initialize Google Analytics
  const initializeGA = (settings: ConsentSettings) => {
    if (window.gtag) {
      updateGAConsent(settings);
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());

    // Set consent mode
    window.gtag('consent', 'default', {
      'analytics_storage': settings.analytics ? 'granted' : 'denied',
      'ad_storage': settings.marketing ? 'granted' : 'denied',
      'ad_user_data': settings.marketing ? 'granted' : 'denied',
      'ad_personalization': settings.marketing ? 'granted' : 'denied',
    });

    // Initialize GA
    window.gtag('config', GA_MEASUREMENT_ID, {
      'anonymize_ip': true,
      'cookie_flags': 'SameSite=None;Secure'
    });

    // Load script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  };

  // Update GA consent
  const updateGAConsent = (settings: ConsentSettings) => {
    if (window.gtag) {
      window.gtag('consent', 'update', {
        'analytics_storage': settings.analytics ? 'granted' : 'denied',
        'ad_storage': settings.marketing ? 'granted' : 'denied',
        'ad_user_data': settings.marketing ? 'granted' : 'denied',
        'ad_personalization': settings.marketing ? 'granted' : 'denied',
      });
    }
  };

  // ==================== GOOGLE ANALYTICS LOGIC - END ====================

  // ==================== META PIXEL LOGIC - START ====================
  
  const FB_PIXEL_ID = "953903464965146";

  // Initialize Meta Pixel
  const initializeFBPixel = () => {
    if (window.fbq) {
      console.log("Meta Pixel already initialized");
      return;
    }

    // Create fbq function
    window.fbq = function() {
      if (window.fbq.callMethod) {
        window.fbq.callMethod.apply(window.fbq, arguments);
      } else {
        window.fbq.queue.push(arguments);
      }
    };
    
    if (!window._fbq) window._fbq = window.fbq;
    window.fbq.push = window.fbq;
    window.fbq.loaded = true;
    window.fbq.version = '2.0';
    window.fbq.queue = [];

    // Load Meta Pixel script
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    // Initialize and track PageView
    script.onload = () => {
      window.fbq('init', FB_PIXEL_ID);
      window.fbq('track', 'PageView');
      console.log("Meta Pixel initialized and PageView tracked");
    };
  };

  // ==================== META PIXEL LOGIC - END ====================

  useEffect(() => {
    const savedConsent = localStorage.getItem("fixmymobile_cookie_consent");
    if (!savedConsent) {
      setTimeout(() => setIsVisible(true), 1000);
    } else if (savedConsent !== "pending") {
      try {
        const parsed = JSON.parse(savedConsent);
        setConsent(parsed);
        
        // Auto-initialize GA if analytics was accepted
        if (parsed.analytics) {
          initializeGA(parsed);
        }
        
        // Auto-initialize Meta Pixel if marketing was accepted
        if (parsed.marketing) {
          initializeFBPixel();
        }
      } catch (e) {
        if (savedConsent === "true") {
          const settings = { necessary: true, analytics: true, marketing: true };
          setConsent(settings);
          initializeGA(settings);
          initializeFBPixel();
        }
      }
    }
  }, []);

  const saveConsent = (settings: ConsentSettings) => {
    localStorage.setItem("fixmymobile_cookie_consent", JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent('onCookieConsentUpdate', { detail: settings }));
    
    // Initialize or update GA based on consent
    if (settings.analytics) {
      initializeGA(settings);
    } else if (window.gtag) {
      updateGAConsent(settings);
    }
    
    // Initialize Meta Pixel if marketing is accepted
    if (settings.marketing) {
      initializeFBPixel();
    }
    
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
  };

  const handleAcceptSelected = () => {
    saveConsent(consent);
  };

  const handleDecline = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  const toggleConsent = (key: keyof ConsentSettings) => {
    if (key === 'necessary') return;
    setConsent(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[100] w-[340px] animate-in slide-in-from-left duration-300">
      <div className="bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
          <div className="flex items-center gap-2">
            <Cookie className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Cookies</span>
          </div>
          <button
            onClick={handleClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Κλείσιμο"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Χρησιμοποιούμε cookies για την ομαλή λειτουργία του ιστότοπου.{" "}
            <button 
              className="text-primary hover:underline"
              onClick={() => window.dispatchEvent(new CustomEvent('openPrivacyPolicy'))}
            >
              Πολιτική Απορρήτου
            </button>
          </p>

          {/* Settings Panel */}
          {showSettings && (
            <div className="space-y-2 text-xs pb-2">
              {/* Necessary */}
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Απαραίτητα</span>
                <div className="w-4 h-4 bg-primary/20 rounded-sm flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-sm" />
                </div>
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between">
                <span className="text-foreground">Αναλυτικά</span>
                <button
                  onClick={() => toggleConsent('analytics')}
                  className={`w-9 h-5 rounded-full transition-colors relative ${
                    consent.analytics ? 'bg-secondary' : 'bg-border'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
                    consent.analytics ? 'translate-x-4' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>

              {/* Marketing */}
              <div className="flex items-center justify-between">
                <span className="text-foreground">Marketing</span>
                <button
                  onClick={() => toggleConsent('marketing')}
                  className={`w-9 h-5 rounded-full transition-colors relative ${
                    consent.marketing ? 'bg-secondary' : 'bg-border'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
                    consent.marketing ? 'translate-x-4' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleAcceptAll}
              className="flex-1 px-3 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Αποδοχή Όλων
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="px-3 py-2 border border-border text-foreground text-xs font-medium rounded-lg hover:bg-muted/50 transition-colors flex items-center gap-1.5"
            >
              {showSettings ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
          </div>

          {/* Accept Selected (when settings open) */}
          {showSettings && (
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleAcceptSelected}
                className="flex-1 px-3 py-2 bg-secondary text-secondary-foreground text-xs font-medium rounded-lg hover:bg-secondary/90 transition-colors"
              >
                Αποδοχή Επιλεγμένων
              </button>
              <button
                onClick={handleDecline}
                className="px-3 py-2 text-muted-foreground text-xs font-medium rounded-lg hover:text-foreground transition-colors"
              >
                Όχι
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// TypeScript declarations
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: any;
    _fbq: any;
  }
}

export default CookieConsent;
