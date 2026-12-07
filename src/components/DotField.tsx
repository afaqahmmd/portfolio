"use client";

import { useEffect, useRef } from "react";
import { cssVar } from "@/lib/events";

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

/** Interactive dot grid: dots flee the cursor, clicks send out a shockwave. */
export default function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 26;
    let dots: Dot[] = [];
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const waves: { x: number; y: number; r: number }[] = [];
    let colors = { dot: "", accent: "" };

    const readColors = () => (colors = { dot: cssVar("--muted"), accent: cssVar("--accent") });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (w % GAP) / 2, oy = (h % GAP) / 2;
      for (let y = oy; y < h; y += GAP)
        for (let x = ox; x < w; x += GAP) dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const wv of waves) wv.r += 9;
      while (waves.length && waves[0].r > Math.max(w, h) * 1.2) waves.shift();

      for (const d of dots) {
        // cursor repulsion
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const R = 110;
        if (dist < R && dist > 0.01) {
          const f = (1 - dist / R) * 2.2;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        // shockwaves
        for (const wv of waves) {
          const wx = d.hx - wv.x, wy = d.hy - wv.y;
          const wd = Math.hypot(wx, wy);
          if (Math.abs(wd - wv.r) < 18 && wd > 0.01) {
            d.vx += (wx / wd) * 3;
            d.vy += (wy / wd) * 3;
          }
        }
        // spring home
        d.vx += (d.hx - d.x) * 0.06;
        d.vy += (d.hy - d.y) * 0.06;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const off = Math.min(Math.hypot(d.x - d.hx, d.y - d.hy) / 18, 1);
        ctx.globalAlpha = 0.25 + off * 0.75;
        ctx.fillStyle = off > 0.15 ? colors.accent : colors.dot;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.2 + off * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => ((mouse.x = -9999), (mouse.y = -9999));
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const y = e.clientY - r.top;
      if (y < 0 || y > h) return;
      waves.push({ x: e.clientX - r.left, y, r: 0 });
      if (reduce) frame();
    };
    const onTheme = () => {
      readColors();
      if (reduce) frame();
    };

    readColors();
    resize();
    frame();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) frame();
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("themechange", onTheme);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
    />
  );
}
