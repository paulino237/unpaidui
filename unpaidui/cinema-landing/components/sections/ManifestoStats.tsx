"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO =
  "Chaque image compte. Chaque silence résonne. Nous défendons un cinéma sans compromis, pensé pour le grand écran et préservé dans une obscurité absolue.";

const STATS = [
  { value: "4K RAW", label: "Qualité Master Non Compressée" },
  { value: "24 FPS", label: "Cadence Cinéma Authentique" },
  { value: "180+", label: "Longs & Courts Curatés" },
  { value: "64", label: "Sélections & Prix Internationaux" },
];

export function ManifestoStats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-manifesto-word]",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "center 45%",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="bg-background py-64 text-foreground lg:py-160 border-b border-foreground/10"
    >
      <div className="v2-container">
        <p className="text-h2 font-medium max-w-[34ch] leading-[1.15] mb-64">
          {MANIFESTO.split(" ").map((word, idx) => (
            <span key={idx} data-manifesto-word className="inline-block mr-[0.26em]">
              {word}
            </span>
          ))}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#070707] border border-foreground/10 rounded-[20px] p-24"
            >
              <div
                style={{ fontFamily: "var(--font-serif)" }}
                className="text-[2.6rem] text-brand leading-none mb-12"
              >
                {stat.value}
              </div>
              <div className="text-body-sm text-foreground-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
