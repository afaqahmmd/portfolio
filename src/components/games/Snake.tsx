"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cssVar } from "@/lib/events";
import { useBest } from "@/lib/useBest";

const N = 20; // grid cells per side
type P = { x: number; y: number };
type State = "idle" | "playing" | "over";
const higher = (a: number, b: number) => a > b;

const KEYS: Record<string, P> = {
  ArrowUp: { x: 0, y: -1 },
  w: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  s: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  a: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  d: { x: 1, y: 0 },
};

export default function Snake() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<State>("idle");
  const [score, setScore] = useState(0);
  const [best, submitBest] = useBest("snake", higher);

  const game = useRef({
    snake: [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }] as P[],
    dir: { x: 1, y: 0 },
    queue: [] as P[],
    food: { x: 14, y: 10 },
    score: 0,
  });

  const draw = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const size = c.clientWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(size * dpr)) c.width = c.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cell = size / N;
    const g = game.current;
    ctx.clearRect(0, 0, size, size);

    ctx.fillStyle = cssVar("--line");
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++)
        ctx.fillRect(i * cell + cell / 2 - 1, j * cell + cell / 2 - 1, 2, 2);

    ctx.fillStyle = cssVar("--fg");
    ctx.beginPath();
    ctx.arc((g.food.x + 0.5) * cell, (g.food.y + 0.5) * cell, cell * 0.32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = cssVar("--accent");
    g.snake.forEach((p, i) => {
      ctx.globalAlpha = 1 - (i / g.snake.length) * 0.6;
      const pad = i === 0 ? 1 : 2;
      ctx.beginPath();
      ctx.roundRect(p.x * cell + pad, p.y * cell + pad, cell - pad * 2, cell - pad * 2, 4);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }, []);

  const start = useCallback(() => {
    game.current = {
      snake: [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }],
      dir: { x: 1, y: 0 },
      queue: [],
      food: { x: 14, y: 10 },
      score: 0,
    };
    setScore(0);
    setState("playing");
    canvasRef.current?.focus({ preventScroll: true });
  }, []);

  const turn = useCallback((d: P) => {
    const g = game.current;
    const last = g.queue.at(-1) ?? g.dir;
    if (last.x + d.x === 0 && last.y + d.y === 0) return; // no reversing
    if (last.x === d.x && last.y === d.y) return;
    if (g.queue.length < 3) g.queue.push(d);
  }, []);

  // game loop — re-created on each score change so speed ramps up
  useEffect(() => {
    draw();
    if (state !== "playing") return;
    const id = setInterval(() => {
      const g = game.current;
      if (g.queue.length) g.dir = g.queue.shift()!;
      const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };
      const hitWall = head.x < 0 || head.y < 0 || head.x >= N || head.y >= N;
      const hitSelf = g.snake.slice(0, -1).some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        setState("over");
        submitBest(g.score);
        return;
      }
      g.snake.unshift(head);
      if (head.x === g.food.x && head.y === g.food.y) {
        g.score += 1;
        let f: P;
        do f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
        while (g.snake.some((s) => s.x === f.x && s.y === f.y));
        g.food = f;
        setScore(g.score);
      } else g.snake.pop();
      draw();
    }, Math.max(60, 120 - score * 2));
    return () => clearInterval(id);
  }, [state, score, draw, submitBest]);

  useEffect(() => {
    window.addEventListener("themechange", draw);
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("themechange", draw);
      window.removeEventListener("resize", draw);
    };
  }, [draw]);

  const onKey = (e: React.KeyboardEvent) => {
    const d = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (d) {
      e.preventDefault();
      if (state !== "playing") start();
      else turn(d);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (state !== "playing") start();
    }
  };

  // swipe support
  const touch = useRef<P | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    turn(Math.abs(dx) > Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[360px] justify-between font-mono text-xs text-muted">
        <span>
          score <span className="text-fg">{score}</span>
        </span>
        <span>
          best <span className="text-fg">{best ?? 0}</span>
        </span>
      </div>
      <div className="relative w-full max-w-[360px]">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          onKeyDown={onKey}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-label="Snake game. Use arrow keys or WASD."
          className="aspect-square w-full touch-none rounded-lg border border-line bg-bg outline-none focus-visible:border-accent"
        />
        {state !== "playing" && (
          <button
            onClick={start}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-lg bg-bg/70 backdrop-blur-[2px]"
          >
            <span className="text-lg font-semibold">
              {state === "over" ? `Game over — ${score}` : "Snake"}
            </span>
            <span className="text-sm text-muted">
              {state === "over" ? "Click to play again" : "Click, then use arrows / WASD / swipe"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
