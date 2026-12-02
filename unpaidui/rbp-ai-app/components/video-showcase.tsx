"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/motion";

const LABEL = "Watch the film — generated with Cortex";

function ShowcaseVideo({
  videoRef,
  controls = false,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  controls?: boolean;
}) {
  return (
    <video
      ref={videoRef}
      className="h-full w-full object-cover"
      src="https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4"
      poster="https://images.pexels.com/videos/3015510/free-video-3015510.jpg?auto=compress&cs=tinysrgb&w=1600"
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
      aria-label="Cortex showcase film"
    />
  );
}

export function VideoShowcase() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });

  useEffect(() => {
    const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const pad = viewport.w >= 1024 ? 40 : viewport.w >= 640 ? 32 : 20;
  const maxWidth = Math.min(viewport.w, 1440) - 2 * pad;
  const maxHeight = viewport.h - 96 - 24;
  const startY = viewport.h - 50 - 96;

  const width = useTransform(scrollYProgress, [0, 0.55], [400, maxWidth]);
  const height = useTransform(scrollYProgress, [0, 0.55], [260, maxHeight]);
  const y = useTransform(scrollYProgress, [0, 0.55], [startY, 0]);
  const labelOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const labelY = useTransform(y, (v) => 96 + v - 44);
  const scrollHintOpacity = useTransform(scrollYProgress, [0.55, 0.65, 0.9, 0.98], [0, 1, 1, 0]);

  useEffect(() => {
    if (reduced) return;
    const video = videoRef.current;
    if (!video) return;
    let isIntersecting = false;

    const syncPlay = () => {
      if (isIntersecting && scrollYProgress.get() >= 0.35) {
        if (video.paused) video.play().catch(() => undefined);
      } else {
        if (!video.paused) video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries[0]?.isIntersecting ?? false;
        syncPlay();
      },
      { threshold: 0 }
    );
    observer.observe(video);
    const unsub = scrollYProgress.on("change", syncPlay);

    return () => {
      observer.disconnect();
      unsub();
    };
  }, [scrollYProgress, reduced]);

  if (reduced) {
    return (
      <section
        id="product"
        aria-label="Showcase film"
        className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 py-24"
      >
        <p className="text-foreground flex items-center gap-2.5 text-sm font-medium">
          <Play className="size-3.5 fill-current" aria-hidden="true" />
          {LABEL}
        </p>
        <div
          className="relative w-full overflow-hidden rounded-3xl bg-black"
          style={{ maxWidth: 1440, aspectRatio: "16 / 9" }}
        >
          <ShowcaseVideo videoRef={videoRef} controls />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="product"
      aria-label="Showcase film"
      className="pointer-events-none relative z-20 [margin-top:-100svh] h-[180svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.p
          style={{ x: "-50%", y: labelY, opacity: labelOpacity }}
          className="text-foreground absolute top-0 left-1/2 flex items-center gap-2.5 text-xs font-medium whitespace-nowrap"
        >
          <Play className="size-3 fill-current" aria-hidden="true" />
          {LABEL}
        </motion.p>

        <motion.div
          style={{ x: "-50%", y, top: 96, width, height }}
          className="absolute left-1/2 overflow-hidden rounded-3xl bg-black"
        >
          <ShowcaseVideo videoRef={videoRef} />
          <motion.div
            style={{ x: "-50%", opacity: scrollHintOpacity }}
            aria-hidden="true"
            className="absolute bottom-5 left-1/2 flex items-center gap-2 rounded-full bg-black/55 py-2 pr-3 pl-4 text-white/90"
          >
            <span className="text-[11px] font-medium tracking-wider uppercase">Scroll down</span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
