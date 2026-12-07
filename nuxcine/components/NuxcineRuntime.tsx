"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import lottie from "lottie-web";

gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);

export function NuxcineRuntime() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    document.documentElement.classList.add("w-mod-js", "nx-js");

    // 1. Custom Cursor & Trail (nuxcine-cursor.js)
    if (finePointer && !reduceMotion) {
      const root = document.documentElement;
      const dot = document.createElement("div");
      const canvas = document.createElement("canvas");
      dot.className = "nx-cursor-dot";
      canvas.className = "nx-cursor-trail";
      dot.setAttribute("aria-hidden", "true");
      canvas.setAttribute("aria-hidden", "true");

      const topLayer = typeof dot.showPopover === "function";
      if (topLayer) {
        canvas.setAttribute("popover", "manual");
        dot.setAttribute("popover", "manual");
      }
      document.body.appendChild(canvas);
      document.body.appendChild(dot);
      root.classList.add("nx-cursor-on");

      const raise = () => {
        if (!topLayer) return;
        [canvas, dot].forEach((el) => {
          try {
            if (el.matches(":popover-open")) el.hidePopover();
            el.showPopover();
          } catch {
            // ignore popover errors
          }
        });
      };
      raise();

      const ctx = canvas.getContext("2d");
      let W = 0;
      let H = 0;
      let points: Array<{ x: number; y: number; t: number }> = [];
      let mx = -100;
      let my = -100;
      let tx = -100;
      let ty = -100;
      let width = 2;
      let running = false;
      let inside = false;
      let cursorRafId = 0;
      const YELLOW = "255,185,6";
      const BLACK = "10,10,10";
      const LIFE = 250;
      let COLOR = YELLOW;

      const resizeCursor = () => {
        if (!ctx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        canvas.style.width = `${W}px`;
        canvas.style.height = `${H}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        points = [];
      };

      const yellowRgb = (c: RegExpMatchArray | string[]) =>
        +c[0] > 200 && +c[1] > 110 && +c[1] < 236 && +c[2] < 150 && +c[0] - +c[2] > 110;

      const onYellow = (x: number, y: number) => {
        const stack = document.elementsFromPoint(x, y);
        for (let k = 0; k < stack.length; k++) {
          const el = stack[k] as HTMLElement;
          if (el === dot || el === canvas) continue;
          if (el.tagName === "IMG" && /\.svg(\?|#|$)/i.test((el as HTMLImageElement).currentSrc || (el as HTMLImageElement).src)) {
            continue;
          }
          if (["IMG", "VIDEO", "CANVAS", "IFRAME"].includes(el.tagName)) return false;
          const cs = getComputedStyle(el);
          if (cs.visibility === "hidden" || +cs.opacity < 0.5) continue;
          const bg = cs.backgroundColor.match(/[\d.]+/g);
          if (bg && (bg[3] === undefined || +bg[3] > 0.5)) return yellowRgb(bg);
          if (cs.backgroundImage !== "none") {
            const g = cs.backgroundImage.match(/rgba?\(([^)]+)\)/);
            if (!g) return false;
            const c = g[1].split(",");
            if (c[3] === undefined || +c[3] > 0.5) return yellowRgb(c);
          }
        }
        return false;
      };

      let lastX = -1e4;
      let lastY = -1e4;
      let lastCheck = 0;
      let settleTimer = 0;

      const updateColor = (force: boolean) => {
        const now = performance.now();
        if (!force && now - lastCheck < 90 && Math.abs(mx - lastX) + Math.abs(my - lastY) < 24) return;
        lastX = mx;
        lastY = my;
        lastCheck = now;
        const dark = onYellow(mx, my);
        dot.classList.toggle("is-dark", dark);
        COLOR = dark ? BLACK : YELLOW;
      };

      const frame = () => {
        if (!ctx) return;
        const now = performance.now();
        if (inside) {
          tx += (mx - tx) * 0.35;
          ty += (my - ty) * 0.35;
          const last = points[points.length - 1];
          if (!last || (tx - last.x) ** 2 + (ty - last.y) ** 2 > 0.1) {
            points.push({ x: tx, y: ty, t: now });
          }
        }
        points = points.filter((p) => now - p.t < LIFE);
        ctx.clearRect(0, 0, W, H);
        ctx.lineCap = "round";
        ctx.shadowColor = `rgba(${COLOR},.75)`;
        ctx.shadowBlur = 36;
        for (let i = 1; i < points.length - 1; i++) {
          const a = points[i - 1];
          const b = points[i];
          const c = points[i + 1];
          const speed = Math.hypot(b.x - a.x, b.y - a.y) / Math.max(1, b.t - a.t);
          const target = 14 - Math.max(0, Math.min(1, (speed - 0.08) / 2.7)) * 12;
          const alpha = Math.pow(1 - (now - b.t) / LIFE, 2);
          if (alpha <= 0.005) continue;
          width += (target - width) * 0.5;
          ctx.beginPath();
          ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
          ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
          ctx.lineWidth = width;
          ctx.strokeStyle = `rgba(${COLOR},${alpha})`;
          ctx.stroke();
        }
        const settled = Math.abs(mx - tx) < 0.3 && Math.abs(my - ty) < 0.3;
        if (points.length || (inside && !settled)) {
          cursorRafId = requestAnimationFrame(frame);
        } else {
          running = false;
        }
      };

      const kick = () => {
        if (!running) {
          running = true;
          cursorRafId = requestAnimationFrame(frame);
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        if (!inside) {
          tx = e.clientX;
          ty = e.clientY;
        }
        mx = e.clientX;
        my = e.clientY;
        inside = true;
        dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
        dot.classList.add("is-on");
        updateColor(false);
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => updateColor(true), 450);
        kick();
      };

      const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        dot.classList.toggle("is-text", !!(target && target.closest('input, textarea, [contenteditable="true"]')));
      };

      const onScroll = () => {
        if (inside) updateColor(true);
      };

      const hide = () => {
        inside = false;
        dot.classList.remove("is-on");
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseover", onMouseOver);
      window.addEventListener("scroll", onScroll, { passive: true });
      document.documentElement.addEventListener("mouseleave", hide);
      window.addEventListener("blur", hide);
      window.addEventListener("resize", resizeCursor, { passive: true });
      resizeCursor();

      cleanups.push(() => {
        cancelAnimationFrame(cursorRafId);
        window.clearTimeout(settleTimer);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseover", onMouseOver);
        window.removeEventListener("scroll", onScroll);
        document.documentElement.removeEventListener("mouseleave", hide);
        window.removeEventListener("blur", hide);
        window.removeEventListener("resize", resizeCursor);
        root.classList.remove("nx-cursor-on");
        dot.remove();
        canvas.remove();
      });
    }

    // 2. Card Yellow Glass Glow (nuxcine-glow.js)
    if (finePointer && !reduceMotion) {
      const BLOCKS =
        ".cf-growth-wrapper, .nx-card, .nxj-job > summary, .nx-blog-card, .nxs__card, .event-card, .service-card, .nx-callout, .nxw__row";
      const states = new Map<
        HTMLElement,
        { el: HTMLElement; x: number; y: number; vx: number; vy: number; on: boolean }
      >();
      let gmx = 0;
      let gmy = 0;
      let hot: HTMLElement | null = null;
      let glowRunning = false;
      let glowRafId = 0;

      const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

      const layerOf = (el: HTMLElement) => {
        let layer = el.querySelector(":scope > .nx-glow") as HTMLElement | null;
        if (!layer) {
          layer = document.createElement("span");
          layer.className = "nx-glow";
          layer.setAttribute("aria-hidden", "true");
          el.appendChild(layer);
          getComputedStyle(layer, "::before").opacity;
        }
        return layer;
      };

      const glowFrame = () => {
        let again = false;
        states.forEach((s, el) => {
          if (!el.isConnected) {
            states.delete(el);
            return;
          }
          const r = el.getBoundingClientRect();
          s.vx = (s.vx + (gmx - r.left - s.x) * 0.16) * 0.74;
          s.x += s.vx;
          s.vy = (s.vy + (gmy - r.top - s.y) * 0.16) * 0.74;
          s.y += s.vy;
          const base = clamp(Math.max(r.width, r.height) * 0.55, 180, 360);
          const ex = clamp(Math.abs(s.vx) * 0.035, 0, 0.7);
          const ey = clamp(Math.abs(s.vy) * 0.035, 0, 0.7);
          el.style.setProperty("--gx", `${s.x.toFixed(1)}px`);
          el.style.setProperty("--gy", `${s.y.toFixed(1)}px`);
          el.style.setProperty("--gw", `${(base * (1 + ex - ey * 0.4)).toFixed(1)}px`);
          el.style.setProperty("--gh", `${(base * (1 + ey - ex * 0.4)).toFixed(1)}px`);
          const moving = Math.abs(s.vx) + Math.abs(s.vy) > 0.05;
          if (s.on || moving) again = true;
          else states.delete(el);
        });
        if (again) glowRafId = requestAnimationFrame(glowFrame);
        else glowRunning = false;
      };

      const kickGlow = () => {
        if (!glowRunning) {
          glowRunning = true;
          glowRafId = requestAnimationFrame(glowFrame);
        }
      };

      const setHot = (el: HTMLElement | null, on: boolean) => {
        if (!el) return;
        let s = states.get(el);
        if (!s) {
          const r = el.getBoundingClientRect();
          s = { el, x: gmx - r.left, y: gmy - r.top, vx: 0, vy: 0, on: false };
          states.set(el, s);
        }
        s.on = on;
        if (on) layerOf(el);
        el.classList.toggle("nx-glow-on", on);
        kickGlow();
      };

      const onGlowMove = (e: PointerEvent) => {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        gmx = e.clientX;
        gmy = e.clientY;
        const target = e.target as HTMLElement | null;
        const el = target?.closest ? (target.closest(BLOCKS) as HTMLElement | null) : null;
        if (el !== hot) {
          setHot(hot, false);
          hot = el;
          setHot(el, true);
        }
        kickGlow();
      };

      const onGlowLeave = () => {
        setHot(hot, false);
        hot = null;
      };

      document.addEventListener("pointermove", onGlowMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onGlowLeave);

      cleanups.push(() => {
        cancelAnimationFrame(glowRafId);
        document.removeEventListener("pointermove", onGlowMove);
        document.documentElement.removeEventListener("mouseleave", onGlowLeave);
      });
    }

    // 3. Dynamic Navbar Tone (nuxcine-navtone.js)
    const nav = document.querySelector(".sticky-navigation") as HTMLElement | null;
    const burger = nav?.querySelector(".hamburger") as HTMLElement | null;
    if (nav && burger) {
      const logo = nav.querySelector(".navbar > a img") as HTMLElement | null;
      const kind = (c: RegExpMatchArray | string[]) => {
        const r = +c[0];
        const g = +c[1];
        const b = +c[2];
        if (r > 200 && g > 110 && g < 236 && b < 150 && r - b > 110) return "yellow";
        return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128 ? "dark" : "light";
      };
      const pageTone = () => {
        const els = [document.body, document.documentElement];
        for (let k = 0; k < els.length; k++) {
          const bg = getComputedStyle(els[k]).backgroundColor.match(/[\d.]+/g);
          if (bg && (bg[3] === undefined || +bg[3] > 0.5)) return kind(bg);
        }
        return "light";
      };
      const toneAt = (x: number, y: number) => {
        if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return null;
        const stack = document.elementsFromPoint(x, y);
        for (let k = 0; k < stack.length; k++) {
          const el = stack[k] as HTMLElement;
          if (el.closest(".navbar") || /nx-cursor/.test(el.className)) continue;
          if (el.tagName === "IMG" && /\.svg(\?|#|$)/i.test((el as HTMLImageElement).currentSrc || (el as HTMLImageElement).src)) continue;
          if (["IMG", "VIDEO", "CANVAS", "IFRAME"].includes(el.tagName)) return "dark";
          const cs = getComputedStyle(el);
          if (cs.visibility === "hidden" || +cs.opacity < 0.5) continue;
          const bg = cs.backgroundColor.match(/[\d.]+/g);
          if (bg && (bg[3] === undefined || +bg[3] > 0.5)) return kind(bg);
          if (cs.backgroundImage !== "none") {
            const g = cs.backgroundImage.match(/rgba?\(([^)]+)\)/);
            if (!g) return "dark";
            const c = g[1].split(",");
            if (c[3] === undefined || +c[3] > 0.5) return kind(c);
          }
        }
        return pageTone();
      };
      const centre = (el: Element) => {
        const r = el.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      };
      let queued = false;
      let navRafId = 0;
      const updateTone = () => {
        queued = false;
        const target = burger.querySelector(".menu-wrapper") || burger;
        const p = centre(target);
        const t = toneAt(p[0], p[1]);
        if (t) nav.setAttribute("data-nx-burger", t);
        if (logo) {
          const lp = centre(logo);
          const lt = toneAt(lp[0], lp[1]);
          if (lt) nav.setAttribute("data-nx-logo", lt);
        }
      };
      const later = () => {
        if (!queued) {
          queued = true;
          navRafId = requestAnimationFrame(updateTone);
        }
      };
      updateTone();
      window.addEventListener("scroll", later, { passive: true });
      window.addEventListener("resize", later, { passive: true });
      const menu = nav.querySelector(".menu");
      let mo: MutationObserver | null = null;
      if (menu) {
        mo = new MutationObserver(later);
        mo.observe(menu, { attributes: true, attributeFilter: ["style"] });
      }
      cleanups.push(() => {
        cancelAnimationFrame(navRafId);
        window.removeEventListener("scroll", later);
        window.removeEventListener("resize", later);
        mo?.disconnect();
      });
    }

    // 4. Button word stagger
    document.querySelectorAll("[data-primary-button]").forEach((button) => {
      const text = (button.textContent || "").trim();
      if (!text) return;
      button.innerHTML = "";
      text.split(" ").forEach((word, index) => {
        const span = document.createElement("span");
        span.textContent = `${word} `;
        span.style.transitionDelay = `${index * 0.05}s`;
        span.style.display = "inline-block";
        span.style.whiteSpace = "pre";
        button.appendChild(span);
      });
    });

    // 5. Lottie animations with IntersectionObserver pause/play
    const lottieInstances: Array<ReturnType<typeof lottie.loadAnimation>> = [];
    const lottieElements = Array.from(document.querySelectorAll('[data-animation-type="lottie"]')) as HTMLElement[];
    const lottieIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const anim = (entry.target as HTMLElement & { __nxLottie?: ReturnType<typeof lottie.loadAnimation> }).__nxLottie;
          if (!anim) return;
          if (entry.isIntersecting) anim.play();
          else anim.pause();
        });
      },
      { rootMargin: "200px 0px" }
    );

    lottieElements.forEach((el) => {
      const path = el.getAttribute("data-src");
      if (!path) return;
      const anim = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop: el.getAttribute("data-loop") === "1",
        autoplay: el.getAttribute("data-autoplay") === "1",
        path,
      });
      (el as HTMLElement & { __nxLottie?: ReturnType<typeof lottie.loadAnimation> }).__nxLottie = anim;
      lottieInstances.push(anim);
      lottieIO.observe(el);
    });

    cleanups.push(() => {
      lottieIO.disconnect();
      lottieInstances.forEach((a) => a.destroy());
    });

    // 6. Scroll-reveal & count-up (nuxcine-enhance.js)
    const fmtCount = (v: number, el: Element) => {
      const s = Math.round(v).toLocaleString("fr-FR");
      return (el.getAttribute("data-nx-prefix") || "") + s + (el.getAttribute("data-nx-suffix") || "");
    };
    const countIO = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const target = +(el.getAttribute("data-nx-count") || 0);
          let t0: number | null = null;
          const dur = 1600;
          const step = (ts: number) => {
            if (!t0) t0 = ts;
            const p = Math.min((ts - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = fmtCount(target * eased, el);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("[data-nx-count]").forEach((el) => countIO.observe(el));
    cleanups.push(() => countIO.disconnect());

    // 7. GSAP Animations (Hero ticker, highlight-text, horizontalLoop, 3D carousel, 3D hand scroll stage)
    const gsapCtx = gsap.context(() => {
      // Hero vertical track loop
      const trackVertical = document.querySelector(".track-vertical") as HTMLElement | null;
      if (trackVertical && !reduceMotion) {
        gsap.to(trackVertical, {
          yPercent: -50,
          duration: 14,
          ease: "none",
          repeat: -1,
        });
      }

      // Hero bottom content entrance
      const heroBottom = document.querySelector(".hero-bottom-content");
      if (heroBottom) {
        gsap.fromTo(
          heroBottom,
          { y: -40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, delay: 0.4, ease: "power3.out" }
        );
      }

      // Hero black overlay fade on scroll
      const blackOverlay = document.querySelector(".black-overlay");
      const heroSection = document.querySelector("main.hero");
      if (blackOverlay && heroSection) {
        gsap.fromTo(
          blackOverlay,
          { opacity: 0 },
          {
            opacity: 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Highlight text yellow fill
      gsap.utils.toArray<HTMLElement>(".highlight-text").forEach((el) => {
        gsap.fromTo(
          el,
          { backgroundSize: "0% 100%" },
          {
            backgroundSize: "100% 100%",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "top 30%",
              toggleActions: "play none none reverse",
            },
            duration: 1,
            ease: "power4.in",
          }
        );
      });

      // Services & Skills subtle reveal
      gsap.utils.toArray<HTMLElement>(".cf-growth-wrapper, #skills").forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Horizontal Draggable Loop (.wrapper-more / .box)
      const boxes = gsap.utils.toArray<HTMLElement>(".box");
      if (boxes.length) {
        gsap.set(boxes, { backgroundColor: "#0F0F0F" });
        let activeElement: HTMLElement | null = null;
        const loop = horizontalLoop(boxes, {
          repeat: -1,
          draggable: true,
          center: true,
          onChange: (element: HTMLElement) => {
            if (activeElement) activeElement.classList.remove("active");
            element.classList.add("active");
            activeElement = element;
          },
        });
        boxes.forEach((box, i) => {
          box.addEventListener("click", () => loop?.toIndex(i, { duration: 0.8, ease: "power1.inOut" }));
        });
        document.querySelector(".next")?.addEventListener("click", () => loop?.next({ duration: 0.4, ease: "power1.inOut" }));
        document.querySelector(".prev")?.addEventListener("click", () => loop?.previous({ duration: 0.4, ease: "power1.inOut" }));
      }

      // 3D Carousel ([carousel="component"])
      document.querySelectorAll<HTMLElement>("[carousel='component']").forEach((componentEl) => {
        const wrapEl = componentEl.querySelector<HTMLElement>("[carousel='wrap']");
        if (!wrapEl) return;
        const itemEl = Array.from(wrapEl.children[0]?.children || []) as HTMLElement[];
        if (!itemEl.length) return;
        const rotateAmount = 360 / itemEl.length;
        const zTranslate = 2 * Math.tan((rotateAmount / 2) * (Math.PI / 180));
        const negTranslate = `calc(var(--3d-carousel-item-width) / -${zTranslate} - var(--3d-carousel-gap))`;
        const posTranslate = `calc(var(--3d-carousel-item-width) / ${zTranslate} + var(--3d-carousel-gap))`;
        wrapEl.style.setProperty("--3d-carousel-z", negTranslate);
        wrapEl.style.setProperty("perspective", posTranslate);
        gsap.to(wrapEl, { opacity: 1, duration: 0.4 });
        itemEl.forEach((item, index) => {
          item.style.transform = `rotateY(${rotateAmount * index}deg) translateZ(${posTranslate})`;
        });
        gsap.fromTo(
          wrapEl,
          { "--3d-carousel-rotate": 0 } as gsap.TweenVars,
          {
            "--3d-carousel-rotate": -(360 - rotateAmount),
            ease: "none",
            scrollTrigger: {
              trigger: componentEl,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          } as gsap.TweenVars
        );
      });

      // 3D Hand Scroll Stage (#NuxCIne-Home .section-3d-scroll)
      const stageScroll = document.querySelector<HTMLElement>(".section-3d-scroll");
      const hands = gsap.utils.toArray<HTMLElement>("._3d-hand-image-wrapper");
      if (stageScroll && hands.length) {
        gsap.set(hands, { opacity: 0, scale: 0.92 });
        gsap.set(hands[0], { opacity: 1, scale: 1 });
        const handTl = gsap.timeline({
          scrollTrigger: {
            trigger: stageScroll,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });
        hands.forEach((hand, i) => {
          if (i === 0) return;
          handTl
            .to(hands[i - 1], { opacity: 0, scale: 1.06, duration: 1 }, i - 0.5)
            .fromTo(hand, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1 }, i - 0.5);
        });
      }
    });

    cleanups.push(() => gsapCtx.revert());

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}

function horizontalLoop(
  items: HTMLElement[],
  config: {
    repeat?: number;
    paused?: boolean;
    speed?: number;
    snap?: number | false;
    paddingRight?: number;
    center?: boolean | HTMLElement;
    draggable?: boolean;
    onChange?: (el: HTMLElement, index: number) => void;
  }
) {
  if (!items.length) return null;
  const tl = gsap.timeline({
    repeat: config.repeat,
    paused: config.paused,
    defaults: { ease: "none" },
    onUpdate: config.onChange
      ? function () {
          const i = closestIndex();
          if (lastIndex !== i) {
            lastIndex = i;
            config.onChange?.(items[i], i);
          }
        }
      : undefined,
  }) as gsap.core.Timeline & {
    toIndex: (index: number, vars?: gsap.TweenVars) => gsap.core.Tween;
    next: (vars?: gsap.TweenVars) => gsap.core.Tween;
    previous: (vars?: gsap.TweenVars) => gsap.core.Tween;
    times: number[];
    closestIndex: (setCurrent?: boolean) => number;
  };

  let lastIndex = 0;
  let curIndex = 0;
  let totalWidth = 0;
  const times: number[] = [];
  const widths: number[] = [];
  const xPercents: number[] = [];
  const spaceBefore: number[] = [];
  const pixelsPerSecond = (config.speed || 1) * 100;
  const snap = config.snap === false ? (v: number) => v : gsap.utils.snap(config.snap || 1);
  const container = items[0].parentNode as HTMLElement;
  const centerEl = config.center === true ? container : (config.center as HTMLElement | undefined);
  let timeWrap: (t: number) => number;

  const populateWidths = () => {
    let b1 = container.getBoundingClientRect();
    let b2: DOMRect;
    items.forEach((el, i) => {
      widths[i] = parseFloat(gsap.getProperty(el, "width", "px") as string);
      xPercents[i] = snap(
        (parseFloat(gsap.getProperty(el, "x", "px") as string) / widths[i]) * 100 +
          (gsap.getProperty(el, "xPercent") as number)
      );
      b2 = el.getBoundingClientRect();
      spaceBefore[i] = b2.left - (i ? b1.right : b1.left);
      b1 = b2;
    });
    gsap.set(items, { xPercent: (i: number) => xPercents[i] });
    totalWidth =
      items[items.length - 1].offsetLeft +
      (xPercents[items.length - 1] / 100) * widths[items.length - 1] -
      items[0].offsetLeft +
      spaceBefore[0] +
      items[items.length - 1].offsetWidth * (gsap.getProperty(items[items.length - 1], "scaleX") as number) +
      (config.paddingRight || 0);
  };

  const getTotalWidth = () =>
    items[items.length - 1].offsetLeft +
    (xPercents[items.length - 1] / 100) * widths[items.length - 1] -
    items[0].offsetLeft +
    spaceBefore[0] +
    items[items.length - 1].offsetWidth * (gsap.getProperty(items[items.length - 1], "scaleX") as number) +
    (config.paddingRight || 0);

  const populateOffsets = () => {
    const timeOffset = centerEl ? (tl.duration() * (centerEl.offsetWidth / 2)) / totalWidth : 0;
    times.forEach((_, i) => {
      times[i] = timeWrap(tl.labels[`label${i}`] + (tl.duration() * widths[i]) / 2 / totalWidth - timeOffset);
    });
  };

  const populateTimeline = () => {
    tl.clear();
    const startX = items[0].offsetLeft;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const curX = (xPercents[i] / 100) * widths[i];
      const distanceToStart = item.offsetLeft + curX - startX + spaceBefore[0];
      const distanceToLoop = distanceToStart + widths[i] * (gsap.getProperty(item, "scaleX") as number);
      tl.to(
        item,
        {
          xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
          duration: distanceToLoop / pixelsPerSecond,
        },
        0
      )
        .fromTo(
          item,
          { xPercent: snap(((curX - distanceToLoop + totalWidth) / widths[i]) * 100) },
          {
            xPercent: xPercents[i],
            duration: (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
            immediateRender: false,
          },
          distanceToLoop / pixelsPerSecond
        )
        .add(`label${i}`, distanceToStart / pixelsPerSecond);
      times[i] = distanceToStart / pixelsPerSecond;
    }
    timeWrap = gsap.utils.wrap(0, tl.duration());
  };

  const getClosest = (values: number[], value: number, wrap: number) => {
    let i = values.length;
    let closest = 1e10;
    let index = 0;
    while (i--) {
      let d = Math.abs(values[i] - value);
      if (d > wrap / 2) d = wrap - d;
      if (d < closest) {
        closest = d;
        index = i;
      }
    }
    return index;
  };

  const closestIndex = (setCurrent?: boolean) => {
    const index = getClosest(times, tl.time(), tl.duration());
    if (setCurrent) curIndex = index;
    return index;
  };

  const toIndex = (index: number, vars?: gsap.TweenVars) => {
    const v = vars || {};
    if (Math.abs(index - curIndex) > items.length / 2) {
      index += index > curIndex ? -items.length : items.length;
    }
    const newIndex = gsap.utils.wrap(0, items.length, index);
    let time = times[newIndex];
    if (time > tl.time() !== index > curIndex && index !== curIndex) {
      time += tl.duration() * (index > curIndex ? 1 : -1);
    }
    if (time < 0 || time > tl.duration()) v.modifiers = { time: timeWrap };
    curIndex = newIndex;
    v.overwrite = true;
    return tl.tweenTo(time, v);
  };

  gsap.set(items, { x: 0 });
  populateWidths();
  populateTimeline();
  populateOffsets();

  tl.toIndex = (index, vars) => toIndex(index, vars);
  tl.closestIndex = closestIndex;
  tl.next = (vars) => toIndex(curIndex + 1, vars);
  tl.previous = (vars) => toIndex(curIndex - 1, vars);
  tl.times = times;
  tl.progress(1, true).progress(0, true);

  if (config.draggable && typeof Draggable === "function") {
    const proxy = document.createElement("div");
    const wrap = gsap.utils.wrap(0, 1);
    let ratio = 0;
    let startProgress = 0;
    let lastSnap = 0;
    let initChangeX = 0;
    let wasPlaying = false;

    const align = () => {
      tl.progress(wrap(startProgress + (draggable.startX - draggable.x) * ratio));
    };

    const draggable = Draggable.create(proxy, {
      trigger: container,
      type: "x",
      onPressInit() {
        const x = this.x;
        gsap.killTweensOf(tl);
        wasPlaying = !tl.paused();
        tl.pause();
        startProgress = tl.progress();
        totalWidth = getTotalWidth();
        ratio = 1 / totalWidth;
        initChangeX = startProgress / -ratio - x;
        gsap.set(proxy, { x: startProgress / -ratio });
      },
      onDrag: align,
      onThrowUpdate: align,
      overshootTolerance: 0,
      inertia: true,
      snap(value) {
        if (Math.abs(startProgress / -ratio - this.x) < 10) {
          return lastSnap + initChangeX;
        }
        const time = -(value * ratio) * tl.duration();
        const wrappedTime = timeWrap(time);
        const snapTime = times[getClosest(times, wrappedTime, tl.duration())];
        let dif = snapTime - wrappedTime;
        if (Math.abs(dif) > tl.duration() / 2) dif += dif < 0 ? tl.duration() : -tl.duration();
        lastSnap = (time + dif) / tl.duration() / -ratio;
        return lastSnap;
      },
      onRelease() {
        closestIndex(true);
      },
      onThrowComplete() {
        closestIndex(true);
        if (wasPlaying) gsap.delayedCall(0.01, () => tl.play());
      },
    })[0];
  }

  closestIndex(true);
  return tl;
}
