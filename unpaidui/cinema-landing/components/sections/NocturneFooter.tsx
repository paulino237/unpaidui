"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function NocturneFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-footer-wordmark]",
        { y: 40, opacity: 0.25 },
        {
          y: 0,
          opacity: 0.92,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-footer-wordmark]",
            start: "top 95%",
            once: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      data-theme="dark"
      className="relative w-full select-none overflow-hidden text-white"
      style={{
        backgroundColor: "#000000",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        paddingTop: "96px",
        paddingBottom: "32px",
      }}
    >
      {/* 1. Top Tier: Studio Tagline, Socials & Navigation Columns */}
      <div
        className="v2-container relative z-10"
        style={{ marginBottom: "72px" }}
      >
        <div
          className="grid grid-cols-1 items-start lg:grid-cols-12"
          style={{ gap: "48px 32px" }}
        >
          {/* Left Brand Bio & Socials (5 cols) */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <p
              style={{
                maxWidth: "36ch",
                fontSize: "17px",
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.88)",
                marginBottom: "28px",
              }}
            >
              NOCTURNE est un laboratoire de restauration 35mm et une salle noire numérique dédiés au cinéma d’auteur en 4K HDR.
            </p>

            {/* Circular Social Buttons */}
            <div className="flex items-center" style={{ gap: "12px" }}>
              <Link
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10"
                style={{ width: "40px", height: "40px" }}
              >
                <svg className="fill-current" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>

              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10"
                style={{ width: "40px", height: "40px" }}
              >
                <svg className="fill-none stroke-current" width="16" height="16" strokeWidth="2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </Link>

              <Link
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10"
                style={{ width: "40px", height: "40px" }}
              >
                <svg className="fill-current" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-200 hover:border-white/30 hover:bg-white/10"
                style={{ width: "40px", height: "40px" }}
              >
                <svg className="fill-current" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66c0-.92-.74-1.66-1.66-1.66z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Navigation Columns (7 cols) */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:col-span-7"
            style={{ gap: "32px" }}
          >
            <div className="flex flex-col" style={{ gap: "14px" }}>
              <h3 className="text-[14px] font-semibold tracking-tight text-white">
                Catalogue
              </h3>
              <Link
                href="#gallery-editorial"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Photogrammes
              </Link>
              <Link
                href="#orbital-museum"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Archive 35mm
              </Link>
              <Link
                href="#catalogue"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Masters Dolby Vision
              </Link>
            </div>

            <div className="flex flex-col" style={{ gap: "14px" }}>
              <h3 className="text-[14px] font-semibold tracking-tight text-white">
                Éditorial
              </h3>
              <Link
                href="#playground"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Salle de Montage
              </Link>
              <Link
                href="#studio"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Notes de Laboratoire
              </Link>
              <Link
                href="#faq"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Questions Fréquentes
              </Link>
            </div>

            <div className="flex flex-col" style={{ gap: "14px" }}>
              <h3 className="text-[14px] font-semibold tracking-tight text-white">
                Studio
              </h3>
              <Link
                href="#studio"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                À propos
              </Link>
              <Link
                href="#pricing"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Pass Projection
              </Link>
              <Link
                href="#pricing"
                className="text-[14px] text-[#8e909a] transition-colors duration-150 hover:text-white"
              >
                Réserver une salle
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle Tier: Monumental Outline Wordmark (NOCTURNE) */}
      <div
        className="pointer-events-none relative flex w-full select-none justify-center overflow-hidden"
        style={{ marginBottom: "-24px" }}
      >
        <h2
          data-footer-wordmark
          className="whitespace-nowrap text-center font-bold uppercase will-change-transform"
          style={{
            fontSize: "15.5vw",
            letterSpacing: "0.04em",
            lineHeight: 0.82,
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.24)",
          }}
        >
          NOCTURNE
        </h2>
      </div>

      {/* 3. Bottom Tier: Copyright & Legal Bar */}
      <div
        className="relative z-10 w-full"
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          paddingTop: "24px",
          paddingBottom: "8px",
        }}
      >
        <div
          className="v2-container flex flex-col items-center justify-between text-[12px] text-[#8e909a] sm:flex-row"
          style={{ gap: "16px" }}
        >
          <div>
            &copy; {new Date().getFullYear()} NOCTURNE — Laboratoire &amp; Salle Noire Paris
          </div>

          <div className="flex items-center" style={{ gap: "24px" }}>
            <Link
              href="#faq"
              className="transition-colors duration-150 hover:text-white"
            >
              Sécurité
            </Link>
            <Link
              href="#pricing"
              className="transition-colors duration-150 hover:text-white"
            >
              Conditions de projection
            </Link>
            <Link
              href="#studio"
              className="transition-colors duration-150 hover:text-white"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
