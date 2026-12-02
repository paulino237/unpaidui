"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { cn, InView, useReducedMotion } from "@/lib/motion";
import { SectionHeading } from "@/components/section-heading";

const FEATURES = [
  {
    title: "Trained on light",
    body: "Tuned for the physical stuff — skin, fabric, lens falloff, grain. Frames behave like they came out of a camera, not a model.",
    image:
      "https://images.unsplash.com/photo-1779881718722-5e7fa09fad7f?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Reviewed by people",
    body: "Every render passes a human review before it reaches you. Warped hands and melted text never make it to your library.",
    image:
      "https://images.unsplash.com/photo-1778051131564-192e359b601d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Photo and film",
    body: "Stills up to 4K and motion clips up to sixty seconds, from the same prompt. One idea, every format you post in.",
    image:
      "https://images.unsplash.com/photo-1779630541798-1f3d987aa440?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Phone-first",
    body: "Describe, generate, keep. The whole loop runs on your phone and lands straight in your camera roll at full resolution.",
    image:
      "https://images.unsplash.com/photo-1773698719619-51e67f93a39f?q=80&w=818&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const SPRING = { stiffness: 200, damping: 24, mass: 0.6 };

export function Features() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, SPRING);
  const springY = useSpring(mouseY, SPRING);
  const velocityX = useVelocity(springX);
  const rotateRaw = useTransform(velocityX, [-1200, 1200], [-8, 8]);
  const rotate = useSpring(rotateRaw, { stiffness: 260, damping: 30 });

  return (
    <section id="overview" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="Built for the last one percent"
          description="Most generators get you close. Cortex is engineered for the part that makes people stop scrolling and ask what camera you used."
        />
      </div>

      <div
        ref={containerRef}
        onMouseMove={
          reduced
            ? undefined
            : (e) => {
                const rect = containerRef.current?.getBoundingClientRect();
                if (rect) {
                  mouseX.set(e.clientX - rect.left);
                  mouseY.set(e.clientY - rect.top);
                }
              }
        }
        onMouseLeave={() => setActiveIdx(null)}
        className="border-border relative mt-16 border-t"
      >
        {FEATURES.map((item, idx) => (
          <InView key={item.title}>
            <div
              onMouseEnter={() => setActiveIdx(idx)}
              className="group border-border border-b"
            >
              <div className="mx-auto flex max-w-[1440px] items-center gap-5 px-5 py-8 sm:gap-8 sm:px-8 sm:py-12 lg:px-10">
                <span className="text-muted-foreground w-8 shrink-0 font-mono text-xs">
                  0{idx + 1}
                </span>
                <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                  <h3 className="text-foreground text-2xl font-medium tracking-tight transition-transform duration-500 ease-out sm:text-4xl lg:group-hover:translate-x-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground max-w-md text-sm leading-relaxed lg:max-w-xs">
                    {item.body}
                  </p>
                </div>
                <Image
                  src={item.image}
                  alt=""
                  width={128}
                  height={160}
                  unoptimized
                  className="h-20 w-16 shrink-0 rounded-xl object-cover lg:hidden"
                />
                <ArrowUpRight
                  className="text-foreground hidden size-6 shrink-0 -translate-x-2 opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100 lg:block"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </div>
          </InView>
        ))}

        {!reduced && (
          <motion.div
            style={{ x: springX, y: springY, rotate }}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
          >
            <motion.div
              initial={false}
              animate={{ opacity: activeIdx !== null ? 1 : 0, scale: activeIdx !== null ? 1 : 0.85 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative -mt-44 ml-10 w-[230px] overflow-hidden rounded-2xl shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)]"
            >
              {FEATURES.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={false}
                  animate={{ opacity: activeIdx === idx ? 1 : 0 }}
                  transition={{ duration: 0.25 }}
                  className={cn(idx > 0 && "absolute inset-0")}
                >
                  <Image
                    src={item.image}
                    alt=""
                    width={460}
                    height={614}
                    unoptimized
                    className="aspect-[3/4] w-full object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
