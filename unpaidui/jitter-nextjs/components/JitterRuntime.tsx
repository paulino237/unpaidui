"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import lottie, { type AnimationItem } from "lottie-web";

gsap.registerPlugin(ScrollTrigger);

const JITTER_SECTION_VIDEOS = [
  "https://assets.jitter.video/carousel-template-1-resized.mp4",
  "https://assets.jitter.video/carousel-template-2-resized.mp4",
  "https://assets.jitter.video/carousel-template-3-resized.mp4",
  "https://assets.jitter.video/carousel-template-4-resized.mp4",
  "https://assets.jitter.video/carousel-template-5-resized.mp4",
  "https://assets.jitter.video/carousel-template-6-resized.mp4",
  "https://assets.jitter.video/creative-range-animation-suite-hd.mp4",
  "https://assets.jitter.video/creative-range-custom-creative-tools-hd.mp4",
  "https://assets.jitter.video/creative-range-image-to-video-hd.mp4",
  "https://assets.jitter.video/made-to-scale-batch-export-hd.mp4",
  "https://assets.jitter.video/productivity-1-hd-20.mp4",
  "https://assets.jitter.video/collaboration-1-hd-20.mp4",
  "https://assets.jitter.video/collaboration-3-hd-20.mp4",
  "https://assets.jitter.video/templates-1-sd-10.mp4",
  "https://assets.jitter.video/templates-4-sd-10.mp4",
  "https://assets.jitter.video/templates-7-sd-10.mp4",
];

function createAutoplayVideo(src: string): HTMLVideoElement {
  const vid = document.createElement("video");
  vid.src = src;
  vid.autoplay = true;
  vid.loop = true;
  vid.muted = true;
  vid.playsInline = true;
  vid.setAttribute("aria-hidden", "true");
  vid.style.width = "100%";
  vid.style.height = "100%";
  vid.style.objectFit = "cover";
  vid.style.display = "block";
  return vid;
}

