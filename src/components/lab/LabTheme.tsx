"use client";

import { useSyncExternalStore } from "react";

const KEY = "sentrune-theme";
const EVENT = "sentrune-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

function snapshot(): "dark" | "light" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function serverSnapshot(): null {
  return null;
}

export function LabTheme({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
    >
      {theme === null ? "Theme" : theme === "light" ? "Dark" : "Light"}
      <span aria-hidden="true">◐</span>
    </button>
  );
}
