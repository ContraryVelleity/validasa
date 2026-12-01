"use client";

import { useEffect, useRef } from "react";

/**
 * Furrow signature: a generated survey map (contours, hedges, water, a lane,
 * the holding edged in tangerine). Drawn procedurally on a canvas, never an image.
 * Static once drawn; honours reduced-motion by simply not animating anything.
 */
export default function ContourMap() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ring = (
      cx: number,
      cy: number,
      r: number,
      seed: number,
      squash = 0.78,
    ) => {
      const pts = 128;
      ctx.beginPath();
      for (let i = 0; i <= pts; i++) {
        const a = (i / pts) * Math.PI * 2;
        const wob =
          1 +
          0.12 * Math.sin(a * 3 + seed) +
          0.07 * Math.sin(a * 5 + seed * 1.7) +
          0.04 * Math.sin(a * 8 + seed * 2.3);
        const rr = r * wob;
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr * squash;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    };

    const draw = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 1200;
      const h = parent?.clientHeight || 640;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, w * dpr);
      canvas.height = Math.max(1, h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const base = Math.min(w, h);
      const cx1 = w * 0.72;
      const cy1 = h * 0.44;
      const cx2 = w * 0.24;
      const cy2 = h * 0.78;

      // contour rings — every fifth heavier
      ctx.lineJoin = "round";
      for (let i = 0; i < 11; i++) {
        const r1 = base * 0.5 - i * (base * 0.036);
        const r2 = base * 0.34 - i * (base * 0.026);
        const heavy = i % 5 === 0;
        ctx.lineWidth = heavy ? 1.6 : 0.8;
        ctx.strokeStyle = `oklch(72% 0.02 220 / ${heavy ? 0.5 : 0.3})`;
        ring(cx1, cy1, r1, 0.4 + i * 0.06, 0.78);
        ring(cx2, cy2, r2, 2.2 + i * 0.05, 0.9);
      }

      // water — a soft slate pool
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = "oklch(72% 0.05 220 / 0.4)";
      ring(w * 0.12, h * 0.2, base * 0.12, 1.1, 1.05);

      // hedges — dotted green runs
      ctx.fillStyle = "oklch(55% 0.05 195 / 0.3)";
      for (let i = 0; i < 26; i++) {
        const t = i / 26;
        const hx = w * (0.32 + t * 0.5) + Math.sin(t * 7) * 18;
        const hy = h * 0.62 + Math.cos(t * 5) * 26;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // lane — a dashed path
      ctx.setLineDash([7, 7]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "oklch(38% 0.02 220 / 0.28)";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.9);
      ctx.bezierCurveTo(w * 0.3, h * 0.72, w * 0.55, h * 0.86, w, h * 0.6);
      ctx.stroke();
      ctx.setLineDash([]);

      // the holding — edged in tangerine like a title plan
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = "oklch(48% 0.1 200 / 0.62)";
      ring(cx1, cy1, base * 0.46, 0.4, 0.78);
    };

    draw();
    let t: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      if (t) clearTimeout(t);
      t = setTimeout(draw, 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (t) clearTimeout(t);
    };
  }, []);

  return <canvas ref={ref} className="hero__map" aria-hidden="true" />;
}
