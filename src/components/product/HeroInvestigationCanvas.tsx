import {
  ArrowDownRight,
  ChevronDown,
  FileSearch,
  LockKeyhole,
  Sparkles,
  Terminal,
} from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Badge } from "@/components/ui/Badge";
import {
  heroJournalLines,
  heroObservedProbes,
  syntheticIncidentMeta,
} from "@/content/incident-v2";

export function HeroInvestigationCanvas() {
  return (
    <figure
      aria-labelledby="hero-workbench-title"
      className="relative mx-auto w-full min-w-0"
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-float)]">
        {/* Slim window bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-line bg-console-bar px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <LogoMark className="size-4 shrink-0" />
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[0.75rem] text-console-ink-2">
              <span className="font-medium text-console-ink">
                {syntheticIncidentMeta.workspace}
              </span>
              <span className="text-console-ink-3" aria-hidden="true">
                /
              </span>
              <span className="text-console-ink">{syntheticIncidentMeta.id}</span>
              <span
                className="hidden text-console-ink-3 sm:inline"
                aria-hidden="true"
              >
                ·
              </span>
              <span className="hidden text-console-ink-3 sm:inline">
                {syntheticIncidentMeta.host}
              </span>
            </div>
          </div>

          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3">
            Illustrative example · Synthetic data
          </span>
        </div>

        {/* Focused two-part stage: Dominant Diagnosis on left | Explicit Human Gate on right */}
        <div className="grid divide-y divide-console-line lg:grid-cols-[minmax(0,1.36fr)_minmax(0,0.64fr)] lg:divide-x lg:divide-y-0">
          {/* Left focal stage: Incident -> Observed Fact -> AI Root-Cause Hypothesis */}
          <div className="min-w-0 p-4 sm:p-6 lg:p-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="crit" dot>
                Service down
              </Badge>
              <span className="font-mono text-[0.75rem] font-medium text-console-ink">
                {syntheticIncidentMeta.service}
              </span>
              <span className="text-console-ink-3" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[0.75rem] text-console-ink-3 numeric">
                {syntheticIncidentMeta.detectedAt}
              </span>
            </div>

            <h2
              id="hero-workbench-title"
              className="mt-2.5 max-w-[36ch] text-[1.25rem] font-[560] leading-[1.22] tracking-[-0.025em] text-console-ink sm:text-[1.4375rem] lg:text-[1.5625rem]"
            >
              nginx.service exited after reload when port 443 failed to bind
            </h2>

            {/* 1. Observed diagnostic fact (concise primary signal) */}
            <div className="mt-4 flex flex-col gap-1.5 rounded-r-[var(--radius-xs)] border-l-2 border-info bg-info-soft px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-info">
                <FileSearch className="size-3.5 shrink-0" aria-hidden="true" />
                Observed
              </span>
              <p className="min-w-0 font-mono text-[0.8125rem] text-console-ink">
                <span className="text-crit">
                  bind() to :443 failed (EADDRINUSE)
                </span>{" "}
                <span className="text-console-ink-3">·</span>{" "}
                <span className="text-ok">nginx -t syntax ok</span>
              </p>
            </div>

            {/* 2. Dominant AI Inference block (visually distinct from observed fact) */}
            <div className="mt-3 rounded-r-[var(--radius-sm)] border-l-[3px] border-warn bg-warn-soft px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-warn">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  AI inference
                </span>
                <Badge tone="warn">Confidence 0.91 · Cites E-01..E-04</Badge>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.58] text-console-ink">
                Incoming worker raced the draining{" "}
                <code className="font-mono text-[0.875rem]">0.0.0.0:443</code>{" "}
                socket during reload and exited. Configuration syntax is valid
                and port 443 is now unbound.
              </p>
            </div>

            {/* Accessible disclosure for raw probe outputs & journald lines */}
            <details className="group mt-3.5">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-[6px] py-1 font-mono text-[0.75rem] text-console-ink-3 transition-colors duration-[var(--dur-fast)] hover:text-console-ink [&::-webkit-details-marker]:hidden">
                <Terminal className="size-3.5 text-info" aria-hidden="true" />
                <span>Inspect read-only probes &amp; raw journald lines</span>
                <ChevronDown
                  className="size-3.5 transition-transform duration-[var(--dur-fast)] group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-2.5 space-y-2.5 rounded-[var(--radius-xs)] border border-console-line bg-console-code p-3.5 font-mono text-[0.75rem] leading-[1.55]">
                <dl className="divide-y divide-console-line">
                  {heroObservedProbes.map((row) => (
                    <div
                      key={row.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 first:pt-0 last:pb-0"
                    >
                      <dt className="text-console-ink-2">
                        <span className="mr-2 font-semibold text-info">
                          {row.id}
                        </span>
                        {row.probe}
                      </dt>
                      <dd
                        className={
                          row.tone === "crit"
                            ? "text-crit"
                            : row.tone === "warn"
                              ? "text-warn"
                              : "text-ok"
                        }
                      >
                        {row.output}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-console-line pt-2">
                  {heroJournalLines.map((line) => (
                    <p key={line.ts} className="break-words text-console-ink-2">
                      <span className="mr-2 text-console-ink-3 numeric">
                        {line.ts}
                      </span>
                      <span
                        className={
                          line.level === "ERR"
                            ? "text-crit"
                            : "text-console-ink-2"
                        }
                      >
                        {line.text}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            </details>
          </div>

          {/* 3. Right authority stage: Explicit Human Gate */}
          <div className="flex min-w-0 flex-col justify-between bg-console-surface/55 p-4 sm:p-6 lg:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-accent">
                  <LockKeyhole className="size-3.5" aria-hidden="true" />
                  Human authorization
                </span>
                <Badge tone="accent" dot>
                  Approval gate
                </Badge>
              </div>

              <div className="mt-4 border-l-2 border-line-accent pl-3.5">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3">
                  Allowlisted proposal · rmd-117
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono text-[0.875rem] font-semibold text-console-ink">
                  <span className="min-w-0 break-words">
                    restart_systemd_service
                  </span>
                  <span className="whitespace-nowrap text-accent">
                    nginx.service
                  </span>
                </p>
              </div>

              <p className="mt-3.5 text-[0.875rem] leading-[1.55] text-console-ink-2">
                Execution pauses for a separate{" "}
                <code className="font-mono text-[0.8125rem] text-console-ink">
                  org_admin
                </code>{" "}
                to sign a 5-minute, nonce-bound HMAC grant, followed by
                multi-pass recovery verification.
              </p>
            </div>

            <div className="mt-4 pt-1 sm:mt-5 sm:pt-2">
              <a
                href="#incident-experience"
                className="group inline-flex min-h-10 w-full items-center justify-between rounded-[8px] border border-console-line-strong bg-console-bg px-3.5 py-2 font-mono text-[0.75rem] font-medium text-console-ink transition-colors duration-[var(--dur-fast)] hover:border-line-accent hover:text-accent"
              >
                <span>Walk through all 4 stages</span>
                <ArrowDownRight
                  className="size-4 text-accent transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Provenance differentiation legend */}
        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-t border-console-line bg-console-bar px-4 py-2 font-mono text-[0.6875rem] text-console-ink-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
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
              AI inference
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent"
              />
              Human authorization
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-ok"
              />
              Verified recovery
            </span>
          </div>
          <span className="hidden sm:inline">Not live customer telemetry</span>
        </figcaption>
      </div>
    </figure>
  );
}
