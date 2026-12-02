"use client";

import { useRef } from "react";
import Image from "next/image";
import { BadgeCheck, Sparkles, X } from "lucide-react";
import { cubicBezier, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useIsDesktop, useReducedMotion } from "@/lib/motion";
import { SectionHeading } from "@/components/section-heading";

const STEPS = [
  {
    title: "Describe the shot",
    body: "Type what you see in your head. Lens, light, mood — Cortex speaks photography, so direct it like a DP.",
  },
  {
    title: "Generate takes",
    body: "Cortex renders a set of takes in seconds, each one a different read on your prompt. Pick a direction, push it further.",
  },
  {
    title: "The review pass",
    body: "Every take is inspected at full zoom before it reaches you. If a frame would not survive a close look, you never see it.",
  },
  {
    title: "Straight to camera roll",
    body: "Approved frames land in your library at full resolution. No exports, no watermarks on paid plans, nothing to clean up.",
  },
];

const SAMPLE_IMAGES = [
  "https://images.unsplash.com/photo-1779881718722-5e7fa09fad7f?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1780150048191-2e1eefe95665?q=80&w=812&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1778051131564-192e359b601d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1779465190086-021c2012bc4c?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1779630541798-1f3d987aa440?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1776715139438-c4b4076cc592?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1769968065389-60c3a887d14c?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1775668076243-1676696bf27e?q=80&w=778&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773698719619-51e67f93a39f?q=80&w=818&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const TAGS = ["Portrait", "35mm", "Golden hour", "Grain"];
const STEP_COUNT = STEPS.length;
const SLICE = 1 / STEP_COUNT;
const cardEase = cubicBezier(0.32, 0.72, 0, 1);

function getOpacityRange(idx: number) {
  const start = idx * SLICE;
  const end = (idx + 1) * SLICE;
  if (idx === 0) return { input: [end - 0.06, end - 0.02], output: [1, 0] };
  if (idx === STEP_COUNT - 1) return { input: [start - 0.02, start + 0.06], output: [0, 1] };
  return {
    input: [start - 0.02, start + 0.06, end - 0.06, end - 0.02],
    output: [0, 1, 1, 0],
  };
}

function getYRange(idx: number, offset: number) {
  const start = idx * SLICE;
  const end = (idx + 1) * SLICE;
  if (idx === 0) return { input: [0, end], output: [0, -offset] };
  if (idx === STEP_COUNT - 1) return { input: [start - 0.02, 1], output: [offset, 0] };
  return { input: [start - 0.02, end], output: [offset, -offset] };
}

function PhoneHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between pt-11 pb-3">
      <span className="text-foreground text-[13px] font-medium tracking-tight">{label}</span>
      <span className="bg-foreground/10 size-6 rounded-full" aria-hidden="true" />
    </div>
  );
}

const PHONE_SCREENS = [
  <div key="describe" className="flex h-full flex-col px-4 pb-4">
    <PhoneHeader label="New shot" />
    <p className="text-foreground mt-3 text-xl font-medium tracking-tight">What do you see?</p>
    <div className="border-border bg-background mt-4 rounded-2xl border p-3.5">
      <p className="text-foreground text-[13px] leading-snug">
        35mm portrait at golden hour, wind in her hair, faint film grain
        <span className="bg-foreground ml-0.5 inline-block h-3.5 w-px animate-pulse align-middle" />
      </p>
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {TAGS.map((tag) => (
        <span
          key={tag}
          className="border-border bg-background text-muted-foreground rounded-full border px-2.5 py-1 text-[10px] font-medium"
        >
          {tag}
        </span>
      ))}
    </div>
    <div className="flex-1" />
    <div className="bg-foreground text-background flex h-11 items-center justify-center gap-1.5 rounded-full text-xs font-medium">
      <Sparkles className="size-3.5" aria-hidden="true" />
      Generate
    </div>
  </div>,

  <div key="generate" className="flex h-full flex-col px-4 pb-4">
    <PhoneHeader label="Rendering" />
    <p className="text-muted-foreground text-[11px] font-medium">4 takes · about 12 seconds</p>
    <div className="mt-3 grid grid-cols-2 gap-2">
      {SAMPLE_IMAGES.slice(0, 3).map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={300}
          height={400}
          unoptimized
          className="aspect-[3/4] w-full rounded-xl object-cover"
        />
      ))}
      <div className="bg-foreground/10 aspect-[3/4] w-full animate-pulse rounded-xl" />
    </div>
    <div className="flex-1" />
    <div className="bg-foreground/10 h-1 overflow-hidden rounded-full">
      <div className="bg-foreground h-full w-3/4 rounded-full" />
    </div>
  </div>,

  <div key="review" className="relative h-full">
    <Image
      src={SAMPLE_IMAGES[3] ?? ""}
      alt=""
      width={600}
      height={1260}
      unoptimized
      className="absolute inset-0 h-full w-full object-cover"
    />
    <span className="bg-background text-foreground absolute top-11 left-4 rounded-full px-2.5 py-1 text-[10px] font-medium">
      Take 3 of 4
    </span>
    <div className="bg-background absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-2xl p-3">
      <BadgeCheck className="text-foreground size-4 shrink-0" aria-hidden="true" />
      <div>
        <p className="text-foreground text-xs font-medium">Passed review</p>
        <p className="text-muted-foreground mt-0.5 text-[10px]">
          Sharp at 100% · No artifacts
        </p>
      </div>
    </div>
  </div>,

  <div key="library" className="flex h-full flex-col px-3 pb-3">
    <div className="px-1">
      <PhoneHeader label="Camera roll" />
      <p className="text-muted-foreground text-[11px] font-medium">
        Saved at full resolution
      </p>
    </div>
    <div className="mt-3 grid grid-cols-3 gap-1">
      {SAMPLE_IMAGES.map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={200}
          height={200}
          unoptimized
          className="aspect-square w-full rounded-md object-cover"
        />
      ))}
    </div>
  </div>,
];

