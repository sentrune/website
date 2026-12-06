"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  History,
  LockKeyhole,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  heroApprovalSafeguards,
  heroAuditTrail,
  heroCheckDetails,
  heroClearedSummary,
  heroFootnotes,
  heroIncident,
  heroObservedChecks,
} from "@/content/hero-incident";
import { cn } from "@/lib/utils";

type WorkspaceLens = "diagnosis" | "checks" | "governance";

const workspaceLenses: ReadonlyArray<{ id: WorkspaceLens; label: string }> = [
  { id: "diagnosis", label: "Diagnosis" },
  { id: "checks", label: "Host checks (4)" },
  { id: "governance", label: "Audit log" },
];

function toneDotClass(tone: "crit" | "warn" | "ok" | "info" | "accent") {
  switch (tone) {
    case "crit":
      return "bg-crit";
    case "warn":
      return "bg-warn";
    case "ok":
      return "bg-ok";
    case "info":
      return "bg-info";
    case "accent":
      return "bg-accent";
  }
}

function toneTextClass(tone: "crit" | "warn" | "ok" | "info" | "accent") {
  switch (tone) {
    case "crit":
      return "text-crit";
    case "warn":
      return "text-warn";
    case "ok":
      return "text-ok";
    case "info":
      return "text-info";
    case "accent":
      return "text-accent";
  }
}

function approvalChipClass(tone: "warn" | "neutral") {
  return tone === "warn"
    ? "border-warn/40 bg-warn-soft text-warn"
    : "border-console-line bg-console-surface text-console-ink-2";
}

