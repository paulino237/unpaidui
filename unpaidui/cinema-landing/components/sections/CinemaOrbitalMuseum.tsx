"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface OrbitalFrame {
  src: string;
  alt: string;
  depth: number;
  style: React.CSSProperties;
}

const ORBITAL_FRAMES: OrbitalFrame[] = [
  {
    src: "/media/2.webp",
    alt: "Photogramme I",
    depth: 1.35,
    style: {
      top: "-6%",
      left: "4%",
      width: "clamp(150px, 16vw, 230px)",
      aspectRatio: "3 / 4",
      transform: "rotate(-34deg) perspective(900px) rotateY(14deg)",
    },
  },
  {
    src: "/media/4.webp",
    alt: "Photogramme II",
    depth: 1.35,
    style: {
      top: "-6%",
      right: "4%",
      width: "clamp(150px, 16vw, 230px)",
      aspectRatio: "3 / 4",
      transform: "rotate(34deg) perspective(900px) rotateY(-14deg)",
    },
  },
  {
    src: "/media/6.webp",
    alt: "Photogramme III",
    depth: 1.4,
    style: {
      bottom: "-8%",
      left: "4%",
      width: "clamp(150px, 16vw, 230px)",
      aspectRatio: "3 / 4",
      transform: "rotate(34deg) perspective(900px) rotateY(14deg)",
    },
  },
  {
    src: "/media/8.webp",
    alt: "Photogramme IV",
    depth: 1.4,
    style: {
      bottom: "-8%",
      right: "4%",
      width: "clamp(150px, 16vw, 230px)",
      aspectRatio: "3 / 4",
      transform: "rotate(-34deg) perspective(900px) rotateY(-14deg)",
    },
  },
  {
    src: "/media/1.webp",
    alt: "Photogramme V",
    depth: 1.2,
    style: {
      top: "50%",
      left: "-3%",
      width: "clamp(150px, 15vw, 220px)",
      aspectRatio: "3 / 4",
      transform: "translateY(-50%) perspective(800px) rotateY(28deg)",
    },
  },
  {
    src: "/media/9.webp",
    alt: "Photogramme VI",
    depth: 1.2,
    style: {
      top: "50%",
      right: "-3%",
      width: "clamp(150px, 15vw, 220px)",
      aspectRatio: "3 / 4",
      transform: "translateY(-50%) perspective(800px) rotateY(-28deg)",
    },
  },
  {
    src: "/media/3.webp",
    alt: "Photogramme VII",
    depth: 0.75,
    style: {
      top: "8%",
      left: "29%",
      width: "clamp(100px, 9.5vw, 145px)",
      aspectRatio: "3 / 4",
      transform: "rotate(18deg) perspective(800px) rotateX(12deg)",
    },
  },
  {
    src: "/media/5.webp",
    alt: "Photogramme VIII",
    depth: 0.65,
    style: {
      top: "7%",
      left: "50%",
      width: "clamp(96px, 9vw, 138px)",
      aspectRatio: "3 / 4",
      transform: "translateX(-50%) perspective(800px) rotateX(18deg)",
    },
  },
  {
    src: "/media/7.webp",
    alt: "Photogramme IX",
    depth: 0.75,
    style: {
      top: "8%",
      right: "29%",
      width: "clamp(100px, 9.5vw, 145px)",
      aspectRatio: "3 / 4",
      transform: "rotate(-18deg) perspective(800px) rotateX(12deg)",
    },
  },
  {
    src: "/media/5.webp",
    alt: "Photogramme X",
    depth: 0.7,
    style: {
      top: "50%",
      left: "23%",
      width: "clamp(105px, 9.8vw, 150px)",
      aspectRatio: "3 / 4",
      transform: "translateY(-50%) perspective(800px) rotateY(26deg)",
    },
  },
  {
    src: "/media/7.webp",
    alt: "Photogramme XI",
    depth: 0.7,
    style: {
      top: "50%",
      right: "23%",
      width: "clamp(105px, 9.8vw, 150px)",
      aspectRatio: "3 / 4",
      transform: "translateY(-50%) perspective(800px) rotateY(-26deg)",
    },
  },
  {
    src: "/media/2.webp",
    alt: "Photogramme XII",
    depth: 0.8,
    style: {
      bottom: "8%",
      left: "29%",
      width: "clamp(100px, 9.5vw, 145px)",
      aspectRatio: "3 / 4",
      transform: "rotate(-16deg) perspective(800px) rotateX(-12deg)",
    },
  },
  {
    src: "/media/4.webp",
    alt: "Photogramme XIII",
    depth: 0.65,
    style: {
      bottom: "7%",
      left: "50%",
      width: "clamp(96px, 9vw, 138px)",
      aspectRatio: "3 / 4",
      transform: "translateX(-50%) perspective(800px) rotateX(-18deg)",
    },
  },
  {
    src: "/media/6.webp",
    alt: "Photogramme XIV",
    depth: 0.8,
    style: {
      bottom: "8%",
      right: "29%",
      width: "clamp(100px, 9.5vw, 145px)",
      aspectRatio: "3 / 4",
      transform: "rotate(16deg) perspective(800px) rotateX(-12deg)",
    },
  },
];

