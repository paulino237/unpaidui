"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const REELS = [
  { id: "01", img: "/media/2.webp" },
  { id: "02", img: "/media/4.webp" },
  { id: "03", img: "/media/6.webp" },
  { id: "04", img: "/media/7.webp" },
  { id: "05", img: "/media/8.webp" },
];

export function EditingPlayground() {
  const [active, setActive] = useState(2);
  const [duration, setDuration] = useState(0.6);
  const [curve, setCurve] = useState(5);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dragX = useRef(0);
  const dragging = useRef(false);

  useEffect(() => {
    const total = REELS.length;
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      let offset = i - active;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      gsap.to(card, {
        x: offset * 170,
        y: Math.pow(Math.abs(offset), 1.6) * (curve * 4) - 18,
        rotation: offset * (curve * 2.1),
        scale: Math.max(0.74, 1 - Math.abs(offset) * 0.11),
        zIndex: 10 - Math.abs(offset),
        opacity: Math.abs(offset) > 2 ? 0.25 : 1,
        duration,
        ease: "power3.out",
      });
    });
  }, [active, duration, curve]);

  const step = (dir: number) => setActive((prev) => (prev + dir + REELS.length) % REELS.length);

  return (
    <section
      id="playground"
      data-theme="dark"
      className="bg-background pt-64 pb-64 text-foreground lg:pt-160 lg:pb-96 border-b border-foreground/10"
    >
      <div className="v2-container">
        <div className="grid grid-cols-12 gap-x-24 gap-y-32 lg:gap-y-24">
          {/* Left Circular Slider Stage (exact Annnimate Playground layout) */}
          <div className="relative col-span-12 aspect-square bg-[#070707] border border-foreground/10 sm:aspect-[16/10] lg:col-span-8 lg:row-span-3 lg:aspect-auto min-h-[420px]">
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
              className="relative flex w-full items-center justify-center overflow-hidden h-full select-none cursor-grab active:cursor-grabbing"
            >
              {REELS.map((reel, i) => (
                <div
                  key={reel.id}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  onClick={() => setActive(i)}
                  className="absolute w-[210px] sm:w-[240px] aspect-[3/4] rounded-[14px] overflow-hidden shadow-2xl will-change-transform border border-white/10"
                >
                  <img
                    src={reel.img}
                    alt=""
                    draggable={false}
                    className="h-full w-full object-cover pointer-events-none"
                  />
                </div>
              ))}
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous slide"
                  className="inline-flex size-36 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-white/60 transition-colors"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next slide"
                  className="inline-flex size-36 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-white/60 transition-colors"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-12 bg-background lg:col-span-4 lg:p-32">
            <h2 className="text-h3 font-medium">Testez le rythme avant projection.</h2>
            <p className="text-body text-foreground-muted">
              Faites glisser les bobines puis ajustez la vitesse et la courbure en direct.
            </p>
          </div>

          <div className="col-span-12 bg-background lg:col-span-4 lg:p-32">
            <div className="flex flex-col gap-12">
              <p className="text-h5 font-medium text-foreground">Paramètres</p>
              <ul className="m-0 flex list-none flex-col gap-8 p-0">
                <li className="border border-foreground/[0.08] bg-foreground/[0.04] p-12">
                  <div className="flex items-center justify-between text-body-sm mb-8">
                    <span className="text-foreground/80">Vitesse</span>
                    <span className="tabular-nums text-brand">{duration.toFixed(1)}s</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="1.4"
                    step="0.1"
                    value={duration}
                    onChange={(e) => setDuration(parseFloat(e.target.value))}
                    className="w-full accent-[#ffb906]"
                  />
                </li>
                <li className="border border-foreground/[0.08] bg-foreground/[0.04] p-12">
                  <div className="flex items-center justify-between text-body-sm mb-8">
                    <span className="text-foreground/80">Courbure</span>
                    <span className="tabular-nums text-brand">{curve.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={curve}
                    onChange={(e) => setCurve(parseFloat(e.target.value))}
                    className="w-full accent-[#ffb906]"
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
