import { BenefitsSection } from "@/components/landing-page/BenefitsSection";
import { CtaSection } from "@/components/landing-page/CtaSection";
import { FaqSection } from "@/components/landing-page/FaqSection";
import { FeaturesSection } from "@/components/landing-page/FeaturesSection";
import { Footer } from "@/components/landing-page/Footer";
import { HeroSection } from "@/components/landing-page/HeroSection";
import { HowItWorksSection } from "@/components/landing-page/HowItWorksSection";
import { Navbar } from "@/components/landing-page/Navbar";
import { TestimonialsSection } from "@/components/landing-page/TestimonialsSection";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
}