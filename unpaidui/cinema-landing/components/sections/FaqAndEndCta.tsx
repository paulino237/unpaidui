"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const FAQ_ITEMS = [
  {
    q: "Quelle est la qualité réelle des projections sur Nocturne ?",
    a: "Chaque film est encodé directement depuis le master studio (ProRes / DCP) en 4K HDR Dolby Vision jusqu'à 80 Mbps, avec piste sonore Dolby Atmos non dégradée.",
  },
  {
    q: "Puis-je soumettre mon propre court ou long-métrage ?",
    a: "Oui. Avec le Pass Studio ou via notre portail de sélection, notre comité de programmation visionne chaque œuvre soumise sous 14 jours.",
  },
  {
    q: "Sur quels appareils puis-je regarder les films ?",
    a: "Nocturne est disponible sur navigateur web calibré, Apple TV 4K, Google TV, iOS, Android et vidéoprojecteurs compatibles AirPlay / Chromecast.",
  },
  {
    q: "Puis-je annuler mon abonnement à tout moment ?",
    a: "Oui, sans engagement. Votre accès reste actif jusqu'à la fin de la période en cours en un seul clic depuis votre espace.",
  },
];

const RING_STILLS = [
  "/media/1.webp",
  "/media/2.webp",
  "/media/3.webp",
  "/media/4.webp",
  "/media/5.webp",
  "/media/6.webp",
  "/media/7.webp",
  "/media/8.webp",
  "/media/9.webp",
];

export function FaqAndEndCta() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const leftRingRef = useRef<HTMLDivElement>(null);
  const rightRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRingRef.current) {
        gsap.to(leftRingRef.current, {
          rotation: 360,
          duration: 90,
          repeat: -1,
          ease: "none",
        });
      }
      if (rightRingRef.current) {
        gsap.to(rightRingRef.current, {
          rotation: -360,
          duration: 90,
          repeat: -1,
          ease: "none",
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Exact Annnimate FAQ Section (.v3-faq .faq .macc_wrap) */}
      <section
        id="faq"
        data-theme="dark"
        className="v3-faq faq relative bg-background text-foreground border-b border-foreground/10"
      >
        <div className="v2-container py-64 lg:py-128">
          <div className="grid grid-cols-12 gap-x-24 gap-y-64">
            <div className="col-span-12 lg:col-span-4 lg:col-start-1 lg:sticky lg:top-[120px] lg:self-start">
              <h2 className="text-h2 max-w-[14ch]">Questions, answered.</h2>
              <div className="mt-24">
                <p className="text-body max-w-[34ch] text-foreground-muted">
                  Projection, soumissions de films et spécifications techniques.
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <div className="macc_wrap">
                <div className="macc_stage">
                  <div className="macc_list">
                    {FAQ_ITEMS.map((item, idx) => {
                      const isOpen = openIdx === idx;
                      return (
                        <div key={item.q} className="macc_row">
                          <div className="macc_item">
                            <div className="macc_trigger_wrap">
                              <button
                                type="button"
                                className="macc_trigger"
                                aria-expanded={isOpen}
                                onClick={() => setOpenIdx(isOpen ? null : idx)}
                              >
                                <span className="macc_index">0{idx + 1}</span>
                                <span className="macc_question">{item.q}</span>
                                <svg
                                  className="macc_icon"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  aria-hidden="true"
                                  style={{
                                    transform: isOpen ? "rotate(135deg)" : "rotate(0deg)",
                                    transition: "transform 0.35s ease",
                                  }}
                                >
                                  <path
                                    d="M8 1V15"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M1 8H15"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </button>
                              <div className="macc_trigger_crisp" aria-hidden="true" />
                            </div>
                            {isOpen && (
                              <div className="px-22 pb-20 pt-8 bg-surface/60">
                                <p className="macc_answer m-0">{item.a}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exact Annnimate End CTA (.v3-end-cta .end-cta) with large edge rings */}
      <section
        data-theme="dark"
        className="v3-end-cta end-cta relative flex items-center overflow-hidden bg-background text-foreground"
        style={{ backgroundColor: "#000000", minHeight: "78vh", clipPath: "inset(-40vh 0 -100vh 0)" }}
      >
        <div
          ref={leftRingRef}
          aria-hidden="true"
          className="pointer-events-none absolute hidden sm:block"
          style={{
            width: "920px",
            height: "920px",
            left: "-460px",
            top: "50%",
            marginTop: "-460px",
            opacity: 0.68,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "172px",
                height: "110px",
                marginLeft: "-86px",
                marginTop: "-55px",
                transform: `rotate(${i * 30}deg) translateY(-385px)`,
                overflow: "hidden",
                borderRadius: "6px",
                border: "1px solid rgba(255,255,255,0.16)",
                boxShadow: "0 18px 36px rgba(0,0,0,0.7)",
              }}
            >
              <img
                src={RING_STILLS[i % RING_STILLS.length]}
                alt=""
                className="w-full h-full object-cover"
                style={{ display: "block", width: "100%", height: "100%" }}
              />
            </div>
          ))}
        </div>

        <div
          ref={rightRingRef}
          aria-hidden="true"
          className="pointer-events-none absolute hidden sm:block"
          style={{
            width: "920px",
            height: "920px",
            right: "-460px",
            top: "50%",
            marginTop: "-460px",
            opacity: 0.68,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "172px",
                height: "110px",
                marginLeft: "-86px",
                marginTop: "-55px",
                transform: `rotate(${i * 30}deg) translateY(-385px)`,
                overflow: "hidden",
                borderRadius: "6px",
                border: "1px solid rgba(255,255,255,0.16)",
                boxShadow: "0 18px 36px rgba(0,0,0,0.7)",
              }}
            >
              <img
                src={RING_STILLS[(i + 4) % RING_STILLS.length]}
                alt=""
                className="w-full h-full object-cover"
                style={{ display: "block", width: "100%", height: "100%" }}
              />
            </div>
          ))}
        </div>

        <div className="v2-container relative z-10 text-center">
          <h2 className="text-h1 mx-auto max-w-[16ch] font-medium text-balance">
            La prochaine séance commence maintenant.
          </h2>
          <div className="mt-32 flex justify-center">
            <a
              href="#pricing"
              className="text-body font-medium inline-flex items-center justify-center bg-brand px-24 py-14 text-[#000000]"
            >
              Démarrer mon essai
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
