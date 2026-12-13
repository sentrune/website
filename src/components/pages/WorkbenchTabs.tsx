"use client";

import { useId, useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { usePanelTransition } from "./usePanelTransition";

export type WorkbenchPanel = {
  id: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  content: ReactNode;
};

const workbenchChange = "sentrune-workbench-change";

function subscribeToSelection(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener(workbenchChange, update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener(workbenchChange, update);
  };
}

const serverSelection = () => null;

export function WorkbenchTabs({
  panels,
  label,
  queryKey,
  variant = "workbench",
}: {
  panels: readonly [WorkbenchPanel, ...WorkbenchPanel[]];
  label: string;
  queryKey: string;
  variant?: "workbench" | "outcomes" | "specialists";
}) {
  const selection = useSyncExternalStore(
    subscribeToSelection,
    () => new URLSearchParams(window.location.search).get(queryKey),
    serverSelection,
  );
  const activeIndex = Math.max(0, panels.findIndex((panel) => panel.id === selection));
  const { frame, captureHeight } = usePanelTransition(activeIndex);
  const baseId = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function select(index: number, focus = false) {
    const next = (index + panels.length) % panels.length;
    const url = new URL(window.location.href);
    if (next !== activeIndex) {
      captureHeight();
      url.searchParams.set(queryKey, panels[next].id);
      window.history.pushState(null, "", url);
      window.dispatchEvent(new Event(workbenchChange));
    }
    if (focus) tabs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const indexes: Record<string, number> = {
      ArrowDown: activeIndex + 1,
      ArrowUp: activeIndex - 1,
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: panels.length - 1,
    };
    const next = indexes[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    select(next, true);
  }

  return (
    <div ref={frame} className={`product-tabs product-tabs-${variant}`}>
      <div className="product-tabs-list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {panels.map((panel, index) => (
          <button
            key={panel.id}
            ref={(element) => { tabs.current[index] = element; }}
            id={`${baseId}-tab-${panel.id}`}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`${baseId}-panel-${panel.id}`}
            tabIndex={index === activeIndex ? 0 : -1}
            className="product-tab"
            onClick={() => select(index)}
          >
            {panel.icon}
            <span>
              <b>{panel.label}</b>
              {panel.hint && <small>{panel.hint}</small>}
            </span>
          </button>
        ))}
      </div>
      {panels.map((panel, index) => (
        <div
          key={panel.id}
          id={`${baseId}-panel-${panel.id}`}
          className="product-tab-panel"
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${panel.id}`}
          tabIndex={0}
          hidden={index !== activeIndex}
        >
          {panel.content}
        </div>
      ))}
    </div>
  );
}
