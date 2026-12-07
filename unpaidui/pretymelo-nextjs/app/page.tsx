import { HeaderSection } from "@/components/sections/HeaderSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { StylesSection } from "@/components/sections/StylesSection";
import { UsecasesSection } from "@/components/sections/UsecasesSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { EndCtaSection } from "@/components/sections/EndCtaSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { PretymeloRuntime } from "@/components/PretymeloRuntime";

export default function HomePage() {
  return (
    <>
      <PretymeloRuntime />
      <HeaderSection />
      <main>
        <HeroSection />
        <StylesSection />
        <UsecasesSection />
        <ShowcaseSection />
        <HowItWorksSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <EndCtaSection />
      </main>
      <FooterSection />
    </>
  );
}
