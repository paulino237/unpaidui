"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { softEase, useIsDesktop, useReducedMotion } from "@/lib/motion";
import { useIntroDone } from "@/lib/intro";

function LogoMark() {
  return (
    <a href="#top" aria-label="Cortex home" className="focus-ring group inline-flex">
      <span className="border-border bg-background flex h-13 w-13 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-180">
        <svg viewBox="0 0 115 116" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M65.5223 1.01564C63.0826 -0.204227 60.212 1.56988 60.212 4.29759C60.212 5.68743 60.9972 6.95799 62.2403 7.57954L90.608 21.7634C97.2414 25.0801 97.2414 34.5463 90.608 37.8631L65.1871 50.5735C62.138 52.0981 60.212 55.2144 60.212 58.6234V106.875C60.212 113.565 67.2528 117.917 73.2369 114.925L109.937 96.5744C112.987 95.0499 114.913 91.9335 114.913 88.5246V31.2731C114.913 27.8641 112.987 24.7478 109.937 23.2232L65.5223 1.01564Z"
            className="fill-foreground"
          />
          <path
            d="M0 84.6134C0 88.0223 1.92602 91.1387 4.97508 92.6632L49.3903 114.871C51.83 116.091 54.7006 114.317 54.7006 111.589C54.7006 110.199 53.9153 108.928 52.6722 108.307L24.3046 94.1231C17.6711 90.8064 17.6711 81.3401 24.3046 78.0234L49.7255 65.3129C52.7746 63.7884 54.7006 60.672 54.7006 57.2631V9.01161C54.7006 2.32117 47.6598 -2.03029 41.6757 0.961767L4.97508 19.3121C1.92602 20.8366 0 23.953 0 27.3619V84.6134Z"
            className="fill-foreground"
          />
        </svg>
      </span>
    </a>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  const transition = useReducedMotion() ? { duration: 0.01 } : { duration: 0.4, ease: softEase };
  return (
    <span className="relative grid h-4 w-4 place-items-center" aria-hidden="true">
      <motion.span
        className="col-start-1 row-start-1 h-[1.6px] w-[15px] rounded-full bg-current"
        initial={false}
        animate={{ y: open ? 0 : -3, rotate: open ? 45 : 0 }}
        transition={transition}
      />
      <motion.span
        className="col-start-1 row-start-1 h-[1.6px] w-[15px] rounded-full bg-current"
        initial={false}
        animate={{ y: open ? 0 : 3, rotate: open ? -45 : 0 }}
        transition={transition}
      />
    </span>
  );
}

function RollingLabel({ value }: { value: string }) {
  const reduced = useReducedMotion();
  const minWidth = `${Math.max(value.length, 5)}ch`;

  if (reduced) {
    return (
      <span className="inline-block" style={{ minWidth }}>
        {value}
      </span>
    );
  }

  return (
    <span className="relative grid items-center overflow-hidden" style={{ minWidth }}>
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.28, ease: softEase }}
          aria-hidden="true"
          className="col-start-1 row-start-1 text-left whitespace-nowrap"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ScrollPercentPill() {
  const { scrollYProgress } = useScroll();
  const [pct, setPct] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setPct(Math.round(100 * v));
  });

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: "color-mix(in srgb, currentColor 16%, transparent)" }}
      className="min-w-14 shrink-0 rounded-full px-3 py-1.5 text-center text-[13px] font-medium tabular-nums"
    >
      {pct}%
    </span>
  );
}

const topLinks = [
  { label: "Product", href: "#product" },
  { label: "Pricing", href: "#pricing" },
];

const menuMainLinks = [
  { label: "Overview", href: "#overview" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
];

const menuOtherLinks = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms of Service", href: "#terms" },
  { label: "Cookie Policy", href: "#cookies" },
];

const menuSocialLinks = [
  { label: "Instagram", href: "#instagram" },
  { label: "X", href: "#x" },
  { label: "LinkedIn", href: "#linkedin" },
];

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      opacity: { duration: 0.45, ease: softEase, delay: 0.14 + 0.045 * i },
      y: {
        type: "spring" as const,
        stiffness: 420,
        damping: 42,
        mass: 0.9,
        restDelta: 0.01,
        delay: 0.14 + 0.045 * i,
      },
    },
  }),
};

