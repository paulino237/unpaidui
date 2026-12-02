"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { SectionHeading } from "@/components/section-heading";

interface Shot {
  src: string;
  prompt: string;
}

const ROW_TOP: Shot[] = [
  {
    src: "https://images.unsplash.com/photo-1779881718722-5e7fa09fad7f?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "portrait, 85mm, tungsten spill, smoke",
  },
  {
    src: "https://images.unsplash.com/photo-1780150048191-2e1eefe95665?q=80&w=812&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "city crosswalk at dusk, slight motion blur",
  },
  {
    src: "https://images.unsplash.com/photo-1778051131564-192e359b601d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "north coast, 16mm, storm light",
  },
  {
    src: "https://images.unsplash.com/photo-1779465190086-021c2012bc4c?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "studio still, hard flash, chrome",
  },
  {
    src: "https://images.unsplash.com/photo-1779630541798-1f3d987aa440?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "desert highway, heat shimmer, 4pm",
  },
];

const ROW_BOTTOM: Shot[] = [
  {
    src: "https://images.unsplash.com/photo-1776715139438-c4b4076cc592?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "greenhouse interior, soft overcast",
  },
  {
    src: "https://images.unsplash.com/photo-1769968065389-60c3a887d14c?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "dancer mid-turn, strobe freeze",
  },
  {
    src: "https://images.unsplash.com/photo-1775668076243-1676696bf27e?q=80&w=778&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "alpine lake, dawn fog, drone wide",
  },
  {
    src: "https://images.unsplash.com/photo-1773698719619-51e67f93a39f?q=80&w=818&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "night market, neon reflections, rain",
  },
  {
    src: "https://images.unsplash.com/photo-1771153568007-92b0997828ae?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    prompt: "kitchen scene, window light, 50mm",
  },
];

function ShotCard({ shot }: { shot: Shot }) {
  return (
    <figure className="mr-5 w-[240px] shrink-0 sm:w-[300px]">
      <div className="overflow-hidden rounded-2xl">
        <Image
          src={shot.src}
          alt={`Generated frame: ${shot.prompt}`}
          width={600}
          height={800}
          unoptimized
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
        />
      </div>
      <figcaption className="text-muted-foreground mt-3 font-mono text-[11px] tracking-tight">
        &ldquo;{shot.prompt}&rdquo;
      </figcaption>
    </figure>
  );
}

function VelocityMarquee({ shots, direction }: { shots: Shot[]; direction: 1 | -1 }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(direction === 1 ? -10 : 0);
  const dirRef = useRef<number>(direction);
  const { scrollY } = useScroll();
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { damping: 50, stiffness: 400 });
  const velFactor = useTransform(smoothVel, [0, 1200], [0, 4], { clamp: false });

  const x = useTransform(baseX, (v) => {
    const span = 20;
    const min = -20;
    return `${((((v - min) % span) + span) % span) + min}%`;
  });

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const f = velFactor.get();
    if (f < 0) dirRef.current = -direction;
    else if (f > 0) dirRef.current = direction;
    const step = -(dirRef.current * ((delta / 1000) * 0.55) * (1 + Math.abs(f)));
    baseX.set(baseX.get() + step);
  });

  if (reduced) {
    return (
      <div className="overflow-x-auto px-5 sm:px-8 lg:px-10">
        <div className="flex w-max">
          {shots.map((shot) => (
            <ShotCard key={shot.src} shot={shot} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <motion.div style={{ x }} className="flex w-max">
        {Array.from({ length: 5 }, (_, copyIdx) =>
          shots.map((shot) => <ShotCard key={`${copyIdx}-${shot.src}`} shot={shot} />)
        )}
      </motion.div>
    </div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 overflow-hidden pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="Made with Cortex"
          description="Every frame below came out of the app, prompt included. Nothing retouched, nothing staged."
        />
      </div>
      <div className="mt-14 flex flex-col gap-10">
        <VelocityMarquee shots={ROW_TOP} direction={1} />
        <VelocityMarquee shots={ROW_BOTTOM} direction={-1} />
      </div>
    </section>
  );
}
