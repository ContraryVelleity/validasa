"use client";

/**
 * Lapisan animasi berbasis Motion (motion.dev / framer-motion) untuk semua elemen VALIDASA.
 *
 * Prinsip:
 *  - entrance halus (hero, judul per-kata, kartu, section) + micro-interaction hover;
 *  - semua impreatif (animate / inView) supaya SSR tetap render "terlihat" —
 *    tanpa initial-hidden yang dulu bikin hydration mismatch di Motion deklaratif;
 *  - menghormati prefers-reduced-motion (animasi dilewati kalau diminta).
 */

import {
  Fragment,
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { animate, inView, stagger, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Judul hero: pecah per-kata, tiap kata naik + fade berurutan. */
export function SplitReveal({
  children,
  className,
  style,
  as = "h1",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
}) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const words =
    typeof children === "string" ? children.split(/\s+/).filter(Boolean) : [];

  useEffect(() => {
    if (reduce) return;
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
    if (!els || els.length === 0) return;
    const kontrol = animate(
      Array.from(els),
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.7, ease: EASE, delay: stagger(0.08) },
    );
    return () => kontrol.stop();
  }, [reduce]);

  return (
    <Tag ref={ref} className={className} style={style}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span data-word style={{ display: "inline-block" }}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/* Section masuk viewport: naik + fade halus, sekali saja. */
export function ScrollReveal({
  children,
  className,
  style,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    let selesai = false;
    const stop = inView(
      el,
      () => {
        if (selesai) return;
        selesai = true;
        animate(
          el,
          { opacity: [0, 1], y: [26, 0] },
          { duration: 0.75, ease: EASE, delay },
        );
      },
      { margin: "0px 0px -15% 0px" },
    );
    return () => stop();
  }, [delay, reduce]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* Entrance hero: elemen bertanda [data-hero] masuk berurutan. */
export function HeroEntrance({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-hero]");
    if (!els || els.length === 0) return;
    const kontrol = animate(
      Array.from(els),
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.7, ease: EASE, delay: stagger(0.08) },
    );
    return () => kontrol.stop();
  }, [reduce]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* Fade-rise halus saat mount (dipakai untuk langkah form / wizard). */
export function Fade({
  k,
  children,
  className,
  style,
}: {
  k?: number | string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const delay = typeof k === "number" ? k * 0.08 : 0;

  useEffect(() => {
    if (reduce) return;
    const kontrol = animate(
      ref.current,
      { opacity: [0, 1], y: [10, 0] },
      { duration: 0.5, ease: EASE, delay },
    );
    return () => kontrol.stop();
  }, [delay, reduce]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* Micro-hover: semua tombol / link tombol / [data-micro] / [data-card]. */
export function MicroHoverAll() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const els = document.querySelectorAll<HTMLElement>(
      "button, a.rounded-pill, [data-micro], [data-card]",
    );
    const off = Array.from(els).map((el) => {
      const masuk = () =>
        animate(el, { y: -2, scale: 1.012 }, { duration: 0.22, ease: "easeOut" });
      const keluar = () =>
        animate(el, { y: 0, scale: 1 }, { duration: 0.28, ease: "easeOut" });
      el.addEventListener("mouseenter", masuk);
      el.addEventListener("mouseleave", keluar);
      return () => {
        el.removeEventListener("mouseenter", masuk);
        el.removeEventListener("mouseleave", keluar);
      };
    });
    return () => off.forEach((o) => o());
  }, [pathname, reduce]);

  return null;
}

/* Semua kartu ([data-card]) masuk berurutan saat halaman berganti. */
export function CardStagger() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const cards = document.querySelectorAll<HTMLElement>("[data-card]");
    if (cards.length === 0) return;
    const kontrol = animate(
      Array.from(cards),
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.55, ease: EASE, delay: stagger(0.07) },
    );
    return () => kontrol.stop();
  }, [pathname, reduce]);

  return null;
}