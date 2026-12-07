"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { emit, playGame, toggleTheme, type GameId } from "@/lib/events";

type Line = { kind: "in" | "out"; content: ReactNode };

const HELP: [string, string][] = [
  ["help", "list commands"],
  ["about", "who I am"],
  ["skills", "what I work with"],
  ["projects", "clients & projects"],
  ["contact", "how to reach me"],
  ["play <snake|memory|reflex>", "launch a game"],
  ["theme", "toggle light / dark"],
  ["clear", "clear the screen"],
  ["exit", "close the terminal"],
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function run(raw: string, close: () => void): ReactNode | "clear" {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  switch (cmd.toLowerCase()) {
    case "":
      return null;
    case "help":
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6">
          {HELP.map(([c, d]) => (
            <div key={c} className="contents">
              <span className="text-accent">{c}</span>
              <span className="text-muted">{d}</span>
            </div>
          ))}
        </div>
      );
    case "about":
    case "whoami":
      return `${profile.name} — ${profile.role}. ${profile.tagline}`;
    case "skills":
      return profile.skills.join(" · ");
    case "ls":
    case "projects":
      return (
        <ul>
          {profile.clients.map((c) => (
            <li key={c.name}>
              <a className="text-accent underline" href={c.href} target="_blank" rel="noreferrer">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      );
    case "contact":
      return (
        <ul>
          <li>
            email: <a className="text-accent underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          {profile.socials.map((s) => (
            <li key={s.label}>
              {s.label.toLowerCase()}:{" "}
              <a className="text-accent underline" href={s.href} target="_blank" rel="noreferrer">
                {s.href}
              </a>
            </li>
          ))}
        </ul>
      );
    case "play": {
      const map: Record<string, GameId> = { snake: "snake", memory: "memory", reflex: "reaction", reaction: "reaction" };
      const g = map[(args[0] ?? "snake").toLowerCase()];
      if (!g) return `unknown game "${args[0]}". try: snake, memory, reflex`;
      playGame(g);
      setTimeout(close, 400);
      return `launching ${args[0] ?? "snake"}…`;
    }
    case "theme":
      return `theme set to ${toggleTheme()}`;
    case "clear":
      return "clear";
    case "exit":
    case "quit":
      close();
      return null;
    case "sudo":
      if (args.join(" ").includes("hire")) {
        emit("confetti");
        setTimeout(() => scrollTo("contact"), 600);
        return "permission granted ✨ redirecting you to my inbox…";
      }
      return "nice try. (hint: sudo hire-me)";
    case "rm":
      return "whoa there. this portfolio is read-only 😅";
    case "cd":
      if (args[0]) scrollTo(args[0].replace(/^[~/.]+/, ""));
      return null;
    case "date":
      return new Date().toString();
    case "echo":
      return args.join(" ");
    default:
      return `command not found: ${cmd}. type "help"`;
  }
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const toggle = () => setOpen((o) => !o);
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable;
      if ((e.key === "`" && !typing) || (e.key === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("terminal", toggle);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("terminal", toggle);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(value, () => setOpen(false));
    if (value.trim()) setHistory((h) => [value, ...h]);
    setHIdx(-1);
    if (out === "clear") setLines([]);
    else
      setLines((l) => [
        ...l,
        { kind: "in", content: value },
        ...(out !== null ? [{ kind: "out" as const, content: out }] : []),
      ]);
    setValue("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const i = Math.max(-1, Math.min(history.length - 1, hIdx + (e.key === "ArrowUp" ? 1 : -1)));
      setHIdx(i);
      setValue(i === -1 ? "" : history[i]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div className="fade-up w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-card shadow-2xl">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <button onClick={() => setOpen(false)} aria-label="Close" className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-400/80" />
          <span className="ml-3 font-mono text-xs text-muted">guest@afaq — zsh</span>
        </div>
        <div
          ref={bodyRef}
          onClick={() => inputRef.current?.focus()}
          className="h-[min(420px,60vh)] overflow-y-auto p-4 font-mono text-sm leading-relaxed"
        >
          <p className="text-muted">
            Welcome! Type <span className="text-accent">help</span> to see what you can do.
          </p>
          {lines.map((l, i) => (
            <div key={i} className="mt-1 break-words">
              {l.kind === "in" ? (
                <>
                  <span className="text-accent">❯</span> {l.content}
                </>
              ) : (
                <div className="text-fg/90">{l.content}</div>
              )}
            </div>
          ))}
          <form onSubmit={submit} className="mt-1 flex items-center gap-2">
            <span className="text-accent">❯</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal input"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent outline-none caret-accent"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
