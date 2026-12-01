"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/* Konten statis (tasteskill: tidak ada fade-in saat scroll; konten selalu terlihat).
   Entrance hero diatur CSS (.hero [data-enter]); hover memakai lapisan micro-interaction. */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

/* Transisi antar langkah wizard / pergantian panel. */
export function Fade({
  children,
  k,
  className,
}: {
  children: ReactNode;
  k: string | number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      key={k}
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease }}
    >
      {children}
    </motion.div>
  );
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
export const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};
