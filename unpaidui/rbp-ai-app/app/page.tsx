import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { VideoShowcase } from "@/components/video-showcase";
import { Manifesto } from "@/components/manifesto";
import { Features } from "@/components/features";
import { AppShowcase } from "@/components/app-showcase";
import { Gallery } from "@/components/gallery";
import { Integrations } from "@/components/integrations";
import { Testimonials } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div id="top" className="bg-background text-foreground flex min-h-screen flex-col">
      <Nav />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <Hero />
        <VideoShowcase />
        <Manifesto />
        <Features />
        <AppShowcase />
        <Gallery />
        <Integrations />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
