"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PageAnimations() {
  useEffect(() => {
    // Global .rv reveal — identical to original core.js qs() call
    const rvEls = gsap.utils.toArray<HTMLElement>(".rv");
    rvEls.forEach((el) => {
      gsap.set(el, { y: 22, opacity: 0 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
          });
        },
        once: true,
      });
    });

    // Section entrance: clip-path from rounded inset → full bleed
    const dataBgSections = gsap.utils.toArray<HTMLElement>("main > section[data-bg]");
    dataBgSections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { clipPath: "inset(9% 4% 0% 4% round 64px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top bottom",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // Parallax upward on the first direct wrap/intro child
      const inner = sec.querySelector<HTMLElement>(":scope > .wrap, :scope > .intro");
      if (inner) {
        gsap.fromTo(
          inner,
          { y: 100 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "top 15%",
              scrub: true,
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        // only kill triggers we created here (those without a custom id)
        if (!t.vars.id) return;
      });
    };
  }, []);

  return null;
}
