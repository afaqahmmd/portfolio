// Tiny cross-component event bus (terminal ⇄ games ⇄ easter eggs).
export type GameId = "snake" | "memory" | "reaction";

export const emit = (name: "confetti" | "terminal") =>
  window.dispatchEvent(new Event(name));

export const playGame = (id: GameId) =>
  window.dispatchEvent(new CustomEvent<GameId>("play", { detail: id }));

export function toggleTheme(): "light" | "dark" {
  const el = document.documentElement;
  const next = el.classList.toggle("light") ? "light" : "dark";
  try {
    localStorage.setItem("theme", next);
  } catch {}
  window.dispatchEvent(new Event("themechange"));
  return next;
}

export const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();
