"use client";

import { useEffect, useState } from "react";
import { useBest } from "@/lib/useBest";

const SYMBOLS = ["TS", "⚛", "▲", "{ }", "#", "λ", "</>", "$_"];
const fewer = (a: number, b: number) => a < b;

type Card = { id: number; s: string };

const shuffle = (): Card[] =>
  [...SYMBOLS, ...SYMBOLS]
    .map((s) => ({ s, k: Math.random() }))
    .sort((a, b) => a.k - b.k)
    .map(({ s }, id) => ({ id, s }));

export default function Memory() {
  // Start unshuffled so server and client render the same; shuffle after mount.
  const [cards, setCards] = useState<Card[]>(() =>
    [...SYMBOLS, ...SYMBOLS].map((s, id) => ({ id, s })),
  );
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [best, submitBest] = useBest("memory", fewer);

  const reset = () => {
    setCards(shuffle());
    setOpen([]);
    setMatched(new Set());
    setMoves(0);
  };
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setCards(shuffle()), []);

  const won = matched.size === SYMBOLS.length;

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || matched.has(cards[i].s)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    const m = moves + 1;
    setMoves(m);
    const [a, b] = next;
    if (cards[a].s === cards[b].s) {
      const nm = new Set(matched).add(cards[a].s);
      setMatched(nm);
      setOpen([]);
      if (nm.size === SYMBOLS.length) submitBest(m);
    } else {
      setTimeout(() => setOpen([]), 750);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[360px] justify-between font-mono text-xs text-muted">
        <span>
          moves <span className="text-fg">{moves}</span>
        </span>
        <span>
          best <span className="text-fg">{best ?? "—"}</span>
        </span>
      </div>
      <div className="grid w-full max-w-[360px] grid-cols-4 gap-2">
        {cards.map((c, i) => {
          const shown = open.includes(i) || matched.has(c.s);
          return (
            <button
              key={c.id}
              onClick={() => flip(i)}
              aria-label={shown ? c.s : "Hidden card"}
              className={`aspect-square rounded-lg border font-mono text-lg transition-all duration-200 ${
                matched.has(c.s)
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : shown
                    ? "border-fg/30 bg-card text-fg"
                    : "border-line bg-card text-muted/40 hover:-translate-y-0.5 hover:border-muted"
              }`}
            >
              {shown ? c.s : "·"}
            </button>
          );
        })}
      </div>
      <div className="h-8 text-sm">
        {won ? (
          <span>
            Cleared in <b>{moves}</b> moves.{" "}
            <button onClick={reset} className="text-accent underline-offset-4 hover:underline">
              Play again
            </button>
          </span>
        ) : (
          <button onClick={reset} className="text-muted hover:text-fg">
            Shuffle
          </button>
        )}
      </div>
    </div>
  );
}
