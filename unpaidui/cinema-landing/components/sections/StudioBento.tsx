"use client";

const STUDIO_CARDS = [
  {
    title: "Projection 4K HDR",
    desc: "Streaming haute fidélité sans artefacts de compression, calibré pour les écrans OLED et vidéoprojecteurs de salon.",
    pill1: "Dolby Vision",
    pill2: "Débit 80 Mbps",
  },
  {
    title: "Tournage & Caméras",
    desc: "Accompagnement complet des réalisateurs : repérages, parc optiques anamorphiques et direction de la photographie.",
    pill1: "ARRI Alexa 35",
    pill2: "Pellicule 35mm",
  },
  {
    title: "Étalonnage & Son",
    desc: "Laboratoire d'étalonnage DaVinci Resolve et auditorium de mixage spatialisé pour sublimer l'atmosphère de chaque plan.",
    pill1: "Dolby Atmos",
    pill2: "DCP Cinéma",
  },
  {
    title: "Festivals & Sortie",
    desc: "Stratégie de soumission aux grands festivals internationaux et distribution sélective en salles et en ligne.",
    pill1: "Cannes / Sundance",
    pill2: "Export Mondial",
  },
];

export function StudioBento() {
  return (
    <section
      id="studio"
      data-theme="dark"
      className="bg-background py-64 text-foreground lg:py-160 border-b border-foreground/10"
    >
      <div className="v2-container">
        <div className="mb-48">
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 400,
              fontSize: "clamp(2.6rem, 5.2vw, 4.6rem)",
              lineHeight: 0.96,
              letterSpacing: "-0.025em",
            }}
            className="text-foreground m-0 mb-8"
          >
            Des outils conçus pour ce que
          </h2>
          <div className="flex flex-wrap items-start justify-between gap-24">
            <p className="text-body text-foreground-muted max-w-[460px] mt-8">
              Un bon scénario ne suffit plus, il mérite une mise en scène lumineuse et une diffusion à la hauteur de son émotion.
            </p>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(2.6rem, 5.2vw, 4.6rem)",
                lineHeight: 0.96,
              }}
              className="text-brand m-0"
            >
              vous voulez projeter
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-stretch">
          <div className="relative rounded-[26px] overflow-hidden min-h-[480px] bg-[#070707] border border-foreground/10 flex items-end p-28">
            <img
              src="/media/9.webp"
              alt="Nocturne Studio"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.08) 35%, rgba(0,0,0,0.88) 100%)",
              }}
            />
            <a
              href="#pricing"
              className="relative z-10 inline-flex items-center gap-8 px-20 py-12 rounded-full bg-brand text-[#000000] text-body-sm font-semibold no-underline"
            >
              Soumettre un film &rarr;
            </a>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-20">
            {STUDIO_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-[#070707] rounded-[26px] p-28 border border-foreground/10 flex flex-col justify-between min-h-[230px]"
              >
                <div>
                  <h3 className="text-h4 font-medium text-foreground mb-12">
                    {card.title}
                  </h3>
                  <p className="text-body-sm text-foreground-muted mb-24">
                    {card.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-8">
                  {[card.pill1, card.pill2].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center bg-[#0d0d0d] border border-foreground/10 rounded-full px-14 py-6 text-body-sm text-foreground-reading"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
