"use client";

import { useState } from "react";

export function StickyNavigation() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky-navigation">
      {bannerVisible && (
        <div className="waves-bar-1">
          <div className="waves-content-bar-1">
            <div className="waves---paragraph-regular">
              <strong>Ton talent a sa place chez nous&nbsp;!</strong> Rejoins notre équipe.
            </div>
            <a href="https://www.nuxcine.com/career.html" className="waves-tag-bar-1 w-inline-block">
              <div>Postuler</div>
            </a>
          </div>
          <img
            src="/images/cancel.svg"
            loading="lazy"
            data-w-id="b5a3ff58-610d-1a6a-62a4-6d0a53ccfd67"
            alt="Fermer"
            className="waves-dismmiss-bar-1"
            onClick={() => setBannerVisible(false)}
          />
        </div>
      )}

      <div className="navbar">
        <a href="#top" aria-current="page" className="w-inline-block w--current">
          <img src="/images/ICON_BLACK.svg" loading="eager" width="110" alt="NuxCine" />
        </a>
        <div
          data-w-id="9c686628-c3f2-bc5f-0c4b-bc90bbba6e2d"
          className="hamburger"
          role="button"
          tabIndex={0}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setMenuOpen((prev) => !prev);
            }
          }}
        >
          <div className="menu-wrapper">
            <div className="line-wrapper">
              <div
                className="vertical-line-1"
                style={
                  menuOpen
                    ? { transform: "translateY(4px) rotate(45deg)" }
                    : undefined
                }
              />
              <div
                className="verical-line-2"
                style={
                  menuOpen
                    ? { transform: "translateY(-4px) rotate(-45deg)" }
                    : undefined
                }
              />
            </div>
          </div>
        </div>
        <nav className="nx-lang" aria-label="Langue / Language">
          <a href="#top" data-lang="fr" lang="fr" hrefLang="fr" aria-current="true">
            FR
          </a>
          <a href="https://www.nuxcine.com/en/index.html" data-lang="en" lang="en" hrefLang="en">
            EN
          </a>
        </nav>
      </div>

      <div className="menu" style={{ display: menuOpen ? "flex" : "none" }}>
        <div className="navigation-items">
          <a
            href="#qui-sommes-nous"
            data-w-id="9c686628-c3f2-bc5f-0c4b-bc90bbba6e41"
            className="navigation-link w-inline-block"
            onClick={() => setMenuOpen(false)}
          >
            <div className="navigation-number">01</div>
            <div className="navigation-text-wrapper">
              <div className="navigation-item-text-2">
                <strong>À propos</strong>
              </div>
              <div className="navigation-item-text">
                <strong>À propos</strong>
              </div>
            </div>
          </a>
          <a
            href="#upcoming-events"
            data-w-id="9c686628-c3f2-bc5f-0c4b-bc90bbba6e4d"
            className="navigation-link w-inline-block"
            onClick={() => setMenuOpen(false)}
          >
            <div className="navigation-number">02</div>
            <div className="navigation-text-wrapper">
              <div className="navigation-item-text-2">
                <strong>Réalisations</strong>
              </div>
              <div className="navigation-item-text">
                <strong>Réalisations</strong>
              </div>
            </div>
          </a>
          <a
            href="#Nos-services"
            data-w-id="9c686628-c3f2-bc5f-0c4b-bc90bbba6e59"
            className="navigation-link w-inline-block"
            onClick={() => setMenuOpen(false)}
          >
            <div className="navigation-number">03</div>
            <div className="navigation-text-wrapper">
              <div className="navigation-item-text-2">
                <strong>Services</strong>
              </div>
              <div className="navigation-item-text">
                <strong>Services</strong>
              </div>
            </div>
          </a>
          <a
            href="https://www.nuxcine.com/career.html"
            data-w-id="9c686628-c3f2-bc5f-0c4b-bc90bbba6e65"
            className="navigation-link w-inline-block"
          >
            <div className="navigation-number">04</div>
            <div className="navigation-text-wrapper">
              <div className="navigation-item-text-2">Rejoindre l’équipe</div>
              <div className="navigation-item-text">Rejoindre l’équipe</div>
            </div>
          </a>

          <div className="nx-menu-more" aria-label="Plus de pages">
            <a href="#qui-sommes-nous" onClick={() => setMenuOpen(false)}>À propos</a>
            <a href="https://www.nuxcine.com/contact-us.html">Contact</a>
            <a href="#highlights" onClick={() => setMenuOpen(false)}>Blogue</a>
            <a href="https://www.nuxcine.com/studio/home.html">NuxCine Studio</a>
            <a href="https://www.nuxcine.com/academy/accueil.html">NuxCine Academy</a>
            <a href="https://www.nuxcine.com/branding.html">Branding</a>
            <a href="https://www.nuxcine.com/hackathon/index.html">Hackathon</a>
          </div>

          <div className="nx-menu-social">
            <span>Suivez-nous</span>
            <div>
              <a href="https://www.behance.net/nuxcinenuxcine" target="_blank" rel="noopener" aria-label="NuxCine sur Behance">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.2 11.3c.9-.4 1.4-1.1 1.4-2.1C9.6 7.2 8.1 6.5 6.3 6.5H1v11h5.5c2 0 3.8-1 3.8-3.2 0-1.4-.7-2.5-2.1-3zM3.4 8.4h2.4c.9 0 1.6.3 1.6 1.2 0 .9-.6 1.2-1.5 1.2H3.4V8.4zm2.6 7.2H3.4v-3h2.7c1.1 0 1.8.5 1.8 1.6 0 1.1-.8 1.4-1.9 1.4zM15.6 7h4.8v1.2h-4.8zM18 9.3c-2.6 0-4.3 1.8-4.3 4.2 0 2.5 1.6 4.2 4.3 4.2 2 0 3.3-.9 3.9-2.8h-2c-.2.7-1 1.1-1.8 1.1-1.3 0-2-.8-2-2.1h5.9c.1-2.6-1.3-4.6-4-4.6zm-1.9 3.3c.1-1.1.8-1.7 1.8-1.7 1.1 0 1.6.6 1.8 1.7h-3.6z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/nuxcine" target="_blank" rel="noopener" aria-label="NuxCine sur Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
                </svg>
              </a>
              <a href="https://www.youtube.com/channel/UClfCe5V8i9NebbGqCEBYcxA" target="_blank" rel="noopener" aria-label="NuxCine sur YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                </svg>
              </a>
              <a href="https://www.facebook.com/Nuxcine" target="_blank" rel="noopener" aria-label="NuxCine sur Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 8V6.1c0-.9.2-1.4 1.6-1.4h1.9V1.3c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4V8H7.8v3.4h2.8v9.4H14v-9.4h2.9l.4-3.4H14z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="navigation-background" />
      </div>
    </div>
  );
}
