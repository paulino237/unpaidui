"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RING_IMAGES = [
  "https://annnimate.b-cdn.net/video-thumbnails/section/stacking-cards/stacking-cards_cover.avif",
  "https://annnimate.b-cdn.net/video-thumbnails/ui-component/curtain-slider/curtain-slider_cover.avif",
  "https://annnimate.b-cdn.net/video-thumbnails/shader/focus-tiles/focus-tiles_cover.avif",
  "https://annnimate.b-cdn.net/video-thumbnails/section-transition/word-split-expand/word-split-expand_cover.avif",
  "https://annnimate.b-cdn.net/video-thumbnails/menu/multi-level-drawer-menu/multi-level-drawer-menu_cover.avif",
  "https://annnimate-support.b-cdn.net/Showcase/gf-powerade-1790089647/1790089648781_sc_powerade.jpg",
  "https://annnimate-support.b-cdn.net/Showcase/gf-crystal-peak-1790089652/1790089653017_sc_crystal_peak.jpg",
  "https://annnimate-support.b-cdn.net/Showcase/gf-good-fella-1790089649/1790089650440_sc_good_fella.jpg",
  "https://annnimate-support.b-cdn.net/Showcase/gf-forge-1790089650/1790089651595_sc_forge.jpg",
  "https://annnimate-support.b-cdn.net/Showcase/gf-bodyarmor-1790099101/1790099102130_sc_bodyarmor.jpg",
  "https://annnimate-support.b-cdn.net/Showcase/joe-ben-taylor-1792601690/sc_joe_ben_taylor.jpg",
  "https://annnimate-support.b-cdn.net/Showcase/f_JiTpMmQ5/1790755305717_1__hero_2x.jpg",
];

