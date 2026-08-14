import { useCallback, useEffect, useState } from "react";
import { AdditionalServices } from "./components/AdditionalServices";
import { Benefits } from "./components/Benefits";
import { ContactCTA } from "./components/ContactCTA";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InquiryModal } from "./components/InquiryModal";
import { MobileInstagramCTA } from "./components/MobileInstagramCTA";
import { Process } from "./components/Process";
import { Programs } from "./components/Programs";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("pioner-theme") || "dark";
  });

  useScrollReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("pioner-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#fffafb" : "#08080a");
  }, [theme]);

  const openInquiry = useCallback((offer = null) => {
    setSelectedOffer(offer);
    setInquiryOpen(true);
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiryOpen(false);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  return (
    <div className="app-shell min-h-screen overflow-x-hidden bg-[#08080a] text-white">
      <Header theme={theme} onToggleTheme={toggleTheme} onStartCoaching={() => openInquiry()} />
      <main>
        <Hero onStartCoaching={() => openInquiry()} />
        <Benefits />
        <Programs onSelectPlan={openInquiry} />
        <AdditionalServices onSelectService={openInquiry} />
        <Process />
        <FAQ />
        <ContactCTA onStartCoaching={() => openInquiry()} />
      </main>
      <Footer />
      <MobileInstagramCTA onStartCoaching={() => openInquiry()} />
      <InquiryModal
        open={inquiryOpen}
        offer={selectedOffer}
        onClose={closeInquiry}
        onOfferChange={setSelectedOffer}
      />
    </div>
  );
}
