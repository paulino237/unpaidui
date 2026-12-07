"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const FILMS = [
  { title: "L'Ombre du Phare", director: "Clara Vance · 2026", img: "/media/1.webp" },
  { title: "Minuit à Kyoto", director: "Kenji Sato · 2025", img: "/media/2.webp" },
  { title: "Les Derniers Feux", director: "Marc Delacroix · 2026", img: "/media/3.webp" },
  { title: "Solstice d'Acier", director: "Elena Rostova · 2025", img: "/media/4.webp" },
  { title: "Nuit Blanche sur Seine", director: "Luc Moreau · 2026", img: "/media/5.webp" },
  { title: "Horizon Cendré", director: "Sofia Lindqvist · 2025", img: "/media/6.webp" },
];

export function FilmDeck3D() {
  const [active, setActive] = useState(0);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dragX = useRef(0);
  const dragging = useRef(false);
  const wheelLock = useRef(false);

  useEffect(() => {
    const total = FILMS.length;
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      let offset = i - active;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      const absOff = Math.abs(offset);
      gsap.to(card, {
        xPercent: -50 + offset * 28,
        yPercent: -50 + offset * 4,
        scale: Math.max(0.68, 1 - absOff * 0.08),
        zIndex: 30 - absOff,
        opacity: absOff > 4 ? 0 : Math.max(0.2, 1 - absOff * 0.16),
        duration: 0.55,
        ease: "power3.out",
      });
    });
  }, [active]);

  const step = (dir: number) => setActive((prev) => (prev + dir + FILMS.length) % FILMS.length);

  return (
    <section
      id="catalogue"
      data-theme="dark"
      className="overflow-hidden bg-background py-64 text-foreground lg:py-160 border-b border-foreground/10"
      style={{
        "--ss-w": "min(64vw, 880px)",
        "--ss-h": "calc(min(64vw, 880px) * 0.62)",
      }}
    >
      <div className="v2-container flex flex-col gap-16">
        <h2 className="text-h2 font-medium text-balance">À l’affiche cette saison</h2>
        <p className="text-body-lg max-w-[40rem] text-foreground-muted">
          Faites glisser ou scrollez pour explorer les œuvres en sélection officielle.
        </p>
      </div>

      <div className="v2-container">
        <div
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("button")) return;
            dragging.current = true;
            dragX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (!dragging.current) return;
            dragging.current = false;
            const dx = e.clientX - dragX.current;
            if (Math.abs(dx) > 35) step(dx < 0 ? 1 : -1);
          }}
          onWheel={(e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
              e.preventDefault();
              if (wheelLock.current) return;
              wheelLock.current = true;
              step(e.deltaX > 0 ? 1 : -1);
              setTimeout(() => {
                wheelLock.current = false;
              }, 220);
            }
          }}
          className="relative w-full cursor-grab touch-pan-y select-none active:cursor-grabbing h-[calc(var(--ss-h)+140px)] mt-32 lg:mt-64"
        >
          {FILMS.map((film, i) => (
            <div
              key={film.title}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              onClick={() => setActive(i)}
              className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) overflow-hidden bg-surface border border-foreground/15 will-change-transform"
            >
              <img
                src={film.img}
                alt={film.title}
                draggable={false}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-24 flex items-end justify-between">
                <span className="text-h4 font-medium text-white">{film.title}</span>
                <span className="text-body-sm text-foreground-muted">{film.director}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 flex justify-center gap-8">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous"
            className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground hover:bg-surface/80"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next"
            className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground hover:bg-surface/80"
          >
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
