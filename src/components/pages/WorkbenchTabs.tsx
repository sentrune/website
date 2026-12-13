"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type WorkbenchPanel = {
  id: string;
  label: string;
  hint: string;
  content: ReactNode;
};

/* The product workbench is a real tablist, not three screenshots stacked on a
   page. Only one record is visible at a time; all panels stay in the DOM so the
   content remains crawlable. */
export function WorkbenchTabs({
  panels,
}: {
  panels: readonly WorkbenchPanel[];
}) {
  const [active, setActive] = useState(panels[0]?.id);
  const baseId = useId().replace(/:/g, "");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    panels.findIndex((panel) => panel.id === active),
  );

  function select(index: number) {
    const next = (index + panels.length) % panels.length;
    setActive(panels[next].id);
    tabs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        select(activeIndex + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        select(activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(panels.length - 1);
        break;
      default:
        break;
    }
  }

  return (
    <div className="pg-wb">
      <div
        className="pg-wb-tabs"
        role="tablist"
        aria-label="Product surfaces"
        onKeyDown={onKeyDown}
      >
        {panels.map((panel, index) => (
          <button
            key={panel.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            id={`${baseId}-tab-${panel.id}`}
            type="button"
            role="tab"
            aria-selected={panel.id === active}
            aria-controls={`${baseId}-panel-${panel.id}`}
            tabIndex={panel.id === active ? 0 : -1}
            className="pg-wb-tab"
            onClick={() => setActive(panel.id)}
          >
            <b>{panel.label}</b>
            <span>{panel.hint}</span>
          </button>
        ))}
      </div>

      {panels.map((panel) => (
        <div
          key={panel.id}
          id={`${baseId}-panel-${panel.id}`}
          className="pg-wb-panel"
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${panel.id}`}
          tabIndex={0}
          hidden={panel.id !== active}
        >
          {panel.content}
        </div>
      ))}
    </div>
  );
}
