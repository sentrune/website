"use client";

import { useCallback, useEffect, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, SunMoon } from "lucide-react";
import { HeroConceptA } from "@/components/prototype/HeroConceptA";
import { HeroConceptB } from "@/components/prototype/HeroConceptB";
import {
  isTheme,
  syncThemeColorMeta,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

type HeroVariantId = "v2" | "a" | "b";

const variants: ReadonlyArray<{
  id: HeroVariantId;
  shortLabel: string;
  fullLabel: string;
}> = [
  { id: "v2", shortLabel: "V2.2", fullLabel: "V2.2 · Current baseline" },
  { id: "a", shortLabel: "Concept A", fullLabel: "A · Linear × Vercel" },
  { id: "b", shortLabel: "Concept B", fullLabel: "B · incident.io × Better Stack" },
];

function parseVariant(raw: string | null): HeroVariantId {
  const normalized = raw?.trim().toLowerCase();
  if (normalized === "a" || normalized === "concept-a") return "a";
  if (normalized === "b" || normalized === "concept-b") return "b";
  return "v2";
}

function flipDocumentTheme() {
  if (typeof document === "undefined") return;
  const current = document.documentElement.dataset.theme;
  const next: Theme = isTheme(current) && current === "light" ? "dark" : "light";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted contexts
  }
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  syncThemeColorMeta(next);
  window.dispatchEvent(new Event("sentrune-theme-change"));
}

export function HeroPrototypeHost({ baseline }: { baseline: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const current = parseVariant(
    searchParams.get("variant") ?? searchParams.get("hero"),
  );
  const hideChrome = searchParams.get("capture") === "1";

  const selectVariant = useCallback(
    (next: HeroVariantId) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("hero");
      if (next === "v2") {
        params.delete("variant");
      } else {
        params.set("variant", next);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  const cycle = useCallback(
    (delta: number) => {
      const idx = variants.findIndex((item) => item.id === current);
      const nextIdx = (idx + delta + variants.length) % variants.length;
      selectVariant(variants[nextIdx].id);
    },
    [current, selectVariant],
  );

  useEffect(() => {
    if (hideChrome) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        target !== document.body &&
        target.tagName !== "MAIN" &&
        (target.closest("input,textarea,select,[contenteditable],[role='tablist'],button,a") !==
          null)
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        cycle(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        cycle(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycle, hideChrome]);

  const activeMeta =
    variants.find((item) => item.id === current) ?? variants[0];

  return (
    <>
      {current === "a" ? (
        <HeroConceptA />
      ) : current === "b" ? (
        <HeroConceptB />
      ) : (
        baseline
      )}

      {!hideChrome ? (
        <aside
          aria-label="Hero prototype switcher"
          className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-line-strong bg-panel/95 px-2 py-1.5 shadow-[var(--shadow-float)] backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Previous hero concept"
            onClick={() => cycle(-1)}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-panel-2 hover:text-ink"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          <div className="hidden items-center gap-1 sm:flex">
            {variants.map((item) => {
              const active = item.id === current;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectVariant(item.id)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3 py-1 font-mono text-[0.6875rem] font-medium transition-colors",
                    active
                      ? "bg-accent text-accent-ink"
                      : "text-ink-2 hover:bg-panel-2 hover:text-ink",
                  )}
                >
                  {item.id === "v2" ? item.shortLabel : item.fullLabel}
                </button>
              );
            })}
          </div>

          <span className="px-2 font-mono text-[0.6875rem] font-medium whitespace-nowrap text-ink sm:hidden">
            {activeMeta.fullLabel}
          </span>

          <button
            type="button"
            aria-label="Next hero concept"
            onClick={() => cycle(1)}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-panel-2 hover:text-ink"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>

          <span
            aria-hidden="true"
            className="mx-0.5 h-4 w-px shrink-0 bg-line-strong"
          />

          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={flipDocumentTheme}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-panel-2 hover:text-ink"
          >
            <SunMoon className="size-4" aria-hidden="true" />
          </button>
        </aside>
      ) : null}
    </>
  );
}
