"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Catalogue", href: "#catalogue" },
  { label: "Montage", href: "#playground" },
  { label: "Studio", href: "#studio" },
  { label: "Tarifs", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="v2-container flex h-80 items-center justify-between gap-24">
        <a
          href="#"
          className="inline-flex items-center gap-10 text-white no-underline"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 22V6L12 16V6M16 22L24 6M16 14H24"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[14px] font-semibold tracking-[0.22em] uppercase">
            NOCTURNE
          </span>
        </a>

        <div className="flex items-center" style={{ gap: "28px" }}>
          <nav className="hidden items-center md:flex" style={{ gap: "24px" }}>
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className="group relative inline-flex h-20 items-center overflow-hidden text-[14px] font-medium text-white/85 transition-colors hover:text-white"
              >
                <span
                  style={{
                    display: "block",
                    transform: hovered === idx ? "translateY(-100%)" : "translateY(0)",
                    transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {link.label}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    display: "block",
                    transform: hovered === idx ? "translateY(-100%)" : "translateY(0)",
                    transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <a
            href="#pricing"
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white text-[14px] font-semibold text-black transition-transform duration-200 hover:scale-[0.97]"
            style={{ height: "40px", paddingLeft: "22px", paddingRight: "22px" }}
          >
            Pass Projection
          </a>
        </div>
      </div>
    </header>
  );
}
