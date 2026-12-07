"use client";

import { useEffect, useRef, useState } from "react";
import type { GameId } from "@/lib/events";
import Snake from "./games/Snake";
import Memory from "./games/Memory";
import Reaction from "./games/Reaction";

const GAMES: { id: GameId; label: string; blurb: string }[] = [
  { id: "snake", label: "Snake", blurb: "The classic. Eat, grow, don't bite yourself." },
  { id: "memory", label: "Memory", blurb: "Match the dev-symbol pairs in as few moves as possible." },
  { id: "reaction", label: "Reflex", blurb: "How fast are your reflexes? Wait for green." },
];

export default function Playground() {
  const [active, setActive] = useState<GameId>("snake");
  const ref = useRef<HTMLElement>(null);

  // The terminal can launch a game with `play <name>`.
  useEffect(() => {
    const onPlay = (e: Event) => {
      setActive((e as CustomEvent<GameId>).detail);
      ref.current?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("play", onPlay);
    return () => window.removeEventListener("play", onPlay);
  }, []);

  const game = GAMES.find((g) => g.id === active)!;

  return (
    <section id="playground" ref={ref} className="scroll-mt-20">
      <SectionTitle n="04" title="Playground" />
      <p className="mb-8 max-w-xl text-muted">
        A few tiny games built from scratch. Scores are saved locally, so go ahead and beat your
        best.
      </p>
      <div className="rounded-2xl border border-line bg-card/50 p-4 sm:p-8">
        <div
          role="tablist"
          className="mx-auto mb-6 flex w-fit gap-1 rounded-lg border border-line bg-bg p-1"
        >
          {GAMES.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={active === g.id}
              onClick={() => setActive(g.id)}
              className={`rounded-md px-4 py-1.5 text-sm transition-colors ${
                active === g.id ? "bg-fg text-bg" : "text-muted hover:text-fg"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <p className="mb-6 text-center text-sm text-muted">{game.blurb}</p>
        {active === "snake" && <Snake />}
        {active === "memory" && <Memory />}
        {active === "reaction" && <Reaction />}
      </div>
    </section>
  );
}

export function SectionTitle({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 text-sm font-medium tracking-wide text-muted">
      <span className="font-mono text-accent">{n}</span>
      <span className="uppercase">{title}</span>
      <span className="h-px flex-1 bg-line" />
    </h2>
  );
}
