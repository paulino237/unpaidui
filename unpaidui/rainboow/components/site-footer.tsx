"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SiteFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLImageElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    gsap.set(wordmark, { y: 80, opacity: 0 });

    gsap.to(wordmark, {
      y: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: footer,
        start: "top 80%",
        end: "bottom bottom",
        scrub: 1,
      },
    });
  }, []);

  return (
    <footer
      ref={footerRef}
      className="foot"
      data-bg="#f1ede6"
      style={{
        background: "#f1ede6",
        borderRadius: "48px 48px 0 0",
        marginTop: "-48px",
        position: "relative",
        zIndex: 10,
        overflow: "hidden",
        paddingTop: "clamp(60px,8vw,120px)",
        paddingBottom: 0,
      }}
    >
      <div ref={wrapRef} className="wrap">
        {/* Trust badges row */}
        <div className="trust-b rv" style={{ marginBottom: "clamp(48px,6vw,80px)" }}>
          <a
            href="https://www.sortlist.be/fr/agency/rainboow"
            target="_blank"
            rel="noopener noreferrer"
            className="tb-sortlist"
          >
            <img src="/img/badges/sortlist.png" alt="Sortlist" />
            <span className="t-score">
              <svg viewBox="0 0 15 15" aria-hidden="true">
                <path d="M7.5 1 9.3 6h5.2l-4.2 3.1 1.6 5-4.4-3.2L3.1 14.1l1.6-5L.5 6h5.2z" />
              </svg>
              <b>4.9</b>
              <span>/ 5</span>
            </span>
          </a>
          <a
            href="https://finsweet.com/client-first/certification/certified-experts/cf-00461"
            target="_blank"
            rel="noopener noreferrer"
            className="tb-cf"
          >
            <img src="/img/badges/client-first.svg" alt="Finsweet Client-First" style={{ height: 26 }} />
          </a>
        </div>

        <nav className="foot-cols rv" aria-label="Plan du site">
          <div>
            <p className="micro">Design</p>
            <ul>
              <li><Link href="#services">Product Design</Link></li>
              <li><Link href="#services">App mobile</Link></li>
              <li><Link href="#services">Site internet</Link></li>
              <li><Link href="#services">Landing page</Link></li>
              <li><Link href="#services">Identité de marque</Link></li>
              <li><Link href="#services">Pitch deck</Link></li>
            </ul>
          </div>

          <div>
            <p className="micro">Développement</p>
            <ul>
              <li><Link href="#services">Webflow</Link></li>
              <li><Link href="#services">WordPress</Link></li>
              <li><Link href="#services">CMS headless</Link></li>
            </ul>
          </div>

          <div>
            <p className="micro">Croissance</p>
            <ul>
              <li><Link href="#services">SEO</Link></li>
              <li><Link href="#services">GEO</Link></li>
              <li><Link href="#services">Audit SEO</Link></li>
              <li><Link href="#services">CRO</Link></li>
            </ul>
          </div>

          <div>
            <p className="micro">Rainboow</p>
            <ul>
              <li><Link href="#realisations">Projets</Link></li>
              <li><Link href="#offre">Tarifs</Link></li>
              <li><Link href="#manifeste">À propos</Link></li>
              <li><Link href="#faq">Blog</Link></li>
            </ul>
          </div>
        </nav>

        <div className="bar micro rv">
          <span>Commandez votre licorne · © 2026 Rainboow</span>
          <nav>
            <Link href="/">Accueil</Link>
            <a
              href="https://cal.com/rainboow/30min"
              target="_blank"
              rel="noopener noreferrer"
            >
              Prendre rendez-vous
            </a>
            <Link href="/">Mentions légales</Link>
          </nav>
        </div>
      </div>

      <img
        ref={wordmarkRef}
        className="wordmark"
        src="/img/footer-logo.svg"
        alt="Rainboow"
        style={{ display: "block" }}
      />
    </footer>
  );
}
