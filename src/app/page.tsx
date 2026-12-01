import {
  FaqSection,
  FeaturesSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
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

      {/* 2 Hero (ice) */}
      <HeroSection />

      {/* 3 Trust strip */}
      <TrustStrip />

      {/* 4 Problem (navy) */}
      <ProblemSection />

      {/* 5 How it works (ice) */}
      <HowItWorksSection />

      {/* 6 Features bento grid (ice) */}
      <FeaturesSection />

      {/* 7 Privacy (navy) */}
      <PrivacySection />

      {/* 8 Pricing (ice) */}
      <PricingSection />

      {/* 9 FAQ (ice) */}
      <FaqSection />

      {/* 10 Final CTA / Join Waitlist (navy) */}
      <FinalCtaSection />
    </>
  );
}
