"use client";

import { useRef } from "react";
import { Aperture, Clapperboard, Film, Hash, Share2, Webhook } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { SectionHeading } from "@/components/section-heading";

type IconRenderer = (props: { className?: string }) => React.ReactNode;

const InstagramSvg: IconRenderer = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeSvg: IconRenderer = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const FigmaSvg: IconRenderer = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
  </svg>
);

const DribbbleSvg: IconRenderer = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
    <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
    <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
  </svg>
);

const FramerSvg: IconRenderer = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 16V9h14V2H5l14 14h-7m-7 0 7 7v-7m-7 0h7" />
  </svg>
);

const LinkedinSvg: IconRenderer = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface IntegrationItem {
  name: string;
  blurb: string;
  renderIcon: IconRenderer;
}

const ROW_ONE: IntegrationItem[] = [
  { name: "Instagram", blurb: "Reels-ready", renderIcon: InstagramSvg },
  { name: "YouTube", blurb: "Straight to Shorts", renderIcon: YoutubeSvg },
  {
    name: "X",
    blurb: "Auto-post",
    renderIcon: ({ className }) => <Share2 className={className} strokeWidth={1.75} aria-hidden="true" />,
  },
  { name: "Figma", blurb: "Into your frames", renderIcon: FigmaSvg },
  {
    name: "Slack",
    blurb: "Share to channels",
    renderIcon: ({ className }) => <Hash className={className} strokeWidth={1.75} aria-hidden="true" />,
  },
  { name: "Dribbble", blurb: "Portfolio shots", renderIcon: DribbbleSvg },
];

const ROW_TWO: IntegrationItem[] = [
  {
    name: "Lightroom",
    blurb: "Edit roundtrip",
    renderIcon: ({ className }) => <Aperture className={className} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    name: "Premiere",
    blurb: "Timeline-ready",
    renderIcon: ({ className }) => <Film className={className} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    name: "Final Cut",
    blurb: "XML export",
    renderIcon: ({ className }) => <Clapperboard className={className} strokeWidth={1.75} aria-hidden="true" />,
  },
  { name: "Framer", blurb: "Embed live", renderIcon: FramerSvg },
  { name: "LinkedIn", blurb: "Native posts", renderIcon: LinkedinSvg },
  {
    name: "Webhooks",
    blurb: "Anything custom",
    renderIcon: ({ className }) => <Webhook className={className} strokeWidth={1.75} aria-hidden="true" />,
  },
];

function IntegrationPill({ integration }: { integration: IntegrationItem }) {
  return (
    <div className="border-border bg-background flex shrink-0 items-center gap-2.5 rounded-full border py-3.5 pr-5 pl-4 whitespace-nowrap">
      {integration.renderIcon({ className: "text-foreground size-4" })}
      <span className="text-foreground text-sm font-medium">{integration.name}</span>
      <span className="text-muted-foreground text-xs">{integration.blurb}</span>
    </div>
  );
}

function IntegrationRow({
  items,
  x,
}: {
  items: IntegrationItem[];
  x?: MotionValue<number>;
}) {
  return (
    <div className="flex justify-center">
      <motion.div {...(x ? { style: { x } } : {})} className="flex w-max gap-3">
        {items.map((item) => (
          <IntegrationPill key={item.name} integration={item} />
        ))}
        <div aria-hidden="true" className="flex gap-3">
          {items.map((item) => (
            <IntegrationPill key={`copy-${item.name}`} integration={item} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Integrations() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x1 = useTransform(scrollYProgress, [0, 1], [-160, 160]);
  const x2 = useTransform(scrollYProgress, [0, 1], [160, -160]);

  return (
    <section ref={ref} id="integrations" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          align="center"
          title="Lands where you publish"
          description="Keepers route straight from your camera roll into the apps you post, pitch, and cut in. No export dance."
        />
      </div>
      <div className="mt-14 flex flex-col gap-3">
        <IntegrationRow items={ROW_ONE} x={reduced ? undefined : x1} />
        <IntegrationRow items={ROW_TWO} x={reduced ? undefined : x2} />
      </div>
    </section>
  );
}