export function Nav() {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const introDone = useIntroDone();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <motion.header
      initial={false}
      animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : -16 }}
      transition={
        reduced
          ? { duration: 0.01 }
          : introDone
          ? { duration: 0.6, ease: softEase, delay: 0.3 }
          : { duration: 0 }
      }
      style={{ pointerEvents: introDone ? "auto" : "none" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="relative flex h-20 items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <LogoMark />
          <nav className="bg-background border-border hidden h-13 items-center gap-1 rounded-full border p-1.5 md:flex">
            {topLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring text-muted-foreground hover:text-foreground flex h-10 items-center rounded-full px-5 text-sm font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="absolute top-1.5 right-5 z-50 md:right-auto md:left-1/2 md:-translate-x-1/2">
          <motion.div
            initial={false}
            animate={{
              width: open ? 296 : isDesktop ? 200 : 128,
              boxShadow: open
                ? "0 30px 70px -24px rgba(0,0,0,0.25)"
                : "0 30px 70px -24px rgba(0,0,0,0)",
            }}
            transition={reduced ? { duration: 0.01 } : { duration: 0.45, ease: softEase }}
            className="relative rounded-[28px] p-2"
          >
            <motion.div
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: 0.35, ease: softEase }}
              className="bg-background border-border pointer-events-none absolute inset-0 rounded-[28px] border"
            />
            <div className="relative">
              <div
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--surface-foreground)",
                }}
                className="flex h-13 w-full items-center justify-end gap-2 rounded-full pr-1.5 pl-1.5 md:justify-between md:pr-2"
              >
                <button
                  ref={btnRef}
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  aria-label={open ? "Close menu" : "Open menu"}
                  className="focus-ring flex items-center gap-2.5 rounded-full px-3 py-1.5 text-sm font-medium transition-opacity hover:opacity-80"
                >
                  <HamburgerIcon open={open} />
                  <RollingLabel value={open ? "Close" : "Menu"} />
                </button>
                {isDesktop && <ScrollPercentPill />}
              </div>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="panel"
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={reduced ? { duration: 0.01 } : { duration: 0.45, ease: softEase }}
                    className="overflow-hidden"
                  >
                    <div className="flex justify-center">
                      <motion.div
                        initial={!reduced ? "hidden" : false}
                        animate={!reduced ? "visible" : false}
                        style={{ width: 280 }}
                        className="shrink-0 px-4 pt-7 pb-3"
                      >
                        <div className="flex flex-col gap-2">
                          <motion.span
                            custom={0}
                            variants={itemVariants}
                            className="text-muted-foreground mb-1 text-[11px] font-medium tracking-wider uppercase"
                          >
                            Menu
                          </motion.span>
                          {menuMainLinks.map((item, idx) => (
                            <motion.a
                              key={item.href}
                              href={item.href}
                              onClick={close}
                              custom={1 + idx}
                              variants={itemVariants}
                              className="focus-ring text-foreground hover:text-foreground/55 w-fit text-[26px] leading-tight font-medium tracking-tight transition-colors"
                            >
                              {item.label}
                            </motion.a>
                          ))}
                        </div>

                        <motion.div
                          custom={5}
                          variants={itemVariants}
                          className="bg-border my-6 h-px w-full"
                        />

                        <div className="flex flex-col gap-3">
                          <motion.span
                            custom={6}
                            variants={itemVariants}
                            className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase"
                          >
                            Other
                          </motion.span>
                          {menuOtherLinks.map((item, idx) => (
                            <motion.a
                              key={item.href}
                              href={item.href}
                              onClick={close}
                              custom={7 + idx}
                              variants={itemVariants}
                              className="focus-ring text-foreground/80 hover:text-foreground w-fit text-sm font-medium transition-colors"
                            >
                              {item.label}
                            </motion.a>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-col gap-3">
                          <motion.span
                            custom={10}
                            variants={itemVariants}
                            className="text-muted-foreground text-[11px] font-medium tracking-wider uppercase"
                          >
                            Social media
                          </motion.span>
                          <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {menuSocialLinks.map((item, idx) => (
                              <motion.a
                                key={item.href}
                                href={item.href}
                                onClick={close}
                                custom={11 + idx}
                                variants={itemVariants}
                                className="focus-ring text-foreground/80 hover:text-foreground text-sm font-medium transition-colors"
                              >
                                {item.label}
                              </motion.a>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#login"
            className="focus-ring text-foreground hover:text-foreground hidden h-13 items-center rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors md:inline-flex"
          >
            Login
          </a>
          <a
            href="#sign-up"
            className="focus-ring bg-foreground text-background hidden h-13 items-center rounded-full px-6 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-85 md:inline-flex"
          >
            Sign up
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            aria-label="Close menu"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 -z-10 cursor-default"
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
}
