import { HeaderSection } from "@/components/sections/HeaderSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShowcaseReelSection } from "@/components/sections/ShowcaseReelSection";
import { IdeaToMotionSection } from "@/components/sections/IdeaToMotionSection";
import { CreativeRangeSection } from "@/components/sections/CreativeRangeSection";
import { QuoteOneSection } from "@/components/sections/QuoteOneSection";
import { ScaleMotionSection } from "@/components/sections/ScaleMotionSection";
import { QuoteTwoSection } from "@/components/sections/QuoteTwoSection";
import { TeamCollabSection } from "@/components/sections/TeamCollabSection";
import { TemplatesSection } from "@/components/sections/TemplatesSection";
import { CommunityUpdatesSection } from "@/components/sections/CommunityUpdatesSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { JitterRuntime } from "@/components/JitterRuntime";

export default function HomePage() {
  return (
    <div id="__next">
      <JitterRuntime />
      <HeaderSection />
      <main>
        <HeroSection />
        <ShowcaseReelSection />
        <IdeaToMotionSection />
        <CreativeRangeSection />
        <QuoteOneSection />
        <ScaleMotionSection />
        <QuoteTwoSection />
        <TeamCollabSection />
        <TemplatesSection />
        <CommunityUpdatesSection />
      </main>
      <FooterSection />
    </div>
  );
}
