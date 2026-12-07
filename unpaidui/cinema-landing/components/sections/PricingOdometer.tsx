"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function Odometer({ value }: { value: number }) {
  const str = String(value).padStart(2, "0");
  const colsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    str.split("").forEach((ch, i) => {
      const col = colsRef.current[i];
      if (!col) return;
      gsap.to(col, {
        y: `${-parseInt(ch, 10) * 10}%`,
        duration: 0.55,
        ease: "power3.out",
      });
    });
  }, [str]);

  return (
    <span className="inline-flex text-[3.4rem] font-bold leading-none h-[1em] overflow-hidden tabular-nums">
      {str.split("").map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            colsRef.current[i] = el;
          }}
          className="inline-flex flex-col"
        >
          {DIGITS.map((d) => (
            <span key={d} className="h-[1em] flex items-center justify-center">
              {d}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function PricingOdometer() {
  const [yearly, setYearly] = useState(true);

  const plans = [
    {
      name: "Pass Cinéphile",
      desc: "Accès illimité à toute la cinémathèque 4K HDR, restaurations 35mm et avant-premières.",
      price: yearly ? 14 : 19,
      features: [
        "Streaming 4K HDR & Dolby Vision",
        "Audio spatialisé Dolby Atmos",
        "Avant-premières & carnets de tournage",
        "Visionnage hors-ligne sur 3 écrans",
      ],
      highlighted: true,
    },
    {
      name: "Pass Studio & Réalisateur",
      desc: "Pour les cinéastes, producteurs et écoles de cinéma souhaitant diffuser ou étalonner.",
      price: yearly ? 49 : 69,
      features: [
        "Tout le Pass Cinéphile (5 accès)",
        "Soumission prioritaire aux sélections",
        "Accès laboratoire étalonnage & DCP",
        "Projections privées sécurisées par lien",
      ],
      highlighted: false,
    },
  ];

  return (
    <section
      id="pricing"
      data-theme="dark"
      className="scroll-mt-96 bg-background text-foreground py-64 lg:py-160 border-b border-foreground/10"
    >
      <div className="v2-container flex flex-col gap-48 lg:gap-64">
        <div className="flex flex-wrap items-end justify-between gap-24">
          <h2 className="text-h2 max-w-[20ch] font-medium text-balance">
            Prenez place en salle noire.
          </h2>
          <div className="inline-flex bg-background-muted border border-foreground/10 p-4 gap-4">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`px-16 py-8 text-body-sm font-medium cursor-pointer transition-colors ${
                !yearly ? "bg-brand text-[#000000]" : "text-foreground-muted"
              }`}
            >
              Mensuel
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`px-16 py-8 text-body-sm font-medium cursor-pointer transition-colors ${
                yearly ? "bg-brand text-[#000000]" : "text-foreground-muted"
              }`}
            >
              Annuel (-26%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-[#070707] p-32 border flex flex-col justify-between ${
                plan.highlighted ? "border-brand/60" : "border-foreground/10"
              }`}
            >
              <div>
                <h3 className="text-h4 font-medium mb-12">{plan.name}</h3>
                <p className="text-body-sm text-foreground-muted mb-28">{plan.desc}</p>

                <div className="flex items-baseline gap-6 mb-28">
                  <span className="text-h4 font-semibold">&euro;</span>
                  <Odometer value={plan.price} />
                  <span className="text-body-sm text-foreground-muted">/ mois</span>
                </div>

                <ul className="list-none p-0 m-0 mb-32 flex flex-col gap-12">
                  {plan.features.map((f) => (
                    <li key={f} className="text-body-sm text-foreground-reading">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`w-full py-14 text-body-sm font-semibold cursor-pointer ${
                  plan.highlighted
                    ? "bg-brand text-[#000000]"
                    : "bg-surface text-foreground"
                }`}
              >
                Activer ce pass
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
