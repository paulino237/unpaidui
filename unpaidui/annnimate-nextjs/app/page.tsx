import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { PlaygroundSection } from "@/components/sections/PlaygroundSection";
import { ValuePropsSection } from "@/components/sections/ValuePropsSection";
import { AgenticMcpSection } from "@/components/sections/AgenticMcpSection";
import { ComponentsGridSection } from "@/components/sections/ComponentsGridSection";
import { ShowcaseSitesSection } from "@/components/sections/ShowcaseSitesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FreeWeeklySection } from "@/components/sections/FreeWeeklySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { EndCtaSection } from "@/components/sections/EndCtaSection";
import { Footer } from "@/components/sections/Footer";
import { GsapRuntime } from "@/components/GsapRuntime";

export default function HomePage() {
  return (
    <>
      <GsapRuntime />
      <Navbar />
      <main>
        <HeroSection />
        <PlaygroundSection />
        <ValuePropsSection />
        <AgenticMcpSection />
        <ComponentsGridSection />
        <ShowcaseSitesSection />
        <TestimonialsSection />
        <PricingSection />
        <FreeWeeklySection />
        <FaqSection />
        <EndCtaSection />
      </main>
      <Footer />
    </>
  );
}
