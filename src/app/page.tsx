import {
  AboutSection,
  ComparisonSection,
  FaqSection,
  FeaturesSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
  InteractiveDemoSection,
  PricingSection,
  PrivacySection,
  ProblemSection,
  TrustStrip,
} from "@/components/sections";
import { StructuredData } from "@/components/seo/StructuredData";

export default function HomePage() {
  return (
    <>
      <StructuredData />

      {/* 1. Hero + Interactive Web/Mobile Workspace Preview */}
      <HeroSection />

      {/* 2. Compatibility & Zero Bank Switching Strip */}
      <TrustStrip />

      {/* 3. The Core Freelancer & Agency Problem (navy) */}
      <ProblemSection />

      {/* 4. Interactive Live Demo: Safe-to-Keep Calculator, Invoice Chaser, 1-Tap Split */}
      <InteractiveDemoSection />

      {/* 5. How It Works (3 steps) */}
      <HowItWorksSection />

      {/* 6. Features Bento Grid */}
      <FeaturesSection />

      {/* 7. Comparison: Spreadsheets vs. QuickBooks vs. Finaca */}
      <ComparisonSection />

      {/* 8. Security & Read-Only Architecture (navy) */}
      <PrivacySection />

      {/* 9. Detailed Who We Are, Founder Note & What We Solve */}
      <AboutSection />

      {/* 10. Pricing */}
      <PricingSection />

      {/* 11. FAQ */}
      <FaqSection />

      {/* 12. Final CTA / Join Early Access (navy) */}
      <FinalCtaSection />
    </>
  );
}
