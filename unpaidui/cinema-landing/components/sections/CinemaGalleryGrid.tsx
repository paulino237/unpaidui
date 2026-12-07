"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_CARDS = [
  {
    handle: "@celine.35mm",
    image: "/media/1.webp",
    aspect: "1 / 1.02",
    parallaxY: -18,
  },
  {
    handle: "@lucas.dolby",
    image: "/media/3.webp",
    aspect: "1 / 1.36",
    parallaxY: -34,
  },
  {
    handle: "@kuba.frame",
    image: "/media/5.webp",
    aspect: "1 / 1.52",
    parallaxY: -52,
  },
  {
    handle: "@nocturne.lab",
    image: "/media/7.webp",
    aspect: "1 / 1.12",
    parallaxY: -24,
  },
];

export function CinemaGalleryGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-gallery-header]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-gallery-card]",
        { y: 48, opacity: 0, clipPath: "inset(12% 0% 0% 0% round 10px)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0% round 10px)",
          duration: 0.95,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: "[data-gallery-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>("[data-gallery-card]");
      cards.forEach((card, i) => {
        const shift = GALLERY_CARDS[i]?.parallaxY ?? -24;
        gsap.to(card, {
          y: shift,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery-editorial"
      data-theme="dark"
      className="relative overflow-hidden text-white"
      style={{
        backgroundColor: "#000000",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Subtle 4-column vertical architectural grid lines */}
      <div
        className="v2-container relative"
        style={{ paddingTop: "80px", paddingBottom: "64px" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden lg:grid lg:grid-cols-4"
        >
          <div style={{ borderRight: "1px solid rgba(255, 255, 255, 0.07)" }} />
          <div style={{ borderRight: "1px solid rgba(255, 255, 255, 0.07)" }} />
          <div style={{ borderRight: "1px solid rgba(255, 255, 255, 0.07)" }} />
          <div />
        </div>

        {/* Top split header */}
        <div
          className="relative z-10 grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: "32px", marginBottom: "56px" }}
        >
          <div data-gallery-header>
            <h2
              className="font-medium text-white"
              style={{
                maxWidth: "16ch",
                fontSize: "clamp(2.25rem, 4.1vw, 3.5rem)",
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
              }}
            >
              Des plans qui semblent tournés rien que pour vous.
            </h2>

            <div
              className="flex flex-wrap items-center"
              style={{ marginTop: "28px", gap: "18px" }}
            >
              <a
                href="#catalogue"
                className="inline-flex cursor-pointer items-center justify-center border text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-white hover:text-black"
                style={{
                  height: "42px",
                  paddingLeft: "22px",
                  paddingRight: "22px",
                  backgroundColor: "#0a0a0c",
                  borderColor: "rgba(255, 255, 255, 0.22)",
                  borderRadius: "2px",
                }}
              >
                EXPLORER LA SÉLECTION
              </a>

              <a
                href="#studio"
                className="inline-flex cursor-pointer items-center justify-center font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 transition-colors duration-200 hover:text-white"
              >
                [ DEMANDER UN MASTER ]
              </a>
            </div>
          </div>

          <div data-gallery-header className="flex items-start lg:justify-start">
            <p
              style={{
                maxWidth: "38ch",
                fontSize: "17px",
                lineHeight: 1.48,
                color: "rgba(255, 255, 255, 0.65)",
              }}
            >
              Découvrez des photogrammes restaurés et des étalonnages pensés pour votre esthétique. Plus besoin de fouiller des archives sans fin — place à l’alignement créatif pur.
            </p>
          </div>
        </div>

        {/* Staggered ascending 4-column photo cards */}
        <div
          data-gallery-grid
          className="relative z-10 grid grid-cols-1 items-end sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "20px" }}
        >
          {GALLERY_CARDS.map((card) => (
            <div key={card.handle} data-gallery-card className="flex flex-col will-change-transform">
              <span
                className="font-mono"
                style={{
                  fontSize: "12px",
                  color: "rgba(255, 255, 255, 0.72)",
                  marginBottom: "8px",
                }}
              >
                {card.handle}
              </span>
              <div
                className="group relative w-full overflow-hidden bg-[#050506]"
                style={{
                  aspectRatio: card.aspect,
                  borderRadius: "10px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <img
                  src={card.image}
                  alt={card.handle}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  style={{ display: "block", width: "100%", height: "100%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
