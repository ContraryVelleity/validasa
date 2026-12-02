"use client";

/**
 * Lapisan animasi GSAP untuk VALIDASA (v3.15 — semua plugin gratis).
 * Dipakai secara tasteful, selaras dengan desain minimal-motion:
 *  - SplitText: reveal judul hero per kata (mask), entrance kunci;
 *  - ScrollTrigger: entrance halus tiap section saat masuk viewport;
 *  - micro-interaction hover yang tenang (bukan efek lebay).
 * TANPA parallax berat / pin / smoothing yang bikin pusing.
 */

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/* ── Reveal judul hero per kata (SplitText + mask) ───────────────────────── */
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
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      let split: SplitText | undefined;
      const jalankan = () => {
        split = SplitText.create(el, { type: "words", mask: "words" });
        gsap.from(split.words, {
          yPercent: 115,
          opacity: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.07,
        });
      };
      // tunggu font siap agar pengukuran kata tepat
      if (document.fonts?.ready) document.fonts.ready.then(jalankan);
      else jalankan();
      return () => split?.revert();
    },
    { scope: ref },
  );
  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}

/* ── Entrance halus saat section masuk viewport (ScrollTrigger) ─────────── */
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
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.from(el, {
        opacity: 0,
        y: 26,
        duration: 0.75,
        ease: "power2.out",
        delay,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* ── Entrance hero (timeline stagger untuk [data-hero]) ─────────────────── */
export function GsapHero({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from("[data-hero]", {
        opacity: 0,
        y: 18,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* ── Micro-interaction halus (angkat + skala kecil saat hover/fokus) ────── */
export function useMicroHover<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const masuk = () => gsap.to(el, { y: -2, scale: 1.015, duration: 0.25, ease: "power2.out" });
    const keluar = () => gsap.to(el, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
    el.addEventListener("mouseenter", masuk);
    el.addEventListener("mouseleave", keluar);
    el.addEventListener("focusin", masuk);
    el.addEventListener("focusout", keluar);
    return () => {
      el.removeEventListener("mouseenter", masuk);
      el.removeEventListener("mouseleave", keluar);
      el.removeEventListener("focusin", masuk);
      el.removeEventListener("focusout", keluar);
      gsap.killTweensOf(el);
    };
  }, []);
  return ref;
}

/* ── CountUp: angka naik dari 0 ke `to` saat masuk viewport ─────────────── */
export function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 1.1,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [teks, setTeks] = useState(`${prefix}${to}${suffix}`);
  useGSAP(
    () => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: to,
        duration,
        ease: "power2.out",
        onUpdate: () => setTeks(`${prefix}${Math.round(obj.v)}${suffix}`),
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <span ref={ref} className={className}>
      {teks}
    </span>
  );
}

/* ── Stagger entrance untuk grup (kartu, list, form) — anak langsung ────── */
export function GsapStagger({
  children,
  className,
  style,
  delay = 0,
  y = 18,
  stagger = 0.07,
  duration = 0.6,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
  stagger?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const kids = ref.current ? Array.from(ref.current.children) : [];
      if (!kids.length) return;
      gsap.from(kids, { opacity: 0, y, duration, ease: "power2.out", stagger, delay });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* ── Fade (pengganti motion.tsx) — fade-rise halus saat mount ───────────── */
export function GsapFade({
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
  const delay = typeof k === "number" ? k * 0.08 : 0;
  useGSAP(
    () => {
      gsap.from(ref.current, { opacity: 0, y: 10, duration: 0.5, ease: "power2.out", delay });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* ── Micro-hover global: semua tombol / [data-micro] / [data-card] ─────── */
export function GsapMicroAll() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>("button, a.rounded-pill, [data-micro], [data-card]");
      const offs = els.map((el) => {
        const masuk = () => gsap.to(el, { y: -2, scale: 1.012, duration: 0.22, ease: "power2.out", overwrite: "auto" });
        const keluar = () => gsap.to(el, { y: 0, scale: 1, duration: 0.28, ease: "power2.out", overwrite: "auto" });
        el.addEventListener("mouseenter", masuk);
        el.addEventListener("mouseleave", keluar);
        el.addEventListener("focusin", masuk);
        el.addEventListener("focusout", keluar);
        return () => {
          el.removeEventListener("mouseenter", masuk);
          el.removeEventListener("mouseleave", keluar);
          el.removeEventListener("focusin", masuk);
          el.removeEventListener("focusout", keluar);
          gsap.killTweensOf(el);
        };
      });
      return () => offs.forEach((o) => o());
    },
    { dependencies: [pathname] },
  );
  return null;
}

/* ── Stagger semua kartu ([data-card]) saat pindah halaman ─────────────── */
export function GsapCardStagger() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      if (!cards.length) return;
      gsap.from(cards, { opacity: 0, y: 18, duration: 0.55, stagger: 0.07, ease: "power2.out" });
    },
    { dependencies: [pathname] },
  );
  return null;
}
