"use client";

import { useEffect, useRef, useState } from "react";
import { useBest } from "@/lib/useBest";

type Phase = "idle" | "waiting" | "go" | "result" | "early";
const lower = (a: number, b: number) => a < b;

function rating(ms: number) {
  if (ms < 200) return "Inhuman. Are you a bot?";
  if (ms < 250) return "Lightning fast ⚡";
  if (ms < 300) return "Sharp.";
  if (ms < 400) return "Solid. Coffee might help.";
  return "Did you blink?";
}

const STYLES: Record<Phase, string> = {
  idle: "bg-card border-line",
  waiting: "bg-red-500/15 border-red-500/40",
  go: "bg-accent/25 border-accent",
  result: "bg-card border-line",
  early: "bg-card border-line",
};

export default function Reaction() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [ms, setMs] = useState(0);
  const [best, submitBest] = useBest("reaction", lower);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const t0 = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const press = () => {
    if (phase === "waiting") {
      clearTimeout(timer.current);
      setPhase("early");
    } else if (phase === "go") {
      const t = Math.round(performance.now() - t0.current);
      setMs(t);
      submitBest(t);
      setPhase("result");
    } else {
      setPhase("waiting");
      timer.current = setTimeout(
        () => {
          t0.current = performance.now();
          setPhase("go");
        },
        1200 + Math.random() * 2800,
      );
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[360px] justify-between font-mono text-xs text-muted">
        <span>
          last <span className="text-fg">{phase === "result" ? `${ms}ms` : "—"}</span>
        </span>
        <span>
          best <span className="text-fg">{best ? `${best}ms` : "—"}</span>
        </span>
      </div>
      <button
        onPointerDown={press}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            press();
          }
        }}
        className={`flex aspect-square w-full max-w-[360px] select-none flex-col items-center justify-center gap-2 rounded-lg border px-6 text-center transition-colors duration-75 ${STYLES[phase]}`}
      >
        {phase === "idle" && (
          <>
            <span className="text-lg font-semibold">Reaction test</span>
            <span className="text-sm text-muted">
              Click to start, then click again the moment it turns green.
            </span>
          </>
        )}
        {phase === "waiting" && <span className="text-lg font-semibold">Wait for green…</span>}
        {phase === "go" && <span className="text-3xl font-bold">CLICK!</span>}
        {phase === "result" && (
          <>
            <span className="font-mono text-4xl font-bold">{ms}ms</span>
            <span className="text-sm text-muted">{rating(ms)} Click to retry.</span>
          </>
        )}
        {phase === "early" && (
          <>
            <span className="text-lg font-semibold">Too early!</span>
            <span className="text-sm text-muted">Patience. Click to retry.</span>
          </>
        )}
      </button>
    </div>
  );
}
