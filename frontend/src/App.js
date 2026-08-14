import { useEffect } from "react";
import "@/App.css";
import { Toaster } from "sonner";
import { LangProvider } from "@/i18n";
import { initLenis } from "@/lib/smooth";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { ValueMarquee } from "@/components/site/ValueMarquee";
import { ValueSection } from "@/components/site/ValueSection";
import { Services } from "@/components/site/Services";
import { Demonstrations } from "@/components/site/Demonstrations";
import { HowItWorks } from "@/components/site/HowItWorks";
import { WhyUs } from "@/components/site/WhyUs";
import { About } from "@/components/site/About";
import { Quotation } from "@/components/site/Quotation";
import { Faq } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

function App() {
  useEffect(() => {
    initLenis();
  }, []);

  return (
    <LangProvider>
      <div className="App min-h-screen bg-ink text-white antialiased">
        <Navbar />
        <main>
          <Hero />
          <ValueMarquee />
          <ValueSection />
          <Services />
          <Demonstrations />
          <HowItWorks />
          <WhyUs />
          <About />
          <Quotation />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <Toaster position="top-center" theme="dark" richColors />
      </div>
    </LangProvider>
  );
}

export default App;