export function JitterRuntime() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    let lottieAnim: AnimationItem | null = null;
    let disposed = false;

    // 1. Activate Jitter's native CSS entrance & scroll background classes for Header and Hero
    const headerEl = document.querySelector<HTMLElement>("header._header_1ctqk_2");
    if (headerEl) {
      headerEl.classList.add("_animateIn_1ctqk_34");
      const onScroll = () => {
        if (window.scrollY > 10) {
          headerEl.classList.add("_showBackground_1ctqk_96");
        } else {
          headerEl.classList.remove("_showBackground_1ctqk_96");
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }
    const heroEl = document.querySelector<HTMLElement>("._hero_15cvm_1");
    if (heroEl) {
      heroEl.classList.add("_animationStarted_15cvm_48");
    }

    // 2. Mount Jitter's authentic 60fps Hero Lottie animation in the Hero canvas container
    const heroCanvas = document.querySelector<HTMLCanvasElement>("._hero_15cvm_1 canvas");
    if (heroCanvas && heroCanvas.parentElement) {
      const lottieHost = heroCanvas.parentElement;
      lottieHost.innerHTML = "";
      const animPath = "/assets/hero-animation-2026-desktop@1x-U6-k-sKK.js";
      import(/* webpackIgnore: true */ animPath)
        .then((mod) => {
          if (disposed || !mod?.default) return;
          lottieAnim = lottie.loadAnimation({
            container: lottieHost,
            renderer: "canvas",
            loop: true,
            autoplay: true,
            animationData: mod.default,
          });
        })
        .catch(() => {});
    }

    // 3. Populate empty ._video_ysj0y_1 containers (footer uses dedicated footer video)
    const videoContainers = Array.from(
      document.querySelectorAll<HTMLElement>("._video_ysj0y_1")
    );
    let vidIdx = 0;
    videoContainers.forEach((box) => {
      const existingVid = box.querySelector("video");
      if (existingVid) {
        existingVid.muted = true;
        existingVid.playsInline = true;
        existingVid.play().catch(() => {});
        return;
      }
      const isFooter = Boolean(box.closest("footer"));
      const src = isFooter
        ? "https://assets.jitter.video/video-footer-hd-20.mp4"
        : JITTER_SECTION_VIDEOS[vidIdx++ % JITTER_SECTION_VIDEOS.length];
      const v = createAutoplayVideo(src);
      box.appendChild(v);
      v.play().catch(() => {});
    });

    // 4. GSAP entrance, ScrollAppearText word-by-word scrub & From-idea-to-motion cards
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "main section:first-of-type .section-centered-header-tag, main section:first-of-type .section-centered-header-button, main section:first-of-type ._text_15cvm_35",
        { y: 18, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
      );

      // Word-by-word color scrub reveal (#d7d7db -> #19171c) on "Jitter helps creative teams..."
      const scrollAppearEl = document.querySelector<HTMLElement>(".scroll-appear-text-inner");
      if (scrollAppearEl && !scrollAppearEl.dataset.splitDone) {
        const rawText = scrollAppearEl.textContent?.trim() || "";
        const words = rawText.split(/\s+/);
        scrollAppearEl.dataset.splitDone = "true";
        scrollAppearEl.innerHTML = words
          .map(
            (w) =>
              `<span class="jitter-scroll-word" style="color:#d7d7db;display:inline-block">${w}</span>`
          )
          .join(" ");

        gsap.to(scrollAppearEl.querySelectorAll(".jitter-scroll-word"), {
          color: "#19171c",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: scrollAppearEl,
            start: "top 85%",
            end: "bottom 38%",
            scrub: 0.4,
          },
        });
      }

      // Sticky stacking cards on "From idea to motion in seconds"
      const cardList = document.querySelector<HTMLElement>("._cardList_ljsxd_53");
      const accessibilityCards = gsap.utils.toArray<HTMLElement>("._cardList_ljsxd_53 ._card_ljsxd_53");
      if (cardList && accessibilityCards.length > 0) {
        cardList.style.overflow = "visible";
        accessibilityCards.forEach((card, i) => {
          card.style.position = "sticky";
          card.style.top = `${110 + i * 24}px`;
          card.style.zIndex = `${i + 1}`;
          card.style.marginBottom = i < accessibilityCards.length - 1 ? "160px" : "0px";
          card.style.transformOrigin = "top center";
          card.style.willChange = "transform";

          if (i < accessibilityCards.length - 1) {
            const nextCard = accessibilityCards[i + 1];
            gsap.to(card, {
              scale: 0.93,
              filter: "brightness(0.86)",
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 85%",
                end: "top 25%",
                scrub: 0.4,
              },
            });
          }
        });

        const exportLabel = document.querySelector<HTMLElement>("._cardExportLabel_ljsxd_217");
        if (exportLabel) {
          gsap.fromTo(
            exportLabel,
            { scale: 0.65 },
            {
              scale: 1,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: exportLabel,
                start: "top 88%",
                end: "top 48%",
                scrub: 0.4,
              },
            }
          );
        }
      }

      gsap.utils.toArray<HTMLElement>("main section").forEach((sec, idx) => {
        if (idx === 0) return;
        gsap.fromTo(
          sec,
          { y: 24, opacity: 0.94 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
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

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    cleanups.push(() => window.clearTimeout(refreshId));

    // 5. Newsletter form submit feedback
    const form = document.querySelector<HTMLFormElement>('form[aria-label="Newsletter subscription form"]');
    if (form) {
      const onSubmit = (e: Event) => {
        e.preventDefault();
        const successEl = form.querySelector<HTMLElement>("._success_1b020_142");
        if (successEl) {
          successEl.style.display = "block";
          successEl.style.opacity = "1";
        }
      };
      form.addEventListener("submit", onSubmit);
      cleanups.push(() => form.removeEventListener("submit", onSubmit));
    }

    return () => {
      disposed = true;
      if (lottieAnim) lottieAnim.destroy();
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