const RIGHT_CALLOUTS = [
  <>
    <div className="border-border bg-background rounded-2xl border p-4 shadow-sm">
      <p className="text-muted-foreground font-mono text-[10px] tracking-widest uppercase">
        Direction
      </p>
      <p className="text-foreground mt-1.5 text-sm font-medium">ƒ/1.8 · 35mm · 3200K</p>
      <p className="text-muted-foreground mt-1 text-xs">
        wind in her hair, faint film grain
      </p>
    </div>
    <span className="border-border bg-background text-muted-foreground rounded-full border px-3.5 py-1.5 text-xs">
      Speaks photography
    </span>
  </>,

  <>
    <div className="border-border bg-background rounded-2xl border p-4 shadow-sm">
      <div className="flex items-center justify-between gap-8">
        <p className="text-foreground text-sm font-medium">Rendering takes</p>
        <p className="text-muted-foreground font-mono text-[10px] tabular-nums">11.8s</p>
      </div>
      <div className="mt-3 flex gap-1.5">
        <span className="bg-foreground h-1 w-9 rounded-full" />
        <span className="bg-foreground h-1 w-9 rounded-full" />
        <span className="bg-foreground h-1 w-9 rounded-full" />
        <span className="bg-border h-1 w-9 animate-pulse rounded-full" />
      </div>
    </div>
    <span className="border-border bg-background text-muted-foreground rounded-full border px-3.5 py-1.5 text-xs">
      Cloud render · 4K
    </span>
  </>,

  <>
    <div className="border-border bg-background flex items-start gap-2.5 rounded-2xl border p-4 shadow-sm">
      <BadgeCheck className="text-foreground mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>
        <p className="text-foreground text-sm font-medium">Passed review</p>
        <p className="text-muted-foreground mt-1 text-xs">Sharp at 100% · no artifacts</p>
      </div>
    </div>
    <div className="border-border bg-background flex items-center gap-2 rounded-2xl border p-3 opacity-70 shadow-sm">
      <X className="text-muted-foreground size-3.5 shrink-0" aria-hidden="true" />
      <p className="text-muted-foreground text-xs">2 takes rejected</p>
    </div>
  </>,

  <>
    <div className="border-border bg-background rounded-2xl border p-4 shadow-sm">
      <p className="text-foreground text-sm font-medium">Saved to camera roll</p>
      <p className="text-muted-foreground mt-1 text-xs">4096 × 5461 · 6.2 MB</p>
    </div>
    <span className="border-border bg-background text-muted-foreground rounded-full border px-3.5 py-1.5 text-xs">
      Synced to your library
    </span>
  </>,
];

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-border bg-background w-[272px] rounded-[44px] border p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] sm:w-[300px] [@media(max-height:760px)]:w-[248px]">
      <div className="bg-muted relative aspect-[9/19] w-full overflow-hidden rounded-[36px]">
        {children}
        <div
          className="absolute top-2.5 left-1/2 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-black"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function PhoneScreenCard({
  progress,
  index,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  children: React.ReactNode;
}) {
  const start = index * SLICE;
  const end = (index + 1) * SLICE;
  const isFirst = index === 0;
  const isLast = index === STEP_COUNT - 1;

  const y = useTransform(
    progress,
    isFirst ? [0, 1] : [start - 0.06, start + 0.06],
    isFirst ? ["0%", "0%"] : ["103%", "0%"],
    { ease: cardEase }
  );
  const scale = useTransform(
    progress,
    isLast ? [0, 1] : [end - 0.06, end + 0.06],
    isLast ? [1, 1] : [1, 0.93]
  );
  const dim = useTransform(
    progress,
    isLast ? [0, 1] : [end - 0.06, end + 0.06],
    isLast ? [0, 0] : [0, 0.42]
  );
  const borderRadius = useTransform(
    progress,
    isFirst
      ? [end - 0.06, end + 0.06]
      : isLast
      ? [start - 0.06, start + 0.06]
      : [start - 0.06, start + 0.06, end - 0.06, end + 0.06],
    isFirst ? [0, 24] : isLast ? [32, 0] : [32, 0, 0, 24]
  );

  return (
    <motion.div
      style={{ y, scale, borderRadius }}
      className="bg-muted absolute inset-0 overflow-hidden"
    >
      {children}
      <motion.div
        style={{ opacity: dim }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black"
      />
    </motion.div>
  );
}

function StepCopy({
  progress,
  index,
  step,
}: {
  progress: MotionValue<number>;
  index: number;
  step: { title: string; body: string };
}) {
  const opRange = getOpacityRange(index);
  const yRange = getYRange(index, 36);
  const opacity = useTransform(progress, opRange.input, opRange.output);
  const y = useTransform(progress, yRange.input, yRange.output);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <div className="flex items-center gap-4">
        <span className="text-foreground font-mono text-xs font-medium">0{index + 1}</span>
        <motion.span style={{ scaleX: opacity, originX: 0 }} className="bg-foreground block h-px w-12" />
      </div>
      <h3 className="text-foreground mt-5 text-3xl font-medium tracking-tight xl:text-4xl">
        {step.title}
      </h3>
      <p className="text-muted-foreground mt-4 max-w-sm text-base leading-relaxed">
        {step.body}
      </p>
    </motion.div>
  );
}

