"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { motion, type HTMLMotionProps, type Transition, type Variants } from "motion/react";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const ReducedMotionContext = createContext(false);

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

export function ReducedMotionProvider({ children }: { children: React.ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  return (
    <ReducedMotionContext.Provider value={reduced}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

export function useReducedMotion() {
  return useContext(ReducedMotionContext);
}

export function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(min-width: 768px)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true
  );
}

export const softEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const reducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function InView({
  variants = defaultVariants,
  children,
  className,
  transition,
  ...props
}: HTMLMotionProps<"div">) {
  const reduced = useReducedMotion();
  const effectiveTransition: Transition = reduced
    ? { duration: 0.01 }
    : (transition ?? { duration: 0.7, ease: softEase });

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={reduced ? reducedVariants : variants}
      transition={effectiveTransition}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
