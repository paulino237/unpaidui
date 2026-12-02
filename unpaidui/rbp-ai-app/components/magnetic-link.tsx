"use client";

import { motion, useSpring } from "motion/react";

export function MagneticLink({
  href,
  reduce,
  className,
  style,
  children,
}: {
  href: string;
  reduce: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const x = useSpring(0, { stiffness: 220, damping: 17 });
  const y = useSpring(0, { stiffness: 220, damping: 17 });

  return (
    <motion.a
      href={href}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
        y.set((e.clientY - rect.top - rect.height / 2) * 0.45);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y, ...style }}
      className={className}
    >
      {children}
    </motion.a>
  );
}
