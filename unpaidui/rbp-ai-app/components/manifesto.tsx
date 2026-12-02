"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/motion";

const TEXT =
  "Almost real is not real. Cortex was built for the last one percent — pores, grain, the way light falls off a face. It renders thousands of frames and reviews every single one. You only ever see the keepers.";

const WORDS = TEXT.split(" ");

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.3"],
  });

  return (
    <section
      aria-label="The Cortex standard"
      className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 sm:py-40 lg:px-10"
    >
      <p
        ref={ref}
        className="text-foreground max-w-4xl text-[clamp(26px,4.2vw,52px)] leading-[1.18] font-medium tracking-tight"
      >
        {reduced
          ? TEXT
          : WORDS.map((word, idx) => {
              const start = idx / WORDS.length;
              const end = start + 1 / WORDS.length;
              return (
                <Word key={`${word}-${idx}`} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              );
            })}
      </p>
    </section>
  );
}
