"use client";

import { useState } from "react";

export function Showcase3DSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="NuxCIne-Home" className="nuxcine-home">
      <div
        className="popup-wrapper"
        style={{ display: modalOpen ? "flex" : "none" }}
      >
        <div className="popup-inner">
          <div
            className="popup-close"
            role="button"
            tabIndex={0}
            aria-label="Fermer la vidéo"
            onClick={() => setModalOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setModalOpen(false);
              }
            }}
          >
            <div className="popup-close-icon w-embed">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 14 14">
                <path
                  d="m1.61.21.1.08L7 5.6l5.3-5.3a1 1 0 0 1 1.49 1.32l-.08.1L8.4 7l5.3 5.3a1 1 0 0 1-1.32 1.49l-.1-.08L7 8.4l-5.3 5.3a1 1 0 0 1-1.49-1.32l.08-.1L5.6 7 .29 1.7A1 1 0 0 1 1.61.22Z"
                  fill="currentColor"
                  fillRule="nonzero"
                />
              </svg>
            </div>
          </div>
          <div className="popup-content-wrapper video">
            <div className="popup-content has-video">
              <div className="popup-video w-embed w-iframe">
                {modalOpen && (
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube-nocookie.com/embed/EAUrYOBbTqM?autoplay=1"
                    title="Lecteur vidéo YouTube"
                    frameBorder="0"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
          <div className="popup-background" onClick={() => setModalOpen(false)} />
        </div>
      </div>

      <div data-w-id="406f32ac-43f9-f4d0-049d-e967272e7fc7" className="section-3d-scroll">
        <div className="_3d-stage-sticky">
          <div className="_3d-intro-wrapper">
            <div className="container-7">
              <div className="who-we-are-wrapper">
                <div className="photo-animation-flex">
                  <div className="w-layout-blockcontainer container w-container">
                    <div className="wrapper vertical-flex-center">
                      <div className="about-events-block">
                        <div className="heading-and-badge-wrapper">
                          <h2 className="h2">À propos de nous</h2>
                          <div className="heading-badge">
                            <div className="medium-s-uppercase yellow">La créativité, une obligation</div>
                          </div>
                        </div>
                        <div className="about-events-content">
                          <div className="regular-xxl color-grey-60">
                            Avec plus de <span className="text-span-20" data-nx-count="479">479</span> projets réussis et une satisfaction client de{" "}
                            <span className="text-span-22" data-nx-count="98" data-nx-suffix="%">98%</span> parmi{" "}
                            <span className="text-span-21" data-nx-count="156">156</span> entreprises, notre agence transforme vos visions en succès. Rejoignez ceux qui ont choisi l&apos;excellence.
                          </div>
                          <a href="https://www.nuxcine.com/contact-us.html" className="button primary primary-accent w-inline-block">
                            <div className="medium-m-uppercase">travaillons ensemble !</div>
                            <div className="button-icon-wrapper primary-accent-icon">
                              <img src="/images/Arrow-Right-Up_2.svg" loading="lazy" alt="" className="icon-size-16" />
                            </div>
                          </a>
                        </div>
                        <img src="/images/about-events-shape-1.svg" loading="lazy" data-w-id="4c5e1c0b-b491-311d-711d-bcede33598e2" alt="" className="about-events-shape-1" />
                        <img src="/images/about-events-shape-2.svg" loading="lazy" data-w-id="1740926b-0e61-edc0-71ba-03ab9f6480d4" alt="" className="about-events-shape-2" />
                        <img src="/images/about-events-shape-3.svg" loading="lazy" data-w-id="eb3b1135-2916-5653-9b68-92fc1ae2762e" alt="" className="about-events-shape-3" />
                        <img src="/images/about-events-shape-4.svg" loading="lazy" data-w-id="c97aed93-7db1-1edd-af22-7ede1bacb208" alt="" className="about-events-shape-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="_3d-stage-wrapper">
            <div className="_3d-stage-inner">
              <div className="_3d-hand-wrapper">
                <div className="_3d-hand-inner">
                  <div className="_3d-hand-image-wrapper _1">
                    <img
                      sizes="100vw"
                      srcSet="/images/hand-1-min-p-500.avif 500w, /images/hand-1-min-p-800.avif 800w, /images/hand-1-min-p-1080.avif 1080w, /images/hand-1-min.avif 1500w"
                      alt="Main sculptée cassée avec des fissures dorées visibles sur un fond noir."
                      src="/images/hand-1-min.avif"
                      loading="lazy"
                      className="_3d-hand-image"
                    />
                  </div>
                  <div className="_3d-hand-image-wrapper _2">
                    <img
                      sizes="100vw"
                      srcSet="/images/hand-3-min-p-500.avif 500w, /images/hand-3-min-p-800.avif 800w, /images/hand-3-min-p-1080.avif 1080w, /images/hand-3-min.avif 1500w"
                      alt="Main gauche tendue avec la paume vers le haut sur fond noir."
                      src="/images/hand-3-min.avif"
                      loading="lazy"
                      className="_3d-hand-image"
                    />
                  </div>
                  <div className="_3d-hand-image-wrapper _3">
                    <img
                      sizes="100vw"
                      srcSet="/images/hand-2-min-p-500.avif 500w, /images/hand-2-min-p-800.avif 800w, /images/hand-2-min-p-1080.avif 1080w, /images/hand-2-min.avif 1500w"
                      alt="Bras de statue cassé réparé avec la technique japonaise kintsugi dorée."
                      src="/images/hand-2-min.avif"
                      loading="lazy"
                      className="_3d-hand-image"
                    />
                  </div>
                  <div className="_3d-hand-image-wrapper _4">
                    <img
                      sizes="100vw"
                      srcSet="/images/hand-4-min-p-500.avif 500w, /images/hand-4-min-p-800.avif 800w, /images/hand-4-min-p-1080.avif 1080w, /images/hand-4-min.avif 1500w"
                      alt="Une main blanche fissurée avec des lignes dorées brillant entre les fissures."
                      src="/images/hand-4-min.avif"
                      loading="lazy"
                      className="_3d-hand-image"
                    />
                  </div>
                  <div className="_3d-hand-image-wrapper _5">
                    <img
                      sizes="100vw"
                      srcSet="/images/hand-5-min-p-500.avif 500w, /images/hand-5-min-p-800.avif 800w, /images/hand-5-min-p-1080.avif 1080w, /images/hand-5-min.avif 1500w"
                      alt="Main droite translucide en position de prière, fond noir."
                      src="/images/hand-5-min.avif"
                      loading="lazy"
                      className="_3d-hand-image"
                    />
                  </div>
                  <div className="_3d-hand-image-shadow" />
                </div>
              </div>
              <div className="_3d-content-wrapper">
                <div className="_3d-stage-title-wrapper _1">
                  <div className="_3d-stage-title">NUXCINE </div>
                </div>
                <div className="_3d-stage-title-wrapper _2">
                  <div className="_3d-stage-title">Agency</div>
                </div>
              </div>
              <div className="_3d-brand-wrapper hide">
                <div
                  className="_3d-brand-lottie"
                  data-w-id="406f32ac-43f9-f4d0-049d-e967272e7ff7"
                  data-animation-type="lottie"
                  data-src="/lottie/63714a983e974166b2021e85_125597-running.json"
                  data-loop="1"
                  data-direction="1"
                  data-autoplay="1"
                  data-is-ix2-target="0"
                  data-renderer="svg"
                  data-default-duration="1"
                  data-duration="0"
                  data-loading="eager"
                />
              </div>
              <div className="_3d-subline-wrapper">
                <div className="_3d-subline-text custommagnioltext">
                  Magniol Noubi
                  <br />
                </div>
              </div>
              <div className="_3d-showreel-wrapper">
                <button
                  type="button"
                  className="button primary primary-black w-inline-block"
                  onClick={() => setModalOpen(true)}
                >
                  <div className="medium-m-uppercase">Notre histoire commence ici</div>
                  <div className="button-icon-wrapper primary-black-icon">
                    <img src="/images/Arrow-Right-Up.svg" loading="lazy" alt="" className="icon-size-16" />
                  </div>
                </button>
              </div>
              <div className="_3d-preview-background-glare" />
              <div className="_3d-preview-background" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