export function CinemaOrbitalMuseum() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const stageEl = el.querySelector<HTMLElement>("[data-orbital-stage]");
    const quickX = stageEl ? gsap.quickTo(stageEl, "x", { duration: 0.9, ease: "power3.out" }) : null;
    const quickY = stageEl ? gsap.quickTo(stageEl, "y", { duration: 0.9, ease: "power3.out" }) : null;

    const ctx = gsap.context(() => {
      // Dramatic burst-from-center entrance
      gsap.fromTo(
        "[data-orbital-frame]",
        { scale: 0.55, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.15,
          stagger: { each: 0.035, from: "center" },
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Center title & CTA reveal
      gsap.fromTo(
        "[data-orbital-center]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Depth-based vertical scroll parallax
      const frames = gsap.utils.toArray<HTMLElement>("[data-orbital-frame]");
      frames.forEach((frame, i) => {
        const depth = ORBITAL_FRAMES[i]?.depth ?? 1;
        gsap.to(frame, {
          marginTop: `${(depth - 1) * -60}px`,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      });

      // Ambient levitation
      gsap.to("[data-orbital-img]", {
        y: "+=8",
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.2, from: "random" },
        ease: "sine.inOut",
      });
    }, el);

    const onMove = (e: MouseEvent) => {
      if (!quickX || !quickY) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      quickX(nx * -34);
      quickY(ny * -22);
    };

    el.addEventListener("mousemove", onMove);
    return () => {
      el.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="orbital-museum"
      data-theme="dark"
      className="relative flex items-center justify-center overflow-hidden text-white"
      style={{
        backgroundColor: "#000000",
        minHeight: "94svh",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Orbital 3D gallery stage */}
      <div
        data-orbital-stage
        className="pointer-events-none absolute inset-0 select-none will-change-transform"
      >
        {ORBITAL_FRAMES.map((frame, index) => (
          <div
            key={index}
            data-orbital-frame
            className="absolute overflow-hidden bg-[#050506] will-change-transform"
            style={{
              ...frame.style,
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 24px 48px rgba(0, 0, 0, 0.85)",
            }}
          >
            <img
              data-orbital-img
              src={frame.src}
              alt={frame.alt}
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        ))}
      </div>

      {/* Subtle radial pure black backdrop behind center text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.22) 34%, transparent 62%)",
        }}
      />

      {/* Centered editorial headline + dark pill CTA */}
      <div className="relative z-10 flex flex-col items-center px-24 text-center">
        <h2
          data-orbital-center
          className="font-normal text-white"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(2.8rem, 5.4vw, 4.75rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
          }}
        >
          Explorer l’Archive
        </h2>

        <a
          data-orbital-center
          href="#catalogue"
          className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/20 text-[15px] font-medium text-white transition-transform duration-200 hover:scale-[0.97]"
          style={{
            marginTop: "20px",
            height: "46px",
            paddingLeft: "28px",
            paddingRight: "28px",
            background: "linear-gradient(180deg, #1b1e28 0%, #070709 100%)",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.8)",
          }}
        >
          Ouvrir la salle
        </a>
      </div>
    </section>
  );
}
