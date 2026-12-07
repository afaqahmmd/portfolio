"use client";

import { useCallback, useEffect, useState } from "react";

/** Persisted best score. `better(a, b)` decides whether a beats b. */
export function useBest(key: string, better: (a: number, b: number) => boolean) {
  const [best, setBest] = useState<number | null>(null);

  useEffect(() => {
    const v = localStorage.getItem(`best:${key}`);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (v !== null) setBest(Number(v));
  }, [key]);

  const submit = useCallback(
    (score: number) => {
      setBest((prev) => {
        if (prev === null || better(score, prev)) {
          localStorage.setItem(`best:${key}`, String(score));
          return score;
        }
        return prev;
      });
    },
    [key, better],
  );

  return [best, submit] as const;
}
