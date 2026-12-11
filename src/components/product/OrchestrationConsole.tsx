"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  ChevronRight,
  GitBranch,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import {
  coordinatorRunMeta,
  criticRun,
  dispatchedSpecialists,
  specialistRoster,
  teamStages,
  type SpecialistId,
} from "@/content/ai-team";
import { cn } from "@/lib/utils";

function statusFor(specialistId: SpecialistId, stageIndex: number) {
  if (!dispatchedSpecialists.includes(specialistId)) {
    return { label: "Not dispatched", tone: "muted" as const };
  }
  if (stageIndex === 0) return { label: "Queued", tone: "muted" as const };
  if (stageIndex === 1) return { label: "Dispatched", tone: "accent" as const };
  if (stageIndex === 2) {
    return { label: "Evidence returned", tone: "info" as const };
  }
  if (stageIndex === 3) {
    return { label: "Held for synthesis", tone: "muted" as const };
  }
  return { label: "Synthesized", tone: "ok" as const };
}

function criticStatus(stageIndex: number) {
  if (stageIndex < 2) {
    return { label: "Conditional · critical only", tone: "muted" as const };
  }
  if (stageIndex === 2) return { label: "Queued", tone: "warn" as const };
  return { label: "Audited · supported", tone: "ok" as const };
}

const toneClass = {
  muted: "border-console-line text-console-ink-3",
  accent: "border-line-accent text-accent",
  info: "border-info/40 text-info",
  ok: "border-ok/40 text-ok",
  warn: "border-warn/40 text-warn",
} as const;

