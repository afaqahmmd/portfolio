"use client";

import { useEffect, useRef, useState } from "react";
import { cssVar, emit } from "@/lib/events";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

/** Fullscreen confetti burst, triggered by the `confetti` event or the Konami code. */
export default function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    let progress = 0;

    const burst = () => {
      const c = ref.current!;
      const ctx = c.getContext("2d")!;
      c.width = window.innerWidth;
      c.height = window.innerHeight;
      const palette = [cssVar("--accent"), cssVar("--fg"), "#f59e0b", "#60a5fa", "#f472b6"];
      const parts = Array.from({ length: 160 }, () => ({
        x: c.width / 2 + (Math.random() - 0.5) * 200,
        y: c.height * 0.45,
        vx: (Math.random() - 0.5) * 18,
        vy: -Math.random() * 18 - 6,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        s: 5 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const step = (t: number) => {
        ctx.clearRect(0, 0, c.width, c.height);
        const life = (t - t0) / 3000;
        for (const p of parts) {
          p.vy += 0.45;
          p.vx *= 0.99;
          p.x += p.vx;
          p.y += p.vy;
          p.r += p.vr;
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.r);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
          ctx.restore();
        }
        if (life < 1) raf = requestAnimationFrame(step);
        else ctx.clearRect(0, 0, c.width, c.height);
      };
      raf = requestAnimationFrame(step);
    };

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        setToast("Konami code unlocked — +30 lives 🎮");
        emit("confetti");
      }
    };

    window.addEventListener("confetti", burst);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("confetti", burst);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <>
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />
      {toast && (
        <div className="fade-up fixed bottom-6 left-1/2 z-[61] -translate-x-1/2 rounded-full border border-line bg-card px-5 py-2.5 text-sm shadow-lg">
          {toast}
        </div>
      )}
    </>
  );
}
