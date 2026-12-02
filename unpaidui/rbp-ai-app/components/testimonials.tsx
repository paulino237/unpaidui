"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { SectionHeading } from "@/components/section-heading";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I stopped explaining that it is AI. People just ask what camera I shoot with, and honestly I let them wonder.",
    name: "Lena Ortiz",
    role: "Portrait photographer",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=160&h=160&auto=format&fit=crop&crop=faces",
  },
  {
    quote:
      "The review pass is the whole product for me. I post what Cortex approves and it has never once embarrassed me.",
    name: "Theo Marchetti",
    role: "Creator",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&h=160&auto=format&fit=crop&crop=faces",
  },
  {
    quote:
      "Storyboards used to take my team a week of pulls and sketches. Now I walk into the room with finished frames.",
    name: "Amara Diallo",
    role: "Art director",
    avatar:
      "https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=160&h=160&auto=format&fit=crop&crop=faces",
  },
  {
    quote:
      "It does light the way light actually behaves. Falloff, bounce, color temperature. That is the entire game.",
    name: "Jonas Lindqvist",
    role: "Director of photography",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=160&h=160&auto=format&fit=crop&crop=faces",
  },
  {
    quote:
      "I cut a full mood film for a client pitch on the train ride to the meeting. They asked who shot it.",
    name: "Priya Raman",
    role: "Brand designer",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=160&h=160&auto=format&fit=crop&crop=faces",
  },
  {
    quote:
      "My camera roll finally looks like the inside of my head. Fewer frames than other apps give you, but every one lands.",
    name: "Marcus Cole",
    role: "Stylist",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=160&h=160&auto=format&fit=crop&crop=faces",
  },
];

const COLUMNS = [
  [0, 3],
  [1, 4],
  [2, 5],
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="border-border bg-background flex flex-col gap-8 rounded-3xl border p-7 sm:p-8">
      <blockquote className="text-foreground text-lg leading-relaxed font-medium tracking-tight text-balance">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          width={80}
          height={80}
          unoptimized
          className="border-border size-10 shrink-0 rounded-full border object-cover"
        />
        <div>
          <p className="text-foreground text-sm font-medium">{testimonial.name}</p>
          <p className="text-muted-foreground mt-0.5 text-xs">{testimonial.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const colY0 = useTransform(scrollYProgress, [0, 1], [40, -64]);
  const colY1 = useTransform(scrollYProgress, [0, 1], [128, -24]);
  const colY2 = useTransform(scrollYProgress, [0, 1], [72, -104]);
  const colOffsets = [colY0, colY1, colY2];

  return (
    <section
      ref={ref}
      id="reviews"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10"
    >
      <SectionHeading
        title="Creators keep the receipts"
        description="Photographers, directors, and designers use Cortex where the work has to hold up to a close look."
      />

      {reduced ? (
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:hidden">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </div>
          <div className="mt-16 hidden grid-cols-3 gap-4 lg:grid">
            {COLUMNS.map((col, colIdx) => (
              <motion.div
                key={col.join("-")}
                style={{ y: colOffsets[colIdx] }}
                className="flex flex-col gap-4"
              >
                {col.map((idx) => {
                  const item = TESTIMONIALS[idx];
                  return item ? <TestimonialCard key={item.name} testimonial={item} /> : null;
                })}
              </motion.div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
