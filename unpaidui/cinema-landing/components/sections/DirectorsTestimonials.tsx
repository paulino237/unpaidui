"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const QUOTES = [
  {
    text: "La justesse colorimétrique et le respect du grain 35mm sur Nocturne sont sans équivalent. Pour la première fois, un film indépendant respire en streaming comme en salle.",
    name: "Clara Vance",
    role: "Réalisatrice · Sélection Officielle Cannes",
    avatar: "/media/kyle_avatar.avif",
  },
  {
    text: "L'étalonnage Dolby Vision et l'auditorium Atmos de Nocturne Studio ont transformé notre dernier long-métrage. Une équipe qui comprend véritablement la lumière.",
    name: "Kenji Sato",
    role: "Directeur de la Photographie · Tokyo",
    avatar: "/media/matt_thompson_avatar.avif",
  },
  {
    text: "Chaque œuvre du catalogue est choisie avec une exigence rare. On retrouve le frisson des festivals internationaux depuis son propre écran.",
    name: "Marc Delacroix",
    role: "Critique & Programmateur · Paris",
    avatar: "/media/edoardo_avatar.avif",
  },
];

export function DirectorsTestimonials() {
  const [idx, setIdx] = useState(0);
  const quoteRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!quoteRef.current) return;
    gsap.fromTo(
      quoteRef.current,
      { y: 14, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" }
    );
  }, [idx]);

  const current = QUOTES[idx];

  return (
    <section
      data-theme="dark"
      className="bg-background py-64 text-foreground lg:py-160 border-b border-foreground/10"
    >
      <div className="v2-container grid grid-cols-12 gap-x-24 gap-y-48">
        <div className="col-span-12 flex flex-col justify-between gap-48 lg:col-span-3">
          <h2 className="text-h2 font-medium text-balance">
            Celles et ceux qui font le cinéma.
          </h2>
          <div className="flex gap-8">
            <button
              type="button"
              onClick={() => setIdx((idx - 1 + QUOTES.length) % QUOTES.length)}
              aria-label="Previous testimonial"
              className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground hover:bg-surface/80"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => setIdx((idx + 1) % QUOTES.length)}
              aria-label="Next testimonial"
              className="inline-flex size-40 cursor-pointer items-center justify-center bg-surface text-foreground hover:bg-surface/80"
            >
              &rarr;
            </button>
          </div>
        </div>

        <figure
          ref={quoteRef}
          className="col-span-12 flex flex-col gap-32 lg:col-span-8 lg:col-start-5"
          aria-live="polite"
        >
          <blockquote className="text-h3 w-full !font-normal text-wrap">
            <span aria-hidden="true" className="hidden w-[4em] lg:inline-block" />
            « {current.text} »
          </blockquote>
          <div className="flex items-center gap-16">
            <div className="relative size-56 shrink-0 overflow-hidden">
              <img
                src={current.avatar}
                alt={current.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <p className="text-body font-medium">{current.name}</p>
              <p className="text-body-sm text-foreground-muted">{current.role}</p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
