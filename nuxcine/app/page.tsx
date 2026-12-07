import { StickyNavigation } from "@/components/StickyNavigation";
import { HeroSection } from "@/components/HeroSection";
import { UpcomingEventsSection } from "@/components/UpcomingEventsSection";
import { WhoWeAreSection } from "@/components/WhoWeAreSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { Showcase3DSection } from "@/components/Showcase3DSection";
import { FooterSection } from "@/components/FooterSection";
import { NuxcineRuntime } from "@/components/NuxcineRuntime";

export default function Home() {
  return (
    <>
      <StickyNavigation />
      <HeroSection />
      <div className="empty-section" />
      <div className="all-sections-wrapper">
        <div
          data-w-id="fb427fae-3205-2f87-dd41-eadd66de26d3"
          className="two-sections-wrapper"
        >
          <UpcomingEventsSection />
          <WhoWeAreSection />
        </div>
        <div className="sections-wrapper">
          <WhatWeDoSection />
          <ServicesSection />
          <SkillsSection />
          <HighlightsSection />
        </div>
      </div>
      <Showcase3DSection />
      <FooterSection />
      <NuxcineRuntime />
    </>
  );
}