export function GsapRuntime() {
  useEffect(() => {
    let globeRafId = 0;
    const ctx = gsap.context(() => {
      // 1. Reveal all headings ([data-rh-word] or visibility:hidden)
      const headings = document.querySelectorAll<HTMLElement>("h1, h2, h3");
      headings.forEach((heading, idx) => {
        const words = heading.querySelectorAll<HTMLElement>("[data-rh-word]");
        if (words.length > 0) {
          gsap.set(heading, { visibility: "visible" });
          const isAboveFold = idx === 0 || heading.getBoundingClientRect().top < window.innerHeight;
          if (isAboveFold) {
            gsap.fromTo(
              words,
              { y: 20, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.035, ease: "power3.out" }
            );
          } else {
            gsap.fromTo(
              words,
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                stagger: 0.035,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          }
        } else if (heading.style.visibility === "hidden") {
          gsap.set(heading, { visibility: "visible", autoAlpha: 1 });
        }
      });

      // 2. Ensure all videos play smoothly
      document.querySelectorAll("video").forEach((vid) => {
        vid.muted = true;
        vid.playsInline = true;
        vid.play().catch(() => {});
      });

      // 3. FAQ Morphing Accordion (matching Annnimate's .macc_ behavior & startOpen=0)
      const faqRows = document.querySelectorAll<HTMLElement>(".faq .macc_row, .faq [data-anm-macc-row]");
      const faqButtons = document.querySelectorAll<HTMLButtonElement>(".faq button[aria-expanded]");

      const setFaqState = (btn: HTMLButtonElement, open: boolean, immediate = false) => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        const icon = btn.querySelector<HTMLElement>("[data-anm-macc-icon]");
        const answer = panel ? panel.querySelector<HTMLElement>(".macc_answer") : null;
        const dur = immediate ? 0 : 0.45;

        btn.setAttribute("aria-expanded", String(open));
        if (panel) {
          panel.setAttribute("aria-hidden", String(!open));
          if (open) {
            panel.removeAttribute("inert");
            gsap.to(panel, { height: "auto", duration: dur, ease: "power3.out" });
            if (answer) gsap.to(answer, { autoAlpha: 1, y: 0, duration: dur, ease: "power3.out" });
          } else {
            panel.setAttribute("inert", "");
            gsap.to(panel, { height: 0, duration: dur, ease: "power3.inOut" });
            if (answer) gsap.to(answer, { autoAlpha: 0, duration: immediate ? 0 : 0.2 });
          }
        }
        if (icon) {
          gsap.to(icon, { rotation: open ? 135 : 0, duration: dur, ease: "power2.out" });
        }
      };

      faqButtons.forEach((btn, idx) => {
        // Initialize item 0 open, rest closed
        btn.style.backgroundColor = "var(--surface)";
        setFaqState(btn, false, true);
        btn.addEventListener("click", () => {
          const isOpen = btn.getAttribute("aria-expanded") === "true";
          faqButtons.forEach((other) => {
            if (other !== btn) setFaqState(other, false, false);
          });
          setFaqState(btn, !isOpen, false);
        });
      });

      // Keep crisp trigger background visible
      faqRows.forEach((row) => {
        const trig = row.querySelector<HTMLElement>(".macc_trigger");
        const crisp = row.querySelector<HTMLElement>(".macc_trigger_crisp");
        if (trig && crisp) {
          gsap.set(crisp, { x: 4, y: 4, width: trig.offsetWidth - 8, height: trig.offsetHeight - 8 });
        }
      });

      // 4. EndCTA Rotating 3D Rings ([data-ring-face])
      const endCta = document.querySelector<HTMLElement>(".end-cta");
      if (endCta) {
        const ringFaces = endCta.querySelectorAll<HTMLElement>("[data-ring-face]");
        ringFaces.forEach((face, i) => {
          if (!face.querySelector("img")) {
            const img = document.createElement("img");
            img.src = RING_IMAGES[i % RING_IMAGES.length];
            img.alt = "";
            img.className = "w-full h-full object-cover rounded-[4px] border border-white/10";
            face.appendChild(img);
          }
        });

        const ringContainers = endCta.querySelectorAll<HTMLElement>(".relative.h-full.w-full");
        ringContainers.forEach((ring, idx) => {
          gsap.to(ring, {
            rotation: idx % 2 === 0 ? 360 : -360,
            duration: 90,
            repeat: -1,
            ease: "none",
          });
        });
      }

      // 5. Agentic MCP Radio Tabs (Claude Code / Cursor / VS Code)
      const radioGroups = document.querySelectorAll<HTMLElement>('[role="radiogroup"]');
      radioGroups.forEach((group) => {
        const radios = group.querySelectorAll<HTMLButtonElement>('[role="radio"]');
        const container = group.closest(".grid, section");
        const panels = container
          ? container.querySelectorAll<HTMLElement>("[inert], .col-start-1.row-start-1")
          : [];

        radios.forEach((radio, rIdx) => {
          radio.addEventListener("click", () => {
            radios.forEach((r, i) => {
              const active = i === rIdx;
              r.setAttribute("aria-checked", String(active));
              r.classList.toggle("text-foreground", active);
              r.classList.toggle("text-foreground-muted", !active);
            });
            panels.forEach((p, i) => {
              if (i === rIdx) {
                p.removeAttribute("inert");
                p.classList.remove("invisible", "opacity-0");
              } else {
                p.setAttribute("inert", "");
                p.classList.add("invisible", "opacity-0");
              }
            });
          });
        });
      });

      // 6. Agentic MCP Orbital Dial Buttons (Claude Code, Cursor, VS Code)
      const dialButtons = document.querySelectorAll<HTMLButtonElement>('button[aria-label="Claude Code"], button[aria-label="Cursor"], button[aria-label="VS Code"]');
      if (dialButtons.length === 3) {
        const dialParent = dialButtons[0].parentElement;
        if (dialParent) {
          const radius = Math.min(dialParent.offsetWidth || 380, 380) * 0.36;
          const angles = [-90, 30, 150];
          dialButtons.forEach((btn, idx) => {
            const rad = (angles[idx] * Math.PI) / 180;
            const cx = (dialParent.offsetWidth || 380) / 2 + Math.cos(rad) * radius - btn.offsetWidth / 2;
            const cy = (dialParent.offsetHeight || 380) / 2 + Math.sin(rad) * radius - btn.offsetHeight / 2;
            gsap.set(btn, { x: cx, y: cy });
          });
        }
      }


      // 7. Testimonials Carousel (1 active quote/author/avatar/logo at a time)
      const prevTestBtn = document.querySelector<HTMLButtonElement>('button[aria-label="Previous testimonial"]');
      const nextTestBtn = document.querySelector<HTMLButtonElement>('button[aria-label="Next testimonial"]');
      if (prevTestBtn && nextTestBtn) {
        const fig = prevTestBtn.closest('section')?.querySelector('figure');
        if (fig) {
          const quotes = fig.querySelectorAll<HTMLElement>('blockquote > p');
          const avatars = fig.querySelectorAll<HTMLElement>('.size-56 > img');
          const nameGrids = fig.querySelectorAll<HTMLElement>('.flex.flex-col > .grid');
          const names = nameGrids[0]?.querySelectorAll<HTMLElement>('p') || [];
          const roles = nameGrids[1]?.querySelectorAll<HTMLElement>('p') || [];
          const logos = fig.querySelectorAll<HTMLElement>('.ml-auto.grid > *');
          let currentTestIdx = 0;
          const totalTest = quotes.length;

          const showTestimonial = (newIdx: number, immediate = false) => {
            const dur = immediate ? 0 : 0.45;
            [quotes, avatars, names, roles, logos].forEach((group) => {
              group.forEach((el, i) => {
                if (i === newIdx) {
                  gsap.to(el, { autoAlpha: 1, y: 0, duration: dur, ease: 'power3.out' });
                } else {
                  gsap.to(el, { autoAlpha: 0, y: immediate ? 0 : -8, duration: immediate ? 0 : 0.25 });
                }
              });
            });
          };

          showTestimonial(0, true);
          prevTestBtn.addEventListener('click', () => {
            currentTestIdx = (currentTestIdx - 1 + totalTest) % totalTest;
            showTestimonial(currentTestIdx);
          });
          nextTestBtn.addEventListener('click', () => {
            currentTestIdx = (currentTestIdx + 1) % totalTest;
            showTestimonial(currentTestIdx);
          });
        }
      }


      // 8. Playground Circular Slider (Drag + Prev/Next + Live Duration/Curve Sliders)
      const csRoot = document.getElementById('anm-circular-slider');
      if (csRoot) {
        const csCards = csRoot.querySelectorAll<HTMLElement>('[data-cs-card]');
        const prevBtn = document.getElementById('anm-cs-prev');
        const nextBtn = document.getElementById('anm-cs-next');
        const durationInput = document.querySelector<HTMLInputElement>('input[aria-label="Duration"]');
        const curveInput = document.querySelector<HTMLInputElement>('input[aria-label="Curve"]');
        let csIndex = 3;
        let csDuration = 0.6;
        let csCurve = 5;

        const layoutCircularSlider = (animate = true) => {
          const total = csCards.length;
          const dur = animate ? csDuration : 0;
          csCards.forEach((card, i) => {
            let offset = i - csIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const angle = offset * (csCurve * 2.2);
            const x = offset * 175;
            const y = Math.pow(Math.abs(offset), 1.6) * (csCurve * 4.5) - 20;
            const scale = Math.max(0.72, 1 - Math.abs(offset) * 0.1);
            const zIndex = 10 - Math.abs(offset);
            const opacity = Math.abs(offset) > 3 ? 0 : 1;
            gsap.to(card, {
              x,
              y,
              rotation: angle,
              scale,
              zIndex,
              opacity,
              duration: dur,
              ease: 'power3.out',
            });
          });
        };

        layoutCircularSlider(false);

        prevBtn?.addEventListener('click', () => {
          csIndex = (csIndex - 1 + csCards.length) % csCards.length;
          layoutCircularSlider(true);
        });
        nextBtn?.addEventListener('click', () => {
          csIndex = (csIndex + 1) % csCards.length;
          layoutCircularSlider(true);
        });

        let dragStartX = 0;
        let isDragging = false;
        csRoot.addEventListener('pointerdown', (e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          isDragging = true;
          dragStartX = e.clientX;
        });
        window.addEventListener('pointerup', (e) => {
          if (!isDragging) return;
          isDragging = false;
          const dx = e.clientX - dragStartX;
          if (Math.abs(dx) > 40) {
            csIndex = (csIndex + (dx < 0 ? 1 : -1) + csCards.length) % csCards.length;
            layoutCircularSlider(true);
          }
        });

        durationInput?.addEventListener('input', () => {
          csDuration = parseFloat(durationInput.value) || 0.6;
        });
        curveInput?.addEventListener('input', () => {
          csCurve = parseFloat(curveInput.value) || 5;
          layoutCircularSlider(true);
        });
      }

      // 9. Agentic MCP 3D Dotted Globe Canvas inside the orbital dial
      const dialAnchor = document.querySelector<HTMLButtonElement>('button[aria-label="Claude Code"]');
      if (dialAnchor && dialAnchor.parentElement && !dialAnchor.parentElement.querySelector('.anm-globe-canvas')) {
        const dialParent = dialAnchor.parentElement;
        const globeCanvas = document.createElement('canvas');
        globeCanvas.className = 'anm-globe-canvas pointer-events-none absolute inset-0 m-auto';
        globeCanvas.width = 360;
        globeCanvas.height = 360;
        globeCanvas.style.width = '360px';
        globeCanvas.style.height = '360px';
        dialParent.insertBefore(globeCanvas, dialParent.firstChild);

        const gCtx = globeCanvas.getContext('2d');
        if (gCtx) {
          const pts: { lat: number; lon: number; accent: boolean }[] = [];
          for (let i = 0; i < 220; i++) {
            const phi = Math.acos(1 - 2 * ((i + 0.5) / 220));
            const theta = Math.PI * (1 + Math.sqrt(5)) * i;
            pts.push({ lat: phi, lon: theta, accent: i % 19 === 0 });
          }
          let rot = 0;
          const drawGlobe = () => {
            rot += 0.004;
            gCtx.clearRect(0, 0, 360, 360);
            const r = 128;
            const cx = 180;
            const cy = 180;
            pts.forEach((p) => {
              const x = r * Math.sin(p.lat) * Math.cos(p.lon + rot);
              const y = r * Math.cos(p.lat);
              const z = r * Math.sin(p.lat) * Math.sin(p.lon + rot);
              const alpha = ((z + r) / (2 * r)) * 0.65 + 0.08;
              gCtx.fillStyle = p.accent
                ? 'rgba(253, 85, 29, ' + Math.min(1, alpha + 0.25) + ')'
                : 'rgba(238, 238, 238, ' + alpha + ')';
              gCtx.beginPath();
              gCtx.arc(cx + x, cy + y, p.accent ? 2.4 : 1.5, 0, Math.PI * 2);
              gCtx.fill();
            });
            globeRafId = requestAnimationFrame(drawGlobe);
          };
          globeRafId = requestAnimationFrame(drawGlobe);
        }
      }


      // 10. Showcase Sites Interactive Carousel (These sites were built with Annnimate)
      const ssRoot = document.getElementById('anm-showcase-sites');
      if (ssRoot) {
        const ssButtons = ssRoot.querySelectorAll<HTMLButtonElement>('button[aria-label]');
        let ssActive = 0;

        const layoutShowcase = (animate = true) => {
          const total = ssButtons.length;
          const dur = animate ? 0.65 : 0;
          ssButtons.forEach((btn, i) => {
            let offset = i - ssActive;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const xPercent = offset * 82;
            const yOffset = Math.abs(offset) * 28;
            const rot = offset * 6;
            const scale = Math.max(0.75, 1 - Math.abs(offset) * 0.12);
            const zIndex = 20 - Math.abs(offset);
            const opacity = Math.abs(offset) > 2 ? 0 : 1;
            gsap.to(btn, {
              xPercent: -50 + xPercent,
              yPercent: -50,
              y: yOffset,
              rotation: rot,
              scale,
              zIndex,
              opacity,
              duration: dur,
              ease: 'power3.out',
            });
          });
        };

        layoutShowcase(false);
        ssButtons.forEach((btn, i) => {
          btn.addEventListener('click', () => {
            ssActive = i;
            layoutShowcase(true);
          });
        });
      }


      // 11. Just Shipped Diagonal 3D Perspective Deck
      const jsRoot = document.getElementById('anm-just-shipped');
      if (jsRoot) {
        const jsCards = jsRoot.querySelectorAll<HTMLAnchorElement>('a[href^="/animations/"]');
        const jsPrev = jsRoot.querySelector<HTMLButtonElement>('button[aria-label="Previous"]');
        const jsNext = jsRoot.querySelector<HTMLButtonElement>('button[aria-label="Next"]');
        let jsActive = 0;

        const layoutJustShipped = (animate = true) => {
          const total = jsCards.length;
          const dur = animate ? 0.55 : 0;
          jsCards.forEach((card, i) => {
            let offset = i - jsActive;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOff = Math.abs(offset);
            const xPercent = -50 + offset * 28;
            const yPercent = -50 + offset * 4;
            const scale = Math.max(0.68, 1 - absOff * 0.08);
            const zIndex = 30 - absOff;
            const opacity = absOff > 4 ? 0 : Math.max(0.2, 1 - absOff * 0.16);

            gsap.to(card, {
              xPercent,
              yPercent,
              scale,
              zIndex,
              opacity,
              duration: dur,
              ease: 'power3.out',
            });
          });
        };

        layoutJustShipped(false);
        jsPrev?.addEventListener('click', () => {
          jsActive = (jsActive - 1 + jsCards.length) % jsCards.length;
          layoutJustShipped(true);
        });
        jsNext?.addEventListener('click', () => {
          jsActive = (jsActive + 1) % jsCards.length;
          layoutJustShipped(true);
        });

        let jsDragX = 0;
        let jsDragging = false;
        jsRoot.addEventListener('pointerdown', (e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          jsDragging = true;
          jsDragX = e.clientX;
        });
        window.addEventListener('pointerup', (e) => {
          if (!jsDragging) return;
          jsDragging = false;
          const dx = e.clientX - jsDragX;
          if (Math.abs(dx) > 35) {
            jsActive = (jsActive + (dx < 0 ? 1 : -1) + jsCards.length) % jsCards.length;
            layoutJustShipped(true);
          }
        });

        let jsWheelLock = false;
        jsRoot.addEventListener('wheel', (e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
            e.preventDefault();
            if (jsWheelLock) return;
            jsWheelLock = true;
            jsActive = (jsActive + (e.deltaX > 0 ? 1 : -1) + jsCards.length) % jsCards.length;
            layoutJustShipped(true);
            setTimeout(() => { jsWheelLock = false; }, 220);
          }
        }, { passive: false });

        jsCards.forEach((card, i) => {
          card.addEventListener('click', (e) => {
            if (i !== jsActive) {
              e.preventDefault();
              jsActive = i;
              layoutJustShipped(true);
            }
          });
        });
      }

    });

    return () => {
      if (globeRafId) cancelAnimationFrame(globeRafId);
      ctx.revert();
    };
  }, []);

  return null;
}