export function OrchestrationConsole({
  initialStage = 0,
}: {
  initialStage?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(initialStage);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = teamStages[activeIndex];

  const select = (index: number) => {
    const next = (index + teamStages.length) % teamStages.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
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
        select(teamStages.length - 1);
        break;
      default:
        break;
    }
  };

  const critic = criticStatus(activeIndex);

  return (
    <figure
      aria-label="Illustrative coordinator run showing conditional specialist delegation and a critic audit"
      aria-describedby={`${baseId}-note`}
      data-nosnippet="true"
      className="relative min-w-0 select-none"
    >
      <p id={`${baseId}-note`} className="sr-only">
        Illustrative product demonstration using synthetic incident data. Not
        real customer data or live telemetry.
      </p>

      <div className="overflow-hidden rounded-[var(--radius-md)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-panel)]">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-console-line bg-console-bar px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 text-[0.75rem] font-medium text-console-ink-3">
            <Sparkles className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span className="text-console-ink">Coordinator run</span>
            <span className="truncate font-mono text-[0.6875rem]">
              {coordinatorRunMeta.runId}
            </span>
            <ChevronRight className="hidden size-3 sm:block" aria-hidden="true" />
            <span className="hidden font-mono text-[0.6875rem] sm:inline">
              {coordinatorRunMeta.workspace}
            </span>
          </div>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-console-ink-3">
            Illustrative example · synthetic data
          </p>
        </div>

        <dl className="grid grid-cols-2 divide-x divide-y divide-console-line border-b border-console-line sm:grid-cols-4 sm:divide-y-0">
          {[
            ["Incident", coordinatorRunMeta.incidentId],
            ["Host", coordinatorRunMeta.host],
            ["Service", coordinatorRunMeta.service],
            ["Severity", coordinatorRunMeta.severity],
          ].map(([label, value], index) => (
            <div key={label} className="min-w-0 px-4 py-2.5">
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-console-ink-3">
                {label}
              </dt>
              <dd
                className={cn(
                  "mt-0.5 truncate font-mono text-[0.75rem] text-console-ink",
                  index === 3 && "text-crit",
                )}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-console-line bg-console-bar/40 px-4 py-2 sm:px-5">
          <p className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-console-ink-3">
            <GitBranch className="size-3" aria-hidden="true" />
            Run stages
          </p>
          <p className="font-mono text-[0.625rem] text-console-ink-3">
            Conditional routing · {dispatchedSpecialists.length} of{" "}
            {specialistRoster.length} specialists dispatched
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Coordinator run stages"
          onKeyDown={onKeyDown}
          className="grid grid-cols-2 gap-px border-b border-console-line bg-console-line sm:grid-cols-5"
        >
          {teamStages.map((stage, index) => {
            const selected = index === activeIndex;
            const passed = index < activeIndex;
            return (
              <button
                key={stage.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex min-h-[4.25rem] flex-col items-start justify-start gap-0.5 border-t-2 px-3 py-2.5 text-left transition-colors duration-[var(--dur-fast)]",
                  selected
                    ? "border-accent bg-console-surface-2 text-console-ink"
                    : "border-transparent bg-console-bg text-console-ink-3 hover:bg-console-surface/50 hover:text-console-ink-2",
                  index === teamStages.length - 1 && "col-span-2 sm:col-span-1",
                )}
              >
                <span
                  className={cn(
                    "flex items-center gap-1.5 font-mono text-[0.625rem] tabular-nums",
                    selected ? "text-accent" : "text-console-ink-3",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full",
                      selected
                        ? "bg-accent"
                        : passed
                          ? "bg-ok/70"
                          : "bg-console-ink-3/40",
                    )}
                  />
                  {stage.index}
                </span>
                <span
                  className={cn(
                    "text-[0.8125rem] font-medium leading-[1.2]",
                    selected && "text-console-ink",
                  )}
                >
                  {stage.label}
                </span>
                <span className="text-[0.6875rem] leading-[1.3] text-console-ink-3">
                  {stage.short}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className="min-w-0"
        >
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`Stage ${active.index} of 5: ${active.label}. ${active.summary}`}
          </p>

          <div key={active.id} className="animate-fade p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-console-ink-3">
                Stage {active.index} · {active.label}
              </p>
              <time className="font-mono text-[0.6875rem] tabular-nums text-console-ink-3">
                {active.at}
              </time>
            </div>
            <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-[1.55] text-console-ink-2">
              {active.summary}
            </p>

            <div className="mt-3 rounded-[var(--radius-xs)] border border-console-line bg-console-code px-3 py-2 font-mono text-[0.75rem] leading-[1.5] text-console-ink-2">
              <span className="text-accent">coordinator</span>
              <span className="text-console-ink-3"> $ </span>
              {active.log}
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-console-ink-3">
                  <Users className="size-3" aria-hidden="true" />
                  Specialist roster
                </p>
              </div>
              <ul className="mt-1 divide-y divide-console-line border-y border-console-line">
                {specialistRoster.map((specialist) => {
                  const status = statusFor(specialist.id, activeIndex);
                  return (
                    <li
                      key={specialist.id}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2"
                    >
                      <div className="flex min-w-0 items-baseline gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            status.tone === "accent"
                              ? "bg-accent"
                              : status.tone === "info"
                                ? "bg-info"
                                : status.tone === "ok"
                                  ? "bg-ok"
                                  : "bg-console-ink-3/40",
                          )}
                        />
                        <span className="text-[0.8125rem] font-medium text-console-ink">
                          {specialist.name}
                        </span>
                        <span className="hidden font-mono text-[0.6875rem] text-console-ink-3 sm:inline">
                          {specialist.domain}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded border px-1.5 py-0.5 font-mono text-[0.625rem]",
                          toneClass[status.tone],
                        )}
                      >
                        {status.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-3 rounded-[var(--radius-xs)] border border-console-line bg-console-surface/40 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-console-ink">
                  <ShieldAlert className="size-3.5 text-warn" aria-hidden="true" />
                  Critic
                </p>
                <span
                  className={cn(
                    "rounded border px-1.5 py-0.5 font-mono text-[0.625rem]",
                    toneClass[critic.tone],
                  )}
                >
                  {critic.label}
                </span>
              </div>
              <p className="mt-1.5 text-[0.75rem] leading-[1.5] text-console-ink-3">
                {activeIndex >= 3
                  ? `${criticRun.verdict}. ${criticRun.scope}.`
                  : "Runs after root-cause analysis for critical-severity incidents. It audits supplied evidence only and cannot query a host."}
              </p>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-console-ink-3">
                Stage output
              </p>
              <ul
                className={cn(
                  "mt-2 grid gap-px overflow-hidden rounded-[var(--radius-xs)] border border-console-line bg-console-line",
                  active.artifacts.length === 4
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-3",
                )}
              >
                {active.artifacts.map((artifact) => (
                  <li key={artifact.id} className="min-w-0 bg-console-bg p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate font-mono text-[0.625rem] uppercase tracking-[0.06em] text-console-ink-3">
                        {artifact.label}
                      </span>
                      <span className="font-mono text-[0.625rem] text-console-ink-3">
                        {artifact.id}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 text-[0.75rem] leading-[1.45] text-console-ink",
                        artifact.tone === "accent" && "text-accent",
                        artifact.tone === "ok" && "text-ok",
                        artifact.tone === "warn" && "text-warn",
                      )}
                    >
                      {artifact.value}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 flex flex-col gap-1 border-t border-line px-0.5 pt-2.5 text-[0.75rem] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <span>
          Coordinator view · specialists are read-only; the critic audits
          critical-severity diagnoses
        </span>
        <span>No host change is authorized by this view</span>
      </figcaption>
    </figure>
  );
}
