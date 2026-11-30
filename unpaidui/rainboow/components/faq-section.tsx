"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { gsap } from "gsap";

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    id: "01",
    q: "Avec qui travaillez-vous le mieux ?",
    a: "Avec les startups et entreprises en croissance qui ont besoin d'une équipe design senior sans recruter en interne : SaaS, IA, Web3, applications mobiles ou services en ligne. En général, nos clients ont déjà un produit, une levée ou un vrai enjeu business derrière leur marque, leur site ou leur application.",
  },
  {
    id: "02",
    q: "Concrètement, sur quoi pouvez-vous nous aider ?",
    a: "Branding, site internet, landing pages, Product Design et UX/UI, design system et intégration Webflow. On intervient souvent quand votre image ou votre site ne reflète plus l'ambition de votre entreprise, ou quand vous avez besoin d'une seule équipe pour passer de l'idée au lancement.",
  },
  {
    id: "03",
    q: "Êtes-vous une agence de design ou de développement ?",
    a: "Les deux. Notre cœur de métier est le design (stratégie, branding, UX/UI, Product Design), et nous développons nous-mêmes les sites sur Webflow. Certains clients nous confient uniquement le design, d'autres tout le projet, de la réflexion à la mise en ligne.",
  },
  {
    id: "04",
    q: "Pouvez-vous nous accompagner sur un produit qui part de zéro ?",
    a: "Oui. On vous aide à cadrer le projet, définir les parcours utilisateurs, concevoir l'expérience puis livrer des maquettes prêtes pour le développement. Selon votre organisation, on porte le projet de bout en bout ou on s'intègre à votre équipe produit existante.",
  },
  {
    id: "05",
    q: "Combien coûte une collaboration avec Rainboow ?",
    a: "Nos prix principaux sont publics : landing page dès 1 500 € HT, identité de marque dès 2 000 € HT, site internet dès 3 000 € HT et Design Partner dès 3 500 € HT par mois. Le reste est chiffré après un premier échange, et le prix est fixé avant de commencer.",
  },
  {
    id: "06",
    q: "Dans quels délais pouvez-vous démarrer ?",
    a: "Rapidement. Lors du premier appel, on fait le point sur votre calendrier et on vous propose une date de démarrage concrète. Si le projet est urgent, dites-le nous dès le départ et on s'organise en conséquence.",
  },
  {
    id: "07",
    q: "Comment travaille-t-on ensemble au quotidien ?",
    a: "On adapte le rythme à votre projet. En général : un point hebdomadaire, des mises à jour régulières et des cycles de validation clairs. Sur les projets plus intenses, on augmente la cadence pour que les décisions se prennent vite. À tout moment, vous savez ce qui avance, ce qui est prêt à valider et ce qui arrive ensuite.",
  },
  {
    id: "08",
    q: "Pouvez-vous collaborer avec notre équipe interne ?",
    a: "Oui, c'est même fréquent. On travaille main dans la main avec les fondateurs, product managers, marketeurs, designers et développeurs. On peut piloter le design en autonomie, renforcer votre équipe ou accompagner vos développeurs sur l'intégration.",
  },
  {
    id: "09",
    q: "Pouvez-vous renforcer l'accompagnement si le projet grandit ?",
    a: "Oui. Si le périmètre évolue, on ajuste l'équipe et le niveau d'accompagnement : lancement produit, levée de fonds, refonte de site ou roadmap plus ambitieuse. Certains clients travaillent avec nous depuis plusieurs années.",
  },
  {
    id: "10",
    q: "Pourquoi passer par Rainboow plutôt que recruter en interne ?",
    a: "Recruter prend du temps, coûte cher et demande du management. Un freelance est idéal pour une mission ponctuelle, mais rarement pour couvrir à la fois stratégie, branding, produit et site. Avec Rainboow, vous avez une équipe senior responsable du résultat, sans avoir à recruter chaque profil.",
  },
];

function FaqItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ansRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    const el = ansRef.current;
    if (!el) return;

    if (!initializedRef.current) {
      gsap.set(el, { height: 0, opacity: 0 });
      initializedRef.current = true;
      return;
    }

    if (tweenRef.current) tweenRef.current.kill();

    if (isOpen) {
      tweenRef.current = gsap.to(el, {
        height: "auto",
        opacity: 1,
        duration: 0.5,
        ease: "power3.inOut",
      });
    } else {
      tweenRef.current = gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.42,
        ease: "power3.inOut",
      });
    }
  }, [isOpen]);

  return (
    <div className={`qa${isOpen ? " open" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="i micro text-sm font-bold opacity-45">{item.id}</span>
        <span className="q">{item.q}</span>
        <span className="pm" aria-hidden="true" />
      </button>

      <div ref={ansRef} className="ans" style={{ overflow: "hidden" }}>
        <p>{item.a}</p>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = useCallback((idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  }, []);

  return (
    <section className="sec on-dark bg-black text-[#f4f0ea] relative z-10" id="faq" data-bg="#000000">
      <div className="wrap" style={{ maxWidth: 1000 }}>
        <span className="label micro rv text-center block">
          (Encore des questions ?)
        </span>
        <h2 className="big rv text-center" style={{ marginBottom: "clamp(60px,8vw,120px)" }}>
          Les questions fréquentes
        </h2>

        <div className="faq" id="faq-home">
          {faqs.map((f, idx) => (
            <FaqItem
              key={f.id}
              item={f}
              isOpen={openIdx === idx}
              onToggle={() => toggle(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
