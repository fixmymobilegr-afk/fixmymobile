import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import StepByStep from "@/components/StepByStep";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SeoFooter from "@/components/SeoFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";
import LegalModal from "@/components/LegalModal";
import ContactModal from "@/components/ContactModal";
import TermsOfService from "@/components/TermsOfService";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import HowItWorks from "@/components/HowItWorks";

const Index = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    // Ανοίγει το contact modal για:
    // 1. Το navigation link "Επικοινωνία" (μόνο αυτό, όχι όλο το nav bar)
    // 2. Το email card "Στείλτε email"
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check αν το element είναι link με href="#contact"
      const isContactNavLink = target.closest('a[href="#contact"]');
      
      // Check αν είναι button ή link (όχι απλό div)
      const isClickableElement = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a');
      
      // Παίρνουμε το text μόνο αν είναι clickable
      const text = isClickableElement ? target.innerText?.trim() : '';
      
      // Ανοίγει modal αν:
      // - Είναι το "Επικοινωνία" navigation link
      // - Ή είναι clickable element που περιέχει "Στείλτε email"
      if (isContactNavLink || (isClickableElement && text?.includes("Στείλτε email"))) {
        e.preventDefault();
        setShowContact(true);
      }
    };

    window.addEventListener('click', handleGlobalClick);
    
    const handleOpenPrivacy = () => setShowPrivacy(true);
    const handleOpenTerms = () => setShowTerms(true);
    window.addEventListener('openPrivacyPolicy', handleOpenPrivacy);
    window.addEventListener('openTerms', handleOpenTerms);
    
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('openPrivacyPolicy', handleOpenPrivacy);
      window.removeEventListener('openTerms', handleOpenTerms);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero onContactClick={() => setShowContact(true)} />
        <Services />
        <WhyChooseUs />
        <StepByStep />
        <FAQ />
        <Contact onContactClick={() => setShowContact(true)} />
      </main>
      
      {/* SEO Footer - Πριν απο το κανονικο Footer */}
      <SeoFooter />
      
      <Footer 
        onOpenTerms={() => setShowTerms(true)}
        onOpenPrivacy={() => setShowPrivacy(true)}
        onOpenHowItWorks={() => setShowHowItWorks(true)}
        onOpenContact={() => setShowContact(true)} 
      />
      
      <WhatsAppButton />
      <CookieConsent />

      <ContactModal
        isOpen={showContact}
        onClose={() => setShowContact(false)}
      />

      <LegalModal isOpen={showTerms} onClose={() => setShowTerms(false)} title="Όροι Χρήσης">
        <TermsOfService />
      </LegalModal>

      <LegalModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} title="Πολιτική Απορρήτου">
        <PrivacyPolicy />
      </LegalModal>

      <LegalModal isOpen={showHowItWorks} onClose={() => setShowHowItWorks(false)} title="Πώς Δουλεύουμε">
        <HowItWorks />
      </LegalModal>
    </div>
  );
};

export default Index;
