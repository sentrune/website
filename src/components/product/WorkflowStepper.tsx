"use client";

import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { workflowKindTone, workflowSteps } from "@/content/workflow";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const toneText = {
  observed: "text-info",
  inferred: "text-warn",
  authorized: "text-accent",
  coordinated: "text-info",
  critiqued: "text-warn",
  system: "text-ink-2",
  reviewed: "text-info",
  verified: "text-ok",
} as const;

export function WorkflowStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = workflowSteps[activeIndex];
  const kind = workflowKindTone[active.tone];

  const select = (index: number) => {
    const next = Math.max(0, Math.min(workflowSteps.length - 1, index));
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const current = workflowSteps.findIndex((step) => step.id === active.id);
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        select((current + 1) % workflowSteps.length);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        select((current - 1 + workflowSteps.length) % workflowSteps.length);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(workflowSteps.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-panel shadow-[var(--shadow-panel)]">
      <div className="grid lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="border-b border-line bg-base-raised/60 p-2 lg:border-b-0 lg:border-r lg:p-3">
          <div
            role="tablist"
            aria-label="Sentrune investigation workflow"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-1 lg:gap-0.5"
          >
            {workflowSteps.map((step, index) => {
              const selected = step.id === active.id;
              return (
                <button
                  key={step.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`${baseId}-tab-${step.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-left transition-colors duration-[var(--dur-fast)]",
                    selected
                      ? "bg-panel-2 text-ink"
                      : "text-ink-3 hover:bg-panel/70 hover:text-ink-2",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[0.625rem] tabular-nums",
                      selected ? "text-accent" : "text-ink-3",
                    )}
                  >
                    {step.index}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[0.8125rem] font-medium">
                    {step.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden size-1 rounded-full sm:block",
                      selected ? "bg-accent" : "bg-line-strong",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="relative min-h-[24rem] p-5 sm:p-7 lg:p-8"
        >
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`Stage ${active.index} of 7: ${active.label}. ${active.title}`}
          </p>
          <div key={active.id} className="animate-fade">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge tone={kind.badge} dot>
                  {kind.text}
                </Badge>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-3">
                  {active.index} / 7 · Synthetic example
                </span>
              </div>
              <span
                className={cn(
                  "font-mono text-[0.625rem] uppercase tracking-[0.12em]",
                  toneText[active.tone],
                )}
              >
                {active.kind}
              </span>
            </div>

            <h3 className="type-subsection mt-5 max-w-xl">{active.title}</h3>
            <p className="copy mt-3 max-w-2xl">{active.summary}</p>

            <dl className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line sm:grid-cols-2">
              {active.records.map((record) => (
                <div key={record.label} className="bg-panel p-3">
                  <dt className="mono-label">{record.label}</dt>
                  <dd
                    className={cn(
                      "mt-1.5 font-mono text-[0.6875rem]",
                      record.tone === "ok"
                        ? "text-ok"
                        : record.tone === "warn"
                          ? "text-warn"
                          : record.tone === "crit"
                            ? "text-crit"
                            : record.tone === "accent"
                              ? "text-accent"
                              : "text-ink-2",
                    )}
                  >
                    {record.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-l border-line-accent pl-3.5">
              <p className="mono-label">Why this matters</p>
              <p className="mt-1.5 max-w-2xl text-[0.8125rem] leading-[1.6] text-ink-2">
                {active.note}
              </p>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
            <button
              type="button"
              onClick={() => setActiveIndex((value) => Math.max(0, value - 1))}
              disabled={activeIndex === 0}
              className="inline-flex h-8 items-center gap-1.5 rounded-[6px] px-2 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3 transition-colors duration-[var(--dur-fast)] hover:bg-panel-2 hover:text-ink disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="size-3.5" aria-hidden="true" />
              Previous
            </button>
            <div className="flex items-center gap-1" aria-hidden="true">
              {workflowSteps.map((step, index) => (
                <span
                  key={step.id}
                  className={cn(
                    "h-0.5 rounded-full transition-[background-color,width] duration-[var(--dur-base)]",
                    index === activeIndex ? "w-5 bg-accent" : "w-2 bg-line-strong",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((value) =>
                  Math.min(workflowSteps.length - 1, value + 1),
                )
              }
              disabled={activeIndex === workflowSteps.length - 1}
              className="inline-flex h-8 items-center gap-1.5 rounded-[6px] px-2 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3 transition-colors duration-[var(--dur-fast)] hover:bg-panel-2 hover:text-ink disabled:pointer-events-none disabled:opacity-35"
            >
              Next
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
