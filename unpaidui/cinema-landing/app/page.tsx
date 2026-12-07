import { Navbar } from "@/components/sections/Navbar";
import { HeroProjection } from "@/components/sections/HeroProjection";
import { CinemaGalleryGrid } from "@/components/sections/CinemaGalleryGrid";
import { CinemaOrbitalMuseum } from "@/components/sections/CinemaOrbitalMuseum";
import { CinemaHowItWorks } from "@/components/sections/CinemaHowItWorks";
import { FestivalMarquee } from "@/components/sections/FestivalMarquee";
import { FilmDeck3D } from "@/components/sections/FilmDeck3D";
import { EditingPlayground } from "@/components/sections/EditingPlayground";
import { ManifestoStats } from "@/components/sections/ManifestoStats";
import { StudioBento } from "@/components/sections/StudioBento";
import { DirectorsTestimonials } from "@/components/sections/DirectorsTestimonials";
import { PricingOdometer } from "@/components/sections/PricingOdometer";
import { FaqAndEndCta } from "@/components/sections/FaqAndEndCta";
import { NocturneFooter } from "@/components/sections/NocturneFooter";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroProjection />
        <CinemaGalleryGrid />
        <CinemaOrbitalMuseum />
        <CinemaHowItWorks />
        <FestivalMarquee />
        <FilmDeck3D />
        <EditingPlayground />
        <ManifestoStats />
        <StudioBento />
        <DirectorsTestimonials />
        <PricingOdometer />
        <FaqAndEndCta />
      </main>
      <NocturneFooter />
    </>
  );
}
