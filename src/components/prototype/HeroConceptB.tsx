"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  LockKeyhole,
  Radio,
  Sparkles,
} from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import {
  conceptBDistinctions,
  conceptBStages,
  prototypeIncident,
  type ConceptBStageKey,
} from "@/components/prototype/hero-prototype-data";

const healthSegments: ReadonlyArray<"crit" | "warn" | "accent" | "ok"> = [
  "crit",
  "crit",
  "warn",
  "accent",
  "ok",
  "ok",
  "ok",
  "ok",
  "ok",
  "ok",
  "ok",
  "ok",
];

function stageIcon(key: ConceptBStageKey) {
  switch (key) {
    case "detect":
      return <Radio className="size-3.5" aria-hidden="true" />;
    case "investigate":
      return <Sparkles className="size-3.5" aria-hidden="true" />;
    case "authorize":
      return <LockKeyhole className="size-3.5" aria-hidden="true" />;
    case "verify":
      return <CheckCircle2 className="size-3.5" aria-hidden="true" />;
  }
}

function stageNodeClasses(
  tone: "info" | "warn" | "accent" | "ok",
  active: boolean,
) {
  if (!active) {
    return "border-console-line-strong bg-console-bg text-console-ink-3";
  }
  switch (tone) {
    case "info":
      return "border-info/50 bg-info-soft text-info";
    case "warn":
      return "border-warn/50 bg-warn-soft text-warn";
    case "accent":
      return "border-line-accent bg-accent-soft text-accent";
    case "ok":
      return "border-ok/50 bg-ok-soft text-ok";
  }
}

function stageCardRing(
  tone: "info" | "warn" | "accent" | "ok",
  active: boolean,
) {
  if (!active) {
    return "border-console-line bg-console-surface/45 hover:border-console-line-strong hover:bg-console-surface/80";
  }
  switch (tone) {
    case "info":
      return "border-info/45 bg-console-surface shadow-[var(--shadow-panel)]";
    case "warn":
      return "border-warn/45 bg-console-surface shadow-[var(--shadow-panel)]";
    case "accent":
      return "border-line-accent bg-console-surface shadow-[var(--shadow-panel)]";
    case "ok":
      return "border-ok/45 bg-console-surface shadow-[var(--shadow-panel)]";
  }
}

