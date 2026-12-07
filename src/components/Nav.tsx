"use client";

import { useEffect, useState } from "react";
import { emit, toggleTheme } from "@/lib/events";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#clients", label: "Clients" },
  { href: "#projects", label: "Projects" },
  { href: "#playground", label: "Play" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sync = () => setLight(document.documentElement.classList.contains("light"));
    const onScroll = () => setScrolled(window.scrollY > 12);
    sync();
    onScroll();
    window.addEventListener("themechange", sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("themechange", sync);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-accent">~/</span>afaq
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => emit("terminal")}
            className="rounded-md px-2.5 py-1.5 font-mono text-sm text-muted transition-colors hover:text-fg"
            aria-label="Open terminal"
            title="Open terminal ( ` )"
          >
            &gt;_
          </button>
          <button
            onClick={() => setLight(toggleTheme() === "light")}
            className="rounded-md px-2.5 py-1.5 text-sm text-muted transition-colors hover:text-fg"
            aria-label="Toggle theme"
          >
            {light ? "☾" : "☀"}
          </button>
        </div>
      </nav>
    </header>
  );
}
