"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import {
  isTheme,
  syncThemeColorMeta,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

const THEME_EVENT = "sentrune-theme-change";

function readDocumentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.dataset.theme;
  if (isTheme(attr)) return attr;
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }
  return "dark";
}

function applyThemeToDocument(theme: Theme, animate: boolean) {
  const root = document.documentElement;
  const reducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  if (animate && !reducedMotion) {
    root.setAttribute("data-theme-transition", "");
    window.setTimeout(() => {
      root.removeAttribute("data-theme-transition");
    }, 220);
  }

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  syncThemeColorMeta(theme);
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY && isTheme(event.newValue)) {
      applyThemeToDocument(event.newValue, false);
      callback();
    }
  };

  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): Theme {
  return readDocumentTheme();
}

function getServerSnapshot(): Theme | null {
  return null;
}

export function ThemeToggle() {
  const pathname = usePathname();
  const activeTheme = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  /* Keep all <meta name="theme-color"> tags synchronized with the active
     theme across initial hydration and client-side App Router transitions. */
  useEffect(() => {
    syncThemeColorMeta(readDocumentTheme());
  }, [pathname, activeTheme]);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: light)");
    if (!media) return;

    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (isTheme(stored)) {
          syncThemeColorMeta(stored);
          return;
        }
      } catch {
        // Ignore storage restrictions
      }
      const next: Theme = event.matches ? "light" : "dark";
      applyThemeToDocument(next, true);
      window.dispatchEvent(new Event(THEME_EVENT));
    };

    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  const selectTheme = (next: Theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted environments
    }
    applyThemeToDocument(next, true);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center rounded-[9px] border border-line-strong bg-panel p-0.5 shadow-[0_1px_0_var(--line-subtle)_inset]"
    >
      <button
        type="button"
        aria-pressed={activeTheme === "light"}
        onClick={() => selectTheme("light")}
        className={cn(
          "inline-flex min-h-10 items-center gap-1.5 rounded-[7px] px-3 text-[0.8125rem] font-medium transition-[color,background-color,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease-out)] sm:min-h-7 sm:px-2.5",
          activeTheme === "light"
            ? "bg-panel-2 text-ink shadow-[0_1px_2px_rgb(0_0_0/0.08)] ring-1 ring-line-strong"
            : "text-ink-3 hover:text-ink",
        )}
      >
        <Sun className="size-3.5" aria-hidden="true" />
        <span>Light</span>
      </button>
      <button
        type="button"
        aria-pressed={activeTheme === "dark"}
        onClick={() => selectTheme("dark")}
        className={cn(
          "inline-flex min-h-10 items-center gap-1.5 rounded-[7px] px-3 text-[0.8125rem] font-medium transition-[color,background-color,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease-out)] sm:min-h-7 sm:px-2.5",
          activeTheme === "dark"
            ? "bg-panel-2 text-ink shadow-[0_1px_2px_rgb(0_0_0/0.25)] ring-1 ring-line-strong"
            : "text-ink-3 hover:text-ink",
        )}
      >
        <Moon className="size-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