function RightCallout({
  progress,
  index,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  children: React.ReactNode;
}) {
  const opRange = getOpacityRange(index);
  const yRange = getYRange(index, 70);
  const opacity = useTransform(progress, opRange.input, opRange.output);
  const y = useTransform(progress, yRange.input, yRange.output);

  return (
    <motion.div
      style={{ opacity, y }}
      aria-hidden="true"
      className="absolute inset-0 flex flex-col items-start justify-center gap-4"
    >
      {children}
    </motion.div>
  );
}

function StepProgressBar({
  progress,
  index,
}: {
  progress: MotionValue<number>;
  index: number;
}) {
  const scaleX = useTransform(progress, [index * SLICE, (index + 1) * SLICE], [0, 1]);
  return (
    <span className="bg-border h-[3px] w-9 overflow-hidden rounded-full">
      <motion.span
        style={{ scaleX, originX: 0 }}
        className="bg-foreground block h-full w-full"
      />
    </span>
  );
}

export function AppShowcase() {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="how-it-works" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="From sentence to keeper"
          description="The whole pipeline lives in one app. No desktop, no exports, no editing suite — just the loop below, on repeat."
        />
      </div>

      {isDesktop && !reduced ? (
        <div ref={containerRef} className="relative h-[420svh]">
          <div className="sticky top-0 flex h-svh items-center overflow-hidden">
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-x-16 px-10">
              <div className="relative h-[340px]">
                {STEPS.map((step, idx) => (
                  <StepCopy key={step.title} progress={scrollYProgress} index={idx} step={step} />
                ))}
              </div>

              <div className="relative">
                <div className="relative z-10 flex flex-col items-center gap-7">
                  <PhoneFrame>
                    <div className="absolute inset-0">
                      {PHONE_SCREENS.map((screen, idx) => (
                        <PhoneScreenCard
                          key={STEPS[idx]?.title ?? idx}
                          progress={scrollYProgress}
                          index={idx}
                        >
                          {screen}
                        </PhoneScreenCard>
                      ))}
                    </div>
                  </PhoneFrame>

                  <div className="flex items-center gap-2" aria-hidden="true">
                    {STEPS.map((step, idx) => (
                      <StepProgressBar key={step.title} progress={scrollYProgress} index={idx} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative h-[340px]">
                {RIGHT_CALLOUTS.map((callout, idx) => (
                  <RightCallout
                    key={STEPS[idx]?.title ?? idx}
                    progress={scrollYProgress}
                    index={idx}
                  >
                    {callout}
                  </RightCallout>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-14 flex max-w-[1440px] flex-col gap-16 px-5 sm:px-8 lg:px-10">
          <div className="flex justify-center">
            <PhoneFrame>
              <div className="absolute inset-0">{PHONE_SCREENS[2]}</div>
            </PhoneFrame>
          </div>
          <ol className="flex flex-col gap-12">
            {STEPS.map((step, idx) => (
              <li key={step.title}>
                <div className="flex items-center gap-4">
                  <span className="text-foreground font-mono text-xs font-medium">0{idx + 1}</span>
                  <span className="bg-foreground block h-px w-12" />
                </div>
                <h3 className="text-foreground mt-5 text-3xl font-medium tracking-tight sm:text-4xl">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-4 max-w-sm text-base leading-relaxed">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