function DistinctionGrid({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-3 sm:gap-3.5",
        className,
      )}
    >
      {conceptBDistinctions.map((item) => (
        <div
          key={item.label}
          className={cn("min-w-0 border-t-2 pt-2.5", item.accentClass)}
        >
          <p
            className={cn(
              "font-mono text-[0.6875rem] font-medium uppercase tracking-[0.07em]",
              item.labelClass,
            )}
          >
            {item.label}
          </p>
          <p className="mt-1 text-[0.8125rem] leading-[1.45] text-ink-2">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

export function HeroConceptB() {
  const [selectedStage, setSelectedStage] =
    useState<ConceptBStageKey>("authorize");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStage =
    conceptBStages.find((stage) => stage.key === selectedStage) ??
    conceptBStages[2];

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % conceptBStages.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + conceptBStages.length) % conceptBStages.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = conceptBStages.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedStage(conceptBStages[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      data-hero-concept="b"
      className="relative overflow-hidden border-b border-line bg-base"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(75%_75%_at_62%_48%,#000_22%,transparent_80%)] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[-8%] h-[34rem] w-[42rem] bg-[radial-gradient(55%_55%_at_50%_50%,var(--accent-soft),transparent_72%)]"
      />

      <div className="container-x relative pb-10 pt-7 sm:pb-12 sm:pt-11 lg:pb-16 lg:pt-14">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-center lg:gap-11">
          <div className="min-w-0 animate-rise">
            <div className="inline-flex flex-wrap items-center gap-1.5 rounded-[8px] border border-line-strong bg-panel px-2.5 py-1 font-mono text-[0.6875rem] font-medium text-ink-2">
              <span
                aria-hidden="true"
                className="live-dot mr-0.5 inline-block size-1.5 rounded-full bg-accent"
              />
              <span className="text-info">Detect</span>
              <span className="text-ink-3" aria-hidden="true">
                ·
              </span>
              <span className="text-warn">Investigate</span>
              <span className="text-ink-3" aria-hidden="true">
                ·
              </span>
              <span className="text-accent">Authorize</span>
              <span className="text-ink-3" aria-hidden="true">
                ·
              </span>
              <span className="text-ok">Verify</span>
            </div>

            <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,3.35vw,3.3rem)] font-[560] leading-[1.04] tracking-[-0.04em] text-ink text-balance sm:mt-4.5 sm:max-w-[23ch] lg:max-w-[17.5ch]">
              <span className="sm:whitespace-nowrap lg:whitespace-normal">
                Your infrastructure deserves
              </span>{" "}
              more than alerts.
            </h1>

            <p className="mt-4 max-w-[32rem] text-[clamp(1.03125rem,1.2vw,1.125rem)] leading-[1.6] tracking-[-0.01em] text-ink-2 text-pretty">
              Conventional monitoring wakes you up with symptoms. Sentrune runs
              read-only Linux diagnostics, isolates the cause, and prepares a
              safe fix that waits for your approval.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <Button href={siteConfig.links.earlyAccess} size="md">
                Request early access
                <ArrowRight
                  className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href="#incident-experience"
                size="md"
                variant="secondary"
              >
                Explore an investigation
                <ArrowDownRight
                  className="size-4 text-ink-3"
                  aria-hidden="true"
                />
              </Button>
            </div>

            <DistinctionGrid className="mt-8 hidden lg:grid" />
          </div>

          <figure
            aria-labelledby={`${baseId}-command-title`}
            className="relative min-w-0 animate-rise"
          >
            <div className="overflow-hidden rounded-[18px] border border-console-line-strong bg-console-bg shadow-[var(--shadow-float)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-line bg-console-bar px-4 py-2.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2">
                  <LogoMark className="size-4 shrink-0" />
                  <h2
                    id={`${baseId}-command-title`}
                    className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[0.75rem] font-medium text-console-ink"
                  >
                    <span className="whitespace-nowrap">
                      {prototypeIncident.id}
                    </span>
                    <span className="text-console-ink-3" aria-hidden="true">
                      ·
                    </span>
                    <span className="whitespace-nowrap text-accent">
                      {prototypeIncident.service}
                    </span>
                    <span className="text-console-ink-3" aria-hidden="true">
                      ·
                    </span>
                    <span className="whitespace-nowrap text-console-ink-2">
                      {prototypeIncident.host}
                    </span>
                  </h2>
                </div>

                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3">
                  Illustrative · Synthetic
                </span>
              </div>

              <div className="hidden items-center justify-between gap-3 border-b border-console-line bg-console-surface/55 px-5 py-1.5 font-mono text-[0.6875rem] text-console-ink-3 sm:flex">
                <span>Host: {prototypeIncident.os}</span>
                <span>Outbound agent · Read-only until human approval</span>
              </div>

              <div className="p-3.5 sm:p-5">
                <div
                  role="tablist"
                  aria-label="Incident workflow progression"
                  aria-orientation="vertical"
                  className="relative space-y-2.5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-6 left-[1.0625rem] top-6 hidden w-px bg-console-line-strong sm:block"
                  />

                  {conceptBStages.map((stage, idx) => {
                    const active = stage.key === selectedStage;
                    return (
                      <button
                        key={stage.key}
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        id={`${baseId}-stage-tab-${stage.key}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={`${baseId}-stage-panel`}
                        tabIndex={active ? 0 : -1}
                        onClick={() => setSelectedStage(stage.key)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className="group relative flex w-full min-w-0 items-start gap-3 text-left"
                      >
                        <span
                          className={cn(
                            "relative z-10 mt-2.5 hidden size-[2.125rem] shrink-0 items-center justify-center rounded-[9px] border font-mono text-[0.6875rem] font-semibold transition-colors duration-[var(--dur-fast)] sm:inline-flex",
                            stageNodeClasses(stage.tone, active),
                          )}
                        >
                          {stageIcon(stage.key)}
                        </span>

                        <span
                          className={cn(
                            "block min-w-0 flex-1 rounded-[11px] border px-3.5 py-2.5 transition-colors duration-[var(--dur-fast)]",
                            stageCardRing(stage.tone, active),
                          )}
                        >
                          <span className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2">
                              <span className="font-mono text-[0.6875rem] font-semibold text-console-ink-3 numeric">
                                {stage.step}
                              </span>
                              <span className="text-[0.8125rem] font-[560] text-console-ink">
                                {stage.label}
                              </span>
                              <span className="font-mono text-[0.6875rem] text-console-ink-3 numeric">
                                {stage.timestamp}
                              </span>
                            </span>
                            <Badge
                              tone={stage.tone}
                              dot={
                                stage.key === "authorize" ||
                                stage.key === "verify"
                              }
                            >
                              {stage.provenance}
                            </Badge>
                          </span>

                          {stage.key === "detect" ? (
                            <span className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[0.6875rem]">
                              <span className="whitespace-nowrap rounded-[5px] border border-crit/30 bg-crit-soft px-2 py-0.5 text-crit">
                                unit stopped
                              </span>
                              <span className="whitespace-nowrap rounded-[5px] border border-warn/30 bg-warn-soft px-2 py-0.5 text-warn">
                                :443 unbound
                              </span>
                              <span className="whitespace-nowrap rounded-[5px] border border-warn/30 bg-warn-soft px-2 py-0.5 text-warn">
                                /healthz 502
                              </span>
                              <span className="whitespace-nowrap text-console-ink-3">
                                Correlated on {prototypeIncident.host}
                              </span>
                            </span>
                          ) : null}

                          {stage.key === "investigate" ? (
                            <span className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              <span className="block min-w-0 rounded-[7px] border border-info/30 bg-info-soft px-2.5 py-1.5">
                                <span className="flex items-center gap-1 font-mono text-[0.6875rem] font-medium text-info">
                                  <FileSearch
                                    className="size-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  Observed facts
                                </span>
                                <span className="mt-0.5 block text-[0.75rem] leading-[1.4] text-console-ink">
                                  Config valid · TLS 64d · 41 GB free
                                </span>
                              </span>
                              <span className="block min-w-0 rounded-[7px] border border-warn/30 bg-warn-soft px-2.5 py-1.5">
                                <span className="flex items-center gap-1 font-mono text-[0.6875rem] font-medium text-warn">
                                  <Sparkles
                                    className="size-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  Root-cause hypothesis
                                </span>
                                <span className="mt-0.5 block text-[0.75rem] leading-[1.4] text-console-ink">
                                  Port :443 reload race (3 ruled out)
                                </span>
                              </span>
                            </span>
                          ) : null}

                          {stage.key === "authorize" ? (
                            <span className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[7px] border border-console-line bg-console-bg px-2.5 py-1.5">
                              <span className="flex flex-wrap items-baseline gap-1.5 text-[0.8125rem]">
                                <span className="font-medium text-console-ink">
                                  Restart service
                                </span>
                                <span className="whitespace-nowrap font-mono text-[0.75rem] font-semibold text-accent">
                                  {prototypeIncident.service}
                                </span>
                              </span>
                              <span className="whitespace-nowrap font-mono text-[0.6875rem] text-console-ink-2">
                                Requires responder approval
                              </span>
                            </span>
                          ) : null}

                          {stage.key === "verify" ? (
                            <span className="mt-2 flex flex-wrap items-center justify-between gap-2.5">
                              <span
                                aria-hidden="true"
                                className="inline-flex items-center gap-1"
                              >
                                {healthSegments.map((seg, segIdx) => (
                                  <span
                                    key={segIdx}
                                    className={cn(
                                      "h-3.5 w-1.5 rounded-[2px]",
                                      seg === "crit" && "bg-crit",
                                      seg === "warn" && "bg-warn",
                                      seg === "accent" && "bg-accent",
                                      seg === "ok" && "bg-ok",
                                    )}
                                  />
                                ))}
                              </span>
                              <span className="whitespace-nowrap font-mono text-[0.6875rem] text-ok">
                                Active · :443 listening · HTTP 200 (120s)
                              </span>
                            </span>
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id={`${baseId}-stage-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-stage-tab-${activeStage.key}`}
                className="flex flex-col justify-between gap-3 border-t border-console-line bg-console-bar px-4 py-3 sm:flex-row sm:items-center sm:px-5"
              >
                <p className="min-w-0 text-[0.8125rem] leading-[1.48] text-console-ink-2">
                  <span className="mr-1.5 whitespace-nowrap font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-console-ink">
                    {activeStage.step} {activeStage.label}:
                  </span>
                  {activeStage.takeaway}
                </p>

                <a
                  href="#incident-experience"
                  className="group inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start rounded-[7px] border border-console-line-strong bg-console-bg px-3 py-1.5 font-mono text-[0.75rem] font-medium text-console-ink transition-colors duration-[var(--dur-fast)] hover:border-line-accent hover:text-accent sm:self-auto"
                >
                  <span>Full details</span>
                  <ArrowDownRight
                    className="size-3.5 text-accent transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </figure>
        </div>

        <DistinctionGrid className="mt-7 lg:hidden" />
      </div>
    </section>
  );
}
