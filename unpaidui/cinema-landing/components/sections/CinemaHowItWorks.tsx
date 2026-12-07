"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "Étape 1",
    title: "Déposez votre bobine ou master",
    description:
      "Importez vos rushes ProRes, DCP ou négatifs 35mm en moins d’une minute. Notre laboratoire prépare votre espace sécurisé instantanément.",
    image: "/media/2.webp",
    uiTitle: "Nouveau Projet — NOCTURNE Lab",
    uiRows: ["Bobine_01_35mm_Scan.dpx", "Etalonnage_LUT_Rec2020.cube", "Piste_Dolby_Atmos.wav"],
    align: "text-left",
  },
  {
    num: "Étape 2",
    title: "Validez l’étalonnage & les plans",
    description:
      "Comparez chaque séquence restaurée image par image, annotez les raccords lumière et validez le master définitif en un clic.",
    image: "/media/5.webp",
    uiTitle: "Révision Plans — 4K HDR",
    uiRows: ["SEQ_04 — Nuit Américaine (Validé)", "SEQ_07 — Plan Séquence (En cours)", "SEQ_12 — Générique Final (Prêt)"],
    align: "text-right",
  },
  {
    num: "Étape 3",
    title: "Suivez vos projections en direct",
    description:
      "Gardez le contrôle sur vos envois festivals, clés KDM et séances privées depuis un tableau de bord unifié en temps réel.",
    image: "/media/8.webp",
    uiTitle: "Tableau de Bord — Salles & Festivals",
    uiRows: ["Salle Lumière · Paris — 24 FPS", "Sélection Officielle · Cannes — KDM OK", "Master Archive · 4K Dolby Vision"],
    align: "text-left",
  },
];

export function CinemaHowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hiw-header]",
        { y: 24, opacity: 0 },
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
        "[data-hiw-spine]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hiw-timeline]",
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-hiw-row]").forEach((row) => {
        const leftEl = row.querySelector("[data-hiw-left]");
        const rightEl = row.querySelector("[data-hiw-right]");
        const dotEl = row.querySelector("[data-hiw-dot]");

        if (dotEl) {
          gsap.fromTo(
            dotEl,
            { scale: 0.3, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              ease: "back.out(1.8)",
              scrollTrigger: { trigger: row, start: "top 78%", once: true },
            }
          );
        }

        if (leftEl) {
          gsap.fromTo(
            leftEl,
            { x: -36, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 78%", once: true },
            }
          );
        }

        if (rightEl) {
          gsap.fromTo(
            rightEl,
            { x: 36, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 78%", once: true },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-theme="dark"
      className="relative overflow-hidden text-white"
      style={{
        backgroundColor: "#000000",
        paddingTop: "96px",
        paddingBottom: "112px",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <div className="v2-container relative z-10">
        {/* Centered Header */}
        <div
          className="mx-auto flex flex-col items-center text-center"
          style={{ maxWidth: "660px", marginBottom: "80px" }}
        >
          <h2
            data-hiw-header
            className="font-medium text-white"
            style={{
              fontSize: "clamp(2.25rem, 4.4vw, 3.5rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Démarrez en trois
            <br />
            étapes simples
          </h2>
          <p
            data-hiw-header
            style={{
              marginTop: "16px",
              maxWidth: "46ch",
              fontSize: "16px",
              lineHeight: 1.55,
              color: "rgba(255, 255, 255, 0.65)",
            }}
          >
            Aucune configuration complexe. NOCTURNE simplifie la restauration, l’étalonnage et la diffusion de vos films.
          </p>
        </div>

        {/* Vertical Timeline Zigzag */}
        <div
          data-hiw-timeline
          className="relative mx-auto flex flex-col"
          style={{ maxWidth: "1060px", gap: "72px" }}
        >
          {/* Central Vertical Spine Line (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full lg:block"
            style={{
              width: "2px",
              transform: "translateX(-50%)",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
            }}
          >
            <div
              data-hiw-spine
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "top center",
                background: "linear-gradient(180deg, #ffb906 0%, rgba(255,185,6,0.4) 100%)",
              }}
            />
          </div>

          {STEPS.map((step) => {
            const isTextLeft = step.align === "text-left";

            const textBlock = (
              <div className="flex flex-col justify-center" style={{ maxWidth: "400px" }}>
                <span
                  className="font-mono text-[12px] uppercase tracking-[0.14em]"
                  style={{ color: "#ffb906", marginBottom: "14px" }}
                >
                  {step.num}
                </span>
                <h3
                  className="font-medium text-white"
                  style={{
                    fontSize: "clamp(1.5rem, 2.3vw, 2rem)",
                    lineHeight: 1.18,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    marginTop: "14px",
                    fontSize: "15px",
                    lineHeight: 1.6,
                    color: "rgba(255, 255, 255, 0.65)",
                  }}
                >
                  {step.description}
                </p>
              </div>
            );

            const visualCard = (
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: "16px",
                  padding: "24px 0 0 24px",
                  background: "linear-gradient(135deg, rgba(255,185,6,0.16) 0%, rgba(255,185,6,0.04) 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow: "0 24px 56px rgba(0, 0, 0, 0.75)",
                }}
              >
                <div
                  className="overflow-hidden"
                  style={{
                    borderTopLeftRadius: "12px",
                    backgroundColor: "#0a0a0d",
                    borderTop: "1px solid rgba(255, 255, 255, 0.14)",
                    borderLeft: "1px solid rgba(255, 255, 255, 0.14)",
                  }}
                >
                  {/* Mini dark studio window */}
                  <div
                    className="flex items-center justify-between px-16 py-12"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <span className="font-mono text-[11px] text-white/80">
                      {step.uiTitle}
                    </span>
                    <span className="font-mono text-[11px] text-[#ffb906]">
                      4K HDR
                    </span>
                  </div>

                  <div className="grid grid-cols-12">
                    <div className="col-span-5 relative overflow-hidden" style={{ minHeight: "180px" }}>
                      <img
                        src={step.image}
                        alt={step.title}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div className="col-span-7 flex flex-col justify-center p-16" style={{ gap: "10px" }}>
                      {step.uiRows.map((rowLabel) => (
                        <div
                          key={rowLabel}
                          className="rounded-md px-12 py-8 font-mono text-[11px] text-white/80"
                          style={{
                            backgroundColor: "rgba(255, 255, 255, 0.04)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          {rowLabel}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );

            return (
              <div
                key={step.num}
                data-hiw-row
                className="relative grid grid-cols-1 items-center lg:grid-cols-[1fr_72px_1fr]"
                style={{ gap: "28px 0" }}
              >
                {/* Left Column */}
                <div
                  data-hiw-left
                  className={isTextLeft ? "lg:pr-32" : "order-2 lg:order-1 lg:pr-32"}
                >
                  {isTextLeft ? textBlock : visualCard}
                </div>

                {/* Center Node Dot */}
                <div className="hidden items-center justify-center lg:order-2 lg:flex">
                  <div
                    data-hiw-dot
                    className="relative z-10 rounded-full"
                    style={{
                      width: "18px",
                      height: "18px",
                      backgroundColor: "#ffb906",
                      boxShadow: "0 0 0 6px #000000, 0 0 20px rgba(255, 185, 6, 0.55)",
                    }}
                  />
                </div>

                {/* Right Column */}
                <div
                  data-hiw-right
                  className={isTextLeft ? "lg:pl-32" : "order-1 lg:order-3 lg:pl-32"}
                >
                  {isTextLeft ? visualCard : textBlock}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
