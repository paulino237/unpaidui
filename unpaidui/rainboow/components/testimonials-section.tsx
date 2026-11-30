"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  avatar?: string;
  initials?: string;
  bg?: string;
  fg?: string;
  role: string;
  headline: string;
  text?: string;
  author: string;
}

const testimonials: Testimonial[] = [
  {
    avatar: "/img/avatars/maxime.webp",
    role: "Fondateur @ Agence Nuisibles",
    headline: "J’ai enfin trouvé mon agence référence !",
    text: "L’équipe Rainboow a fourni un travail fabuleux. Leur accompagnement de A à Z, leur professionnalisme, implication et recos font que je repasserai par eux pour la création de futurs projets web ! Je recommande vivement leurs services, vous pouvez y aller les yeux fermés !",
    author: "Maxime Doholo",
  },
  {
    avatar: "/img/avatars/jeremy.webp",
    role: "CEO @ Favikon",
    headline: "On a été bluffé par le résultat !",
    author: "Jeremy Boissinot",
  },
  {
    initials: "TG",
    bg: "#ff007f",
    fg: "#0b0710",
    role: "Fondateur d’Académie RH & Avolike",
    headline: "Une équipe au top et à l’écoute",
    text: "Une équipe au top et à l’écoute qui a parfaitement cerné notre projet. Le rendu est au-dessus de nos attentes. Jérémie et Jérôme sont ultra disponibles et à l’écoute des améliorations. Nous ne pensions pas atteindre un tel niveau de réalisation. Ils vont également suivre l’évolution de notre site pour les 6 prochains mois. Foncez, c’est super.",
    author: "Thomas Goupil",
  },
  {
    avatar: "/img/avatars/eimri.webp",
    role: "Head of Marketing @ Yess",
    headline: "By far one of the smoothest and most impressive agency experiences I’ve had.",
    text: "Working with Rainboow was next-level.",
    author: "Eimri Bar",
  },
  {
    initials: "O",
    bg: "#5452e0",
    fg: "#f4f0ea",
    role: "CMO @ Decathlon / Train Me",
    headline: "Equipe agréable et réactive",
    text: "J’ai contacté Rainboow pour la refonte de nos landing pages. Équipe agréable et réactive, très disponible pendant le projet et ensuite dans le suivi. Merci à tous les deux pour votre implication et votre professionnalisme. Je recommande les yeux fermés :)",
    author: "Olivia",
  },
  {
    initials: "KJ",
    bg: "#f1ede6",
    fg: "#0b0710",
    role: "Fondateurs @ Maison Bleue",
    headline: "Le résultat final correspond exactement à ce qu’on imaginait.",
    text: "L’équipe a été super à l’écoute, réactive et force de proposition. L’agence Rainboow a créé notre site web de A à Z. On voulait un site clair, professionnel et qui reflète vraiment notre activité.",
    author: "Klarance & Jonathan",
  },
  {
    avatar: "/img/avatars/caroline.webp",
    role: "CEO @ CaroGorille",
    headline: "Travail ultra rapide, copywriting efficace et design qui convertit dès les premières 24h.",
    author: "Caroline Rousset",
  },
  {
    initials: "B",
    bg: "#ff5735",
    fg: "#0b0710",
    role: "Biked",
    headline: "Une réalisation impeccable.",
    text: "Le design fourni a surpassé nos espérances, offrant une impulsion décisive au lancement de notre projet exactement comme nous l’avions imaginé.",
    author: "L’équipe Biked",
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentIdx, setCurrentIdx] = useState(1);

  useEffect(() => {
    const sec = sectionRef.current;
    const container = containerRef.current;
    if (!sec || !container) return;

    const cards = container.querySelectorAll<HTMLElement>(".nt");
    const total = cards.length;
    const animObj = { p: 0 };

    const updateStack = (progress: number) => {
      cards.forEach((card, idx) => {
        const offset = progress - idx;
        let y = 0;
        let scale = 1;
        let opacity = 1;
        let zIndex = 100;

        if (offset < -1) {
          y = 90;
          scale = 0.94;
          opacity = 0;
          zIndex = 0;
        } else if (offset < 0) {
          const e = 1 + offset;
          y = -70 * (1 - e);
          scale = 1.04 - 0.04 * e;
          opacity = Math.min(1, e * 1.6);
          zIndex = 200;
        } else {
          y = Math.min(offset, 4) * 16;
          scale = 1 - Math.min(offset, 4) * 0.05;
          opacity = offset > 3.5 ? 0 : Math.max(0, 1 - offset * 0.28);
          zIndex = 100 - Math.floor(offset);
        }

        gsap.set(card, {
          y,
          scale,
          opacity,
          zIndex,
          filter: offset > 0.5 ? `blur(${Math.min(offset, 3) * 0.6}px)` : "blur(0px)",
        });
      });

      setCurrentIdx(Math.min(total, Math.round(progress) + 1));
    };

    updateStack(0);

    const tl = gsap.to(animObj, {
      p: total - 1,
      ease: "none",
      onUpdate: () => updateStack(animObj.p),
      scrollTrigger: {
        trigger: sec,
        start: "top top",
        end: () => `+=${window.innerHeight * 0.24 * (total - 1)}`,
        pin: true,
        scrub: 0.6,
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="avis on-dark bg-[#0B0710] text-[#f4f0ea] py-36 min-h-screen flex flex-col justify-center relative z-10"
      id="avis"
      data-bg="#000000"
    >
      <div className="wrap max-w-[1440px] mx-auto px-6 lg:px-12 text-center w-full">
        <span className="label micro rv uppercase tracking-wider text-xs font-bold text-[#8d8697] mb-4 block">
          (Avis clients)
        </span>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight max-w-2xl mx-auto mb-16 leading-tight">
          Ils parlent de leur expérience
        </h2>

        <div
          ref={containerRef}
          className="notifs relative max-w-[640px] h-[260px] mx-auto"
        >
          {testimonials.map((t, idx) => (
            <article
              key={idx}
              className="nt absolute inset-0 text-left bg-gradient-to-b from-[#3a3640] to-[#2c2931] border border-white/15 rounded-[26px] p-6 sm:p-7 grid grid-cols-[80px_1fr] sm:grid-cols-[96px_1fr] gap-6 shadow-2xl will-change-transform"
            >
              <div>
                {t.avatar ? (
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    width={96}
                    height={96}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover bg-black/20"
                  />
                ) : (
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center font-extrabold text-2xl"
                    style={{ backgroundColor: t.bg, color: t.fg }}
                  >
                    {t.initials}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="hd text-xs font-mono uppercase tracking-wider text-[#8d8697] opacity-60">
                    {t.role}
                  </div>
                  <h4 className="text-lg sm:text-xl font-semibold tracking-tight text-white mt-2 mb-2 leading-snug">
                    {t.headline}
                  </h4>
                  {t.text && (
                    <p className="text-sm text-[#f4f0ea]/70 font-medium leading-relaxed line-clamp-3">
                      {t.text}
                    </p>
                  )}
                </div>

                <div className="who text-xs font-bold text-white/50 mt-4">
                  {t.author}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="ctrl mt-12">
          <span className="count micro font-mono text-xs font-bold text-[#8d8697] tracking-widest">
            {String(currentIdx).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