export function HeroV2() {
  const [lens, setLens] = useState<WorkspaceLens>("diagnosis");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % workspaceLenses.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + workspaceLenses.length) % workspaceLenses.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = workspaceLenses.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setLens(workspaceLenses[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-line bg-base">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(54%_46%_at_50%_0%,var(--accent-soft),transparent_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[15rem] h-[28rem] bg-[radial-gradient(46%_40%_at_50%_50%,var(--accent-soft),transparent_76%)] opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1200px] -translate-x-1/2 border-x border-line-subtle xl:block"
      />

      <div className="container-x relative pb-8 pt-6 sm:pb-11 sm:pt-9 lg:pb-12 lg:pt-10">
        <div className="mx-auto flex max-w-[54rem] flex-col items-center text-center animate-rise">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-line-strong bg-panel px-3.5 py-1 shadow-[0_1px_0_var(--line-subtle)_inset]">
            <span
              aria-hidden="true"
              className="live-dot inline-block size-1.5 rounded-full bg-accent"
            />
            <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.09em] text-accent">
              AI infrastructure engineer for Linux
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-line-strong sm:inline-block"
            />
            <span className="hidden font-mono text-[0.6875rem] text-ink-3 sm:inline">
              Human-governed remediation
            </span>
          </div>

          <h1 className="mt-3.5 max-w-[16ch] font-display text-[clamp(2.25rem,4.6vw,4.125rem)] font-[560] leading-[1.02] tracking-[-0.044em] text-ink text-balance sm:mt-4 sm:max-w-[22ch]">
            <span className="sm:whitespace-nowrap">
              Your infrastructure deserves
            </span>{" "}
            <span className="sm:whitespace-nowrap">more than alerts.</span>
          </h1>

          <p className="mt-3 max-w-[38rem] text-[clamp(1.03125rem,1.25vw,1.15rem)] leading-[1.58] tracking-[-0.012em] text-ink-2 text-pretty sm:mt-3.5">
            Sentrune investigates Linux service failures with read-only host
            diagnostics, separates AI analysis from observed facts, and holds
            every production change for human approval.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-5">
            <Button href={siteConfig.links.earlyAccess} size="lg">
              Request early access
              <ArrowRight
                className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button
              href="#incident-experience"
              size="lg"
              variant="secondary"
            >
              Explore an investigation
              <ArrowDownRight
                className="size-4 text-ink-3"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>

        <figure
          aria-labelledby={`${baseId}-workspace-heading`}
          className="relative mx-auto mt-6 w-full min-w-0 animate-rise sm:mt-8 lg:mt-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 -top-2 hidden size-4 items-center justify-center font-mono text-[0.75rem] text-ink-3 xl:flex"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-2 hidden size-4 items-center justify-center font-mono text-[0.75rem] text-ink-3 xl:flex"
          >
            +
          </span>

          <div className="relative rounded-[20px] border border-line bg-panel/70 p-1.5 shadow-[var(--shadow-float)] sm:p-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[14%] -top-px h-px bg-[linear-gradient(to_right,transparent,var(--line-accent),transparent)]"
            />

            <div className="overflow-hidden rounded-[14px] border border-console-line-strong bg-console-bg">
              <div className="flex flex-col gap-2 border-b border-console-line bg-console-bar px-3.5 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-5">
                <div className="flex min-w-0 items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <LogoMark className="size-4 shrink-0" />
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.8125rem]">
                      <span className="font-[560] tracking-[-0.015em] text-console-ink">
                        Sentrune Manager
                      </span>
                      <span className="text-console-ink-3" aria-hidden="true">
                        /
                      </span>
                      <span className="hidden font-mono text-[0.75rem] text-console-ink-2 sm:inline">
                        {heroIncident.workspace}
                      </span>
                      <span
                        className="hidden text-console-ink-3 sm:inline"
                        aria-hidden="true"
                      >
                        /
                      </span>
                      <span className="whitespace-nowrap font-mono text-[0.75rem] font-medium text-console-ink">
                        {heroIncident.id}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[0.75rem] uppercase tracking-[0.05em] text-console-ink-2 sm:hidden">
                    Synthetic
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div
                    role="tablist"
                    aria-label="Investigation workspace view"
                    className="grid w-full grid-cols-3 items-center rounded-[8px] border border-console-line bg-console-bg p-0.5 sm:inline-flex sm:w-auto"
                  >
                    {workspaceLenses.map((item, idx) => {
                      const active = lens === item.id;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            tabRefs.current[idx] = el;
                          }}
                          id={`${baseId}-tab-${item.id}`}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-controls={`${baseId}-panel-${item.id}`}
                          tabIndex={active ? 0 : -1}
                          onClick={() => setLens(item.id)}
                          onKeyDown={(e) => handleTabKeyDown(e, idx)}
                          className={cn(
                            "min-h-8 whitespace-nowrap rounded-[6px] px-2 py-1 text-center text-[0.8125rem] font-medium transition-colors duration-[var(--dur-fast)] sm:min-h-7 sm:px-2.5",
                            active
                              ? "bg-console-surface-2 text-console-ink shadow-[0_1px_0_var(--line-subtle)_inset]"
                              : "text-console-ink-3 hover:text-console-ink",
                          )}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3 lg:inline">
                    {heroIncident.attribution}
                  </span>
                </div>
              </div>

              <div className="grid lg:grid-cols-[2.75rem_minmax(0,1.32fr)_minmax(0,0.68fr)]">
                <div
                  aria-hidden="true"
                  className="hidden flex-col items-center justify-between border-r border-console-line bg-console-bar/55 py-4 lg:flex"
                >
                  <div className="flex flex-col items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-[7px] border border-line-accent bg-accent-soft text-accent">
                      <Activity className="size-3.5" />
                    </span>
                    <span className="flex size-7 items-center justify-center rounded-[7px] text-console-ink-3">
                      <Server className="size-3.5" />
                    </span>
                    <span className="flex size-7 items-center justify-center rounded-[7px] text-console-ink-3">
                      <ShieldCheck className="size-3.5" />
                    </span>
                  </div>
                  <span className="flex size-7 items-center justify-center rounded-[7px] text-console-ink-3">
                    <History className="size-3.5" />
                  </span>
                </div>

                <div className="min-w-0 border-b border-console-line p-4 sm:p-5 lg:border-b-0 lg:border-r lg:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="crit" dot size="md">
                        Service stopped
                      </Badge>
                      <span className="whitespace-nowrap font-mono text-[0.75rem] font-medium text-console-ink">
                        {heroIncident.service}
                      </span>
                      <span
                        className="hidden text-console-ink-3 sm:inline"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="whitespace-nowrap font-mono text-[0.75rem] text-console-ink-2">
                        {heroIncident.host}
                      </span>
                      <span
                        className="text-console-ink-3 sm:hidden"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="font-mono text-[0.75rem] text-console-ink-3 numeric sm:hidden">
                        {heroIncident.detectedAt}
                      </span>
                      <span
                        className="hidden text-console-ink-3 sm:inline"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="hidden text-[0.75rem] text-console-ink-3 sm:inline">
                        {heroIncident.os}
                      </span>
                    </div>
                    <span className="hidden font-mono text-[0.75rem] text-console-ink-3 numeric sm:inline">
                      {heroIncident.detectedAt}
                    </span>
                  </div>

                  <h2
                    id={`${baseId}-workspace-heading`}
                    className="mt-2.5 text-[1.15rem] font-[560] leading-[1.22] tracking-[-0.024em] text-console-ink sm:text-[1.375rem] lg:text-[1.45rem]"
                  >
                    HTTPS worker exited during reload on web-edge-03
                  </h2>

                  {lens === "diagnosis" ? (
                    <div
                      id={`${baseId}-panel-diagnosis`}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-tab-diagnosis`}
                      className="mt-3 space-y-3 sm:mt-4 animate-fade"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-info">
                            <FileSearch
                              className="size-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            Observed host facts
                          </span>
                          <span className="hidden font-mono text-[0.6875rem] text-console-ink-3 sm:inline">
                            Read-only Linux checks
                          </span>
                        </div>

                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {heroObservedChecks.map((metric) => (
                            <div
                              key={metric.id}
                              className={cn(
                                "min-w-0 rounded-[9px] border border-console-line bg-console-surface/80 px-3 py-1.5 sm:px-3.5 sm:py-2.5",
                                metric.tone === "ok" && "hidden sm:block",
                              )}
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="truncate text-[0.8125rem] text-console-ink-3">
                                  {metric.label}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "size-1.5 shrink-0 rounded-full",
                                    toneDotClass(metric.tone),
                                  )}
                                />
                              </div>
                              <p
                                className={cn(
                                  "mt-0.5 text-[0.875rem] font-[560] leading-[1.3] tracking-[-0.01em] sm:text-[0.9375rem]",
                                  metric.tone === "ok"
                                    ? "text-console-ink"
                                    : toneTextClass(metric.tone),
                                )}
                              >
                                {metric.value}
                              </p>
                              <p className="mt-0.5 hidden font-mono text-[0.6875rem] text-console-ink-3 sm:block">
                                {metric.source}
                              </p>
                            </div>
                          ))}
                        </div>
                        <p className="mt-2 flex items-start gap-1.5 text-[0.75rem] leading-[1.45] text-console-ink-3 sm:hidden">
                          <span
                            aria-hidden="true"
                            className="mt-[0.4rem] size-1.5 shrink-0 rounded-full bg-ok"
                          />
                          {heroClearedSummary}
                        </p>
                      </div>

                      <div className="rounded-[10px] border border-console-line border-l-[3px] border-l-warn bg-console-surface px-3.5 py-3 sm:px-4 sm:py-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-warn">
                            <Sparkles
                              className="size-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            AI analysis · Hypothesis
                          </span>
                          <Badge tone="warn" size="md">
                            Tentative · 3 ruled out
                          </Badge>
                        </div>
                        <p className="mt-2 text-[0.875rem] leading-[1.56] text-console-ink sm:text-[0.9375rem]">
                          Most likely a reload socket race on :443: the incoming
                          worker exited while the previous worker was still
                          draining. Configuration, TLS and disk are ruled out. A
                          restart is proposed, pending human approval — no change
                          has executed.
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {lens === "checks" ? (
                    <div
                      id={`${baseId}-panel-checks`}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-tab-checks`}
                      className="mt-4 animate-fade"
                    >
                      <div className="divide-y divide-console-line rounded-[10px] border border-console-line bg-console-surface/75">
                        {heroCheckDetails.map((row) => (
                          <div
                            key={row.check}
                            className="flex flex-col gap-1 px-3.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                          >
                            <div className="min-w-0">
                              <p className="text-[0.875rem] font-[560] text-console-ink">
                                {row.check}
                              </p>
                              <p className="text-[0.875rem] leading-[1.5] text-console-ink-2">
                                {row.finding}
                              </p>
                            </div>
                            <span
                              className={cn(
                                "shrink-0 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em]",
                                toneTextClass(row.tone),
                              )}
                            >
                              {row.outcome}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {lens === "governance" ? (
                    <div
                      id={`${baseId}-panel-governance`}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-tab-governance`}
                      className="mt-4 animate-fade"
                    >
                      <ol className="divide-y divide-console-line rounded-[10px] border border-console-line bg-console-surface/75">
                        {heroAuditTrail.map((entry) => (
                          <li
                            key={entry.category}
                            className="flex flex-col gap-1 px-3.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-3.5"
                          >
                            <div className="flex shrink-0 items-center gap-2">
                              <span className="font-mono text-[0.75rem] text-console-ink-3 numeric">
                                {entry.time}
                              </span>
                              <span
                                className={cn(
                                  "font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em]",
                                  toneTextClass(entry.tone),
                                )}
                              >
                                {entry.category}
                              </span>
                            </div>
                            <p className="min-w-0 text-[0.875rem] leading-[1.5] text-console-ink-2">
                              {entry.summary}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : null}
                </div>

                <div className="relative flex min-w-0 flex-col justify-between bg-console-surface/70 p-4 sm:p-5 lg:p-5">
                  <div className="rounded-[12px] border border-console-line-strong border-t-2 border-t-accent bg-console-bg p-4 shadow-[var(--shadow-panel)] sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-accent">
                        <LockKeyhole
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        Human approval
                      </span>
                      <Badge tone="accent" dot size="md">
                        Gate active
                      </Badge>
                    </div>

                    <div className="mt-3">
                      <p className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-console-ink-3">
                        Proposed action
                      </p>
                      <p className="mt-1 text-[0.96875rem] font-[560] tracking-[-0.015em] text-console-ink sm:text-[1rem]">
                        Restart systemd service
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="whitespace-nowrap rounded-[6px] border border-line-accent bg-accent-soft px-2 py-0.5 font-mono text-[0.75rem] font-medium text-accent">
                          {heroIncident.service}
                        </span>
                        <span className="whitespace-nowrap rounded-[6px] border border-console-line bg-console-surface px-2 py-0.5 font-mono text-[0.75rem] text-console-ink-2">
                          {heroIncident.host}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-3 flex flex-wrap gap-1.5 sm:hidden">
                      {heroApprovalSafeguards.map((item) => (
                        <li
                          key={item.label}
                          className={cn(
                            "rounded-[6px] border px-2 py-1 font-mono text-[0.75rem] leading-[1.3]",
                            approvalChipClass(item.tone),
                          )}
                        >
                          {item.value}
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-3.5 hidden divide-y divide-console-line border-t border-console-line text-[0.875rem] sm:block">
                      {heroApprovalSafeguards.map((item) => (
                        <div
                          key={item.label}
                          className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2 last:pb-0"
                        >
                          <dt className="text-console-ink-3">{item.label}</dt>
                          <dd
                            className={cn(
                              "font-medium",
                              item.tone === "warn"
                                ? "text-warn"
                                : "text-console-ink",
                            )}
                          >
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-3.5 hidden border-t border-console-line pt-3 sm:block">
                      <a
                        href="#incident-experience"
                        className="group inline-flex min-h-10 w-full items-center justify-between rounded-[8px] border border-console-line-strong bg-console-surface px-3.5 py-2 text-[0.875rem] font-medium text-console-ink transition-colors duration-[var(--dur-fast)] hover:border-line-accent hover:text-accent"
                      >
                        <span>Inspect 4-stage walkthrough</span>
                        <ArrowDownRight
                          className="size-4 text-accent transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-[0.8125rem] leading-[1.45] text-console-ink-3">
                    <CheckCircle2
                      className="size-3.5 shrink-0 text-ok"
                      aria-hidden="true"
                    />
                    <span>
                      AI recommendations never execute without human approval.
                    </span>
                  </p>
                </div>
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 border-t border-console-line bg-console-bar px-4 py-2 font-mono text-[0.75rem] text-console-ink-3 sm:px-5">
                <div className="hidden flex-wrap items-center gap-x-4 gap-y-1 sm:flex">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-info"
                    />
                    Observed fact
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-warn"
                    />
                    AI hypothesis
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-accent"
                    />
                    Human approval
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-ok opacity-60"
                    />
                    Planned verification
                  </span>
                </div>
                <span className="sm:hidden">Illustrative · Synthetic data</span>
                <span className="hidden md:inline">
                  {heroIncident.attribution}
                </span>
                <span>Not live customer telemetry</span>
              </figcaption>
            </div>
          </div>
        </figure>

        <div className="mt-6 grid gap-3 border-t border-line pt-4 sm:mt-8 sm:grid-cols-3 sm:gap-6 sm:pt-5">
          {heroFootnotes.map((item) => (
            <div key={item.title} className="min-w-0">
              <p className="text-[0.875rem] font-[560] tracking-[-0.01em] text-ink">
                {item.title}
              </p>
              <p className="mt-0.5 text-[0.8125rem] leading-[1.5] text-ink-3">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
