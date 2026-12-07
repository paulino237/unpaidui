"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HeroProjection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { y: 14, opacity: 0.92 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power3.out" }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative flex flex-col justify-between overflow-hidden bg-[#000000] text-white"
      style={{ minHeight: "100svh" }}
    >
      {/* Fluted-glass cinema backdrop */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <img
          src="/media/4.webp"
          alt=""
          className="h-full w-full object-cover"
          style={{ transform: "scale(1.15)", opacity: 0.62, filter: "blur(8px)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0.62) 0%, rgba(10,14,22,0.48) 55%, rgba(0,0,0,0.88) 100%), linear-gradient(90deg, rgba(72,96,128,0.34) 0%, rgba(0,0,0,0.45) 48%, rgba(255,185,6,0.24) 100%)",
          }}
        />
        {/* Vertical fluted glass ribs */}
        <div
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.02) 4px, rgba(0,0,0,0.52) 16px, rgba(255,255,255,0.05) 26px, rgba(0,0,0,0.35) 30px)",
            backgroundSize: "30px 100%",
          }}
        />
        {/* Bottom vignette into pure black */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: "140px",
            background: "linear-gradient(to bottom, transparent 0%, #000000 100%)",
          }}
        />
      </div>

      {/* Top spacer for floating navbar */}
      <div className="shrink-0" style={{ height: "80px" }} />

      {/* Center focal composition */}
      <div
        className="v2-container relative z-10 my-auto flex flex-col items-center text-center"
        style={{ paddingTop: "32px", paddingBottom: "32px" }}
      >
        <h1
          data-hero-reveal
          className="mx-auto font-normal text-white"
          style={{
            fontFamily: "var(--font-serif)",
            maxWidth: "94vw",
            fontSize: "clamp(3.4rem, 7.2vw, 6.5rem)",
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
          }}
        >
          <span className="md:whitespace-nowrap">
            Rien de tel qu’un{" "}
            <span
              className="inline-flex items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/15 align-middle shadow-lg"
              style={{
                width: "1.55em",
                height: "0.76em",
                marginLeft: "0.12em",
                marginRight: "0.12em",
                verticalAlign: "middle",
              }}
            >
              <img
                src="/media/edoardo_avatar.avif"
                alt="Cinéaste"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </span>{" "}
            <em className="italic">cinéaste</em>
          </span>
          <br />
          <span className="md:whitespace-nowrap">
            pour révéler un autre{" "}
            <span
              className="inline-flex items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/15 align-middle shadow-lg"
              style={{
                width: "1.55em",
                height: "0.76em",
                marginLeft: "0.12em",
                marginRight: "0.12em",
                verticalAlign: "middle",
              }}
            >
              <img
                src="/media/jordan_avatar.avif"
                alt="Regard cinéma"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </span>{" "}
            <em className="italic">regard</em>
          </span>
        </h1>

        <div
          data-hero-reveal
          className="flex flex-wrap items-center justify-center"
          style={{ marginTop: "32px", gap: "12px" }}
        >
          <a
            href="#catalogue"
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/20 text-[15px] font-medium text-white transition-transform duration-200 hover:scale-[0.97]"
            style={{
              height: "50px",
              paddingLeft: "30px",
              paddingRight: "30px",
              background: "linear-gradient(180deg, #1b1e28 0%, #090a0e 100%)",
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
            }}
          >
            Lancer la projection
          </a>
          <a
            href="#studio"
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/12 text-[15px] font-medium text-white/90 backdrop-blur-md transition-colors duration-200 hover:bg-white/10"
            style={{
              height: "50px",
              paddingLeft: "30px",
              paddingRight: "30px",
              background: "rgba(10, 10, 12, 0.72)",
            }}
          >
            Espace studio
          </a>
        </div>
      </div>

      {/* Bottom 3-pillar trust strip */}
      <div
        className="v2-container relative z-10"
        style={{ paddingTop: "16px", paddingBottom: "36px" }}
      >
        <div
          className="mx-auto flex flex-wrap items-center justify-center text-[14px] font-medium"
          style={{ maxWidth: "840px", rowGap: "12px", color: "rgba(255, 255, 255, 0.92)" }}
        >
          <div
            className="flex items-center sm:border-r sm:border-white/25"
            style={{ gap: "10px", paddingLeft: "24px", paddingRight: "24px" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M5 3h14a2 2 0 0 1 2 2v16l-9-4-9 4V5a2 2 0 0 1 2-2Z" />
            </svg>
            <span>Restauration 35mm &amp; 4K</span>
          </div>
          <div
            className="flex items-center sm:border-r sm:border-white/25"
            style={{ gap: "10px", paddingLeft: "24px", paddingRight: "24px" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.66 15l-1.2 4.3 4.3-1.2A10 10 0 1 0 12 2Z" />
            </svg>
            <span>Étalonnage Dolby Vision</span>
          </div>
          <div
            className="flex items-center"
            style={{ gap: "10px", paddingLeft: "24px", paddingRight: "24px" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
            </svg>
            <span>Sélections Festivals</span>
          </div>
        </div>
      </div>
    </section>
  );
}
