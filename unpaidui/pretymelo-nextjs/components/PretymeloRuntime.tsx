"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_PHRASES = [
  "une réussite",
  "un anniversaire",
  "un mariage",
  "un moment unique",
];

export function PretymeloRuntime() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // 0. Liquid glass navbar on scroll
    const header = document.querySelector<HTMLElement>("header.css-1b12xie");
    if (header) {
      const onScroll = () => {
        if (window.scrollY > 16) {
          header.style.background = "rgba(255, 255, 255, 0.72)";
          header.style.backdropFilter = "blur(20px) saturate(180%)";
          header.style.setProperty("-webkit-backdrop-filter", "blur(20px) saturate(180%)");
          header.style.borderBottomColor = "rgba(17, 17, 22, 0.08)";
          header.style.boxShadow = "0 8px 32px rgba(17, 17, 22, 0.05)";
        } else {
          header.style.background = "rgba(255, 255, 255, 0.35)";
          header.style.backdropFilter = "blur(12px) saturate(150%)";
          header.style.setProperty("-webkit-backdrop-filter", "blur(12px) saturate(150%)");
          header.style.borderBottomColor = "transparent";
          header.style.boxShadow = "none";
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    // 1. Rotating hero highlight phrase
    const rotatingSpan = document.querySelector<HTMLElement>("h1 span.css-1tx56hj");
    if (rotatingSpan) {
      let phraseIdx = 0;
      const timer = window.setInterval(() => {
        phraseIdx = (phraseIdx + 1) % HERO_PHRASES.length;
        gsap.to(rotatingSpan, {
          y: -6,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            rotatingSpan.textContent = HERO_PHRASES[phraseIdx];
            gsap.fromTo(
              rotatingSpan,
              { y: 6 },
              { y: 0, duration: 0.32, ease: "power2.out" }
            );
          },
        });
      }, 2800);
      cleanups.push(() => window.clearInterval(timer));
    }

    // 2. Interactive Chakra FAQ Accordion
    const triggers = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".chakra-accordion__itemTrigger")
    );
    const onFaqClick = (btn: HTMLButtonElement) => () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const controlsId = btn.getAttribute("aria-controls");
      const content = controlsId ? document.getElementById(controlsId) : null;
      const indicator = btn.querySelector<HTMLElement>(".chakra-accordion__itemIndicator");

      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      btn.setAttribute("data-state", expanded ? "closed" : "open");

      if (content) {
        content.hidden = expanded;
        content.setAttribute("data-state", expanded ? "closed" : "open");
      }
      if (indicator) {
        indicator.style.transform = expanded ? "rotate(0deg)" : "rotate(180deg)";
        indicator.style.transition = "transform 0.25s ease";
      }
    };

    triggers.forEach((btn) => {
      const handler = onFaqClick(btn);
      btn.addEventListener("click", handler);
      cleanups.push(() => btn.removeEventListener("click", handler));
    });

    // 3. Smooth GSAP ScrollTrigger Y-motion on sections without hiding opacity
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("main section").forEach((sec, idx) => {
        if (idx === 0) return;
        gsap.fromTo(
          sec,
          { y: 22 },
          {
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
