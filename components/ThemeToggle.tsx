"use client";

import { useSyncExternalStore } from "react";

const eventName = "portfolio-theme-change";
const storageKey = "portfolio-theme";
type Theme = "light" | "dark";

function preferredTheme(): Theme {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#faf6f2" : "#171419");
  window.dispatchEvent(new Event(eventName));
}

function subscribe(onChange: () => void) {
  const query = matchMedia("(prefers-color-scheme: light)");
  const sync = () => applyTheme(preferredTheme());
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) sync();
  };
  window.addEventListener(eventName, onChange);
  window.addEventListener("storage", onStorage);
  query.addEventListener("change", sync);
  // Sync browser chrome and recover if the initial script was blocked.
  sync();
  return () => {
    window.removeEventListener(eventName, onChange);
    window.removeEventListener("storage", onStorage);
    query.removeEventListener("change", sync);
  };
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as Theme);

  function toggle(button: HTMLButtonElement) {
    const next = getTheme() === "light" ? "dark" : "light";
    const update = () => {
      try { localStorage.setItem(storageKey, next); } catch {}
      applyTheme(next);
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update();
      return;
    }
    const root = document.documentElement;
    if (root.classList.contains("theme-changing")) return;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--theme-origin", `${x}px ${y}px`);
    root.style.setProperty("--theme-radius", `${radius}px`);
    root.classList.add("theme-changing");
    const transition = document.startViewTransition(update);
    transition.finished.catch(() => {}).finally(() => {
      root.classList.remove("theme-changing");
      root.style.removeProperty("--theme-origin");
      root.style.removeProperty("--theme-radius");
    });
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Light mode"
      aria-pressed={theme === "light"}
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      onClick={(event) => toggle(event.currentTarget)}
    >
      <span className="theme-track" aria-hidden="true">
        <span className="theme-thumb" />
        <svg className="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <svg className="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M20.5 14.1A8.7 8.7 0 0 1 9.9 3.5 8.7 8.7 0 1 0 20.5 14.1Z" />
        </svg>
      </span>
    </button>
  );
}
