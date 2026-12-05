"use client";

import { useId, useRef, useState } from "react";
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  LockKeyhole,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  authorizeChecks,
  detectSignals,
  incidentStages,
  investigateProbes,
  rejectedCauses,
  syntheticIncidentMeta,
  verificationDeltas,
  type IncidentStageId,
} from "@/content/incident-v2";
import { cn } from "@/lib/utils";

const stageIcon: Record<IncidentStageId, typeof Activity> = {
  detect: ShieldAlert,
  investigate: FileSearch,
  authorize: ShieldCheck,
  verify: CheckCircle2,
};

function DetectStageView() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="min-w-0 space-y-4">
        <div className="rounded-[var(--radius-sm)] border border-crit/35 bg-crit-soft p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-crit">
              Failed systemd unit detected
            </span>
            <span className="font-mono text-[0.75rem] text-console-ink-2 numeric">
              {syntheticIncidentMeta.detectedAt}
            </span>
          </div>
          <p className="mt-2 font-mono text-[0.9375rem] font-medium text-console-ink">
            nginx.service · ActiveState=failed · Result=exit-code
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-console-ink-2">
            Edge detected a state transition from active to failed on{" "}
            <code className="font-mono text-[0.875rem] text-console-ink">
              web-edge-03
            </code>{" "}
            and correlated the loss of port 443 within two seconds.
          </p>
        </div>

        <dl className="grid gap-2.5 sm:grid-cols-2">
          {detectSignals.map((signal) => (
            <div
              key={signal.label}
              className="rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-3.5"
            >
              <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-console-ink-3">
                {signal.label}
              </dt>
              <dd
                className={cn(
                  "mt-1.5 font-mono text-[0.8125rem] font-medium",
                  signal.tone === "crit"
                    ? "text-crit"
                    : signal.tone === "warn"
                      ? "text-warn"
                      : "text-info",
                )}
              >
                {signal.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="min-w-0 rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-4 sm:p-5">
        <div className="flex items-center gap-2 border-b border-console-line pb-3">
          <Server className="size-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
            Incident host context
          </span>
        </div>
        <dl className="mt-3 divide-y divide-console-line text-[0.875rem]">
          {[
            ["Incident ID", syntheticIncidentMeta.id],
            ["Workspace", syntheticIncidentMeta.workspace],
            ["Host", syntheticIncidentMeta.host],
            ["Operating system", syntheticIncidentMeta.os],
            ["Agent link", syntheticIncidentMeta.edgeAgent],
            ["Inbound ports", "None required (outbound TLS)"],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex items-baseline justify-between gap-4 py-2.5"
            >
              <dt className="text-console-ink-3">{k}</dt>
              <dd className="min-w-0 text-right font-mono text-[0.8125rem] text-console-ink">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function InvestigateStageView() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
      {/* Observed read-only evidence */}
      <div className="min-w-0 rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-line pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-info" aria-hidden="true" />
            <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
              Read-only diagnostic bundle
            </span>
          </div>
          <Badge tone="info">Observed facts</Badge>
        </div>

        <ol className="mt-4 space-y-3">
          {investigateProbes.map((item) => (
            <li
              key={item.id}
              className="rounded-[var(--radius-xs)] border border-console-line bg-console-code p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.75rem]">
                <span className="min-w-0 break-all text-console-ink-2">
                  <span className="mr-1.5 font-semibold text-info">{item.id}</span>
                  $ {item.cmd}
                </span>
                <span className="shrink-0 text-console-ink-3 numeric">
                  {item.at}
                </span>
              </div>
              <p
                className={cn(
                  "mt-1.5 break-words font-mono text-[0.8125rem] leading-[1.55]",
                  item.tone === "crit"
                    ? "text-crit"
                    : item.tone === "warn"
                      ? "text-warn"
                      : "text-ok",
                )}
              >
                {item.out}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Visually distinct AI hypothesis & rejected explanations */}
      <div className="min-w-0 space-y-4">
        <div className="rounded-[var(--radius-sm)] border border-dashed border-warn/50 bg-warn-soft p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-warn" aria-hidden="true" />
              <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-warn">
                AI hypothesis
              </span>
            </div>
            <Badge tone="warn">Inferred · 0.91</Badge>
          </div>
          <p className="mt-3 text-[0.9375rem] leading-[1.6] text-console-ink">
            The 14:31:52Z reload spawned a new nginx worker while the previous
            socket listener was still draining on{" "}
            <code className="font-mono text-[0.875rem]">0.0.0.0:443</code>. The
            bind failed with EADDRINUSE and the unit exited. Configuration syntax
            is intact and port 443 is now unbound.
          </p>
          <p className="mt-3 font-mono text-[0.75rem] text-console-ink-2">
            Evidence citations: E-01, E-02, E-03, E-04
          </p>
        </div>

        <div className="rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-4 sm:p-5">
          <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink-3">
            Rejected hypotheses (retained in record)
          </p>
          <ul className="mt-3 space-y-3">
            {rejectedCauses.map((item) => (
              <li key={item.cause} className="flex items-start gap-2.5">
                <XCircle
                  className="mt-0.5 size-4 shrink-0 text-console-ink-3"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[0.9375rem] font-medium text-console-ink">
                    {item.cause}
                  </p>
                  <p className="mt-0.5 text-[0.875rem] leading-[1.55] text-console-ink-2">
                    {item.reason}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function AuthorizeStageView() {
  const [inspectEnvelope, setInspectEnvelope] = useState(false);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      {/* Proposal & policy checks */}
      <div className="min-w-0 space-y-4">
        <div className="rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[0.75rem] uppercase tracking-[0.07em] text-console-ink-3">
              Typed remediation proposal · rmd-117
            </span>
            <Badge tone="neutral">Allowlisted</Badge>
          </div>
          <p className="mt-2.5 break-all font-mono text-[1rem] font-medium text-console-ink">
            restart_systemd_service{" "}
            <span className="text-accent">nginx.service</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[0.75rem] text-console-ink-2">
            <span>target: web-edge-03</span>
            <span>risk: low</span>
            <span>shell_access: disabled</span>
          </div>
        </div>

        <div className="rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-4 sm:p-5">
          <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
            Scope and safety checks
          </p>
          <ul className="mt-3.5 divide-y divide-console-line">
            {authorizeChecks.map((check) => {
              const pending = check.status === "Pending human";
              return (
                <li
                  key={check.label}
                  className="flex flex-col justify-between gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0">
                    <p className="text-[0.9375rem] font-medium text-console-ink">
                      {check.label}
                    </p>
                    <p className="mt-0.5 text-[0.875rem] leading-[1.55] text-console-ink-2">
                      {check.detail}
                    </p>
                  </div>
                  <Badge
                    tone={pending ? "warn" : "ok"}
                    dot
                    className="w-fit shrink-0"
                  >
                    {check.status}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Hard Human Approval Boundary */}
      <div className="min-w-0 flex flex-col justify-between rounded-[var(--radius-sm)] border border-line-accent bg-accent-soft p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-accent">
              <LockKeyhole className="size-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em]">
                Explicit human approval boundary
              </span>
            </div>
            <Badge tone="accent">Required</Badge>
          </div>

          <p className="mt-3 text-[0.9375rem] leading-[1.6] text-console-ink">
            Execution stops here until an authorized workspace operator reviews
            the evidence and signs this single proposal. Sentrune never runs
            privileged remediation autonomously.
          </p>

          <dl className="mt-4 space-y-2 rounded-[var(--radius-xs)] border border-console-line bg-console-bg p-3.5 font-mono text-[0.8125rem]">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-console-ink-3">Required role</dt>
              <dd className="text-console-ink">org_admin</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-console-ink-3">Separation rule</dt>
              <dd className="text-console-ink">proposer ≠ approver</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-console-ink-3">Grant expiry</dt>
              <dd className="text-console-ink">5 minutes (single use)</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-console-ink-3">Edge revalidation</dt>
              <dd className="text-accent">Verified before run</dd>
            </div>
          </dl>

          {inspectEnvelope ? (
            <div className="mt-3 rounded-[var(--radius-xs)] border border-console-line bg-console-code p-3 font-mono text-[0.75rem] leading-[1.6] text-console-ink-2 animate-fade">
              <p className="text-accent">{`// Synthetic signed envelope preview`}</p>
              <p>{`proposal_id: "rmd-117"`}</p>
              <p>{`approver_role: "org_admin" (distinct identity)`}</p>
              <p>{`expires_at: "2026-12-05T14:47:00Z"`}</p>
              <p>{`hmac_sha256: "a41f90c2...9c2e" (verified at Edge)`}</p>
            </div>
          ) : null}
        </div>

        <div className="mt-4 border-t border-console-line pt-4">
          <button
            type="button"
            aria-expanded={inspectEnvelope}
            onClick={() => setInspectEnvelope((prev) => !prev)}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-line-accent bg-console-bg px-4 py-2 text-[0.875rem] font-medium text-console-ink transition-colors duration-[var(--dur-fast)] hover:bg-console-surface"
          >
            <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
            {inspectEnvelope
              ? "Hide signed authorization envelope"
              : "Inspect signed authorization envelope"}
          </button>
          <p className="mt-2 text-center font-mono text-[0.6875rem] text-console-ink-3">
            Read-only preview · No live host command is executed here
          </p>
        </div>
      </div>
    </div>
  );
}

function VerifyStageView() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-sm)] border border-ok/35 bg-ok-soft p-4 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 size-5 shrink-0 text-ok"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-ok">
              Simulated resolved state · Verified across 120s window
            </p>
            <p className="mt-1 text-[0.9375rem] leading-[1.55] text-console-ink">
              Fresh post-action probes confirmed active unit health, TCP :443
              binding, and sustained 0.0% 5xx error rate before marking this
              illustrative incident resolved.
            </p>
          </div>
        </div>
        <Badge tone="ok" dot className="w-fit shrink-0">
          Verified
        </Badge>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-sm)] border border-console-line bg-console-surface">
        <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1.1fr)_minmax(0,0.9fr)] gap-4 border-b border-console-line bg-console-bar px-4 py-2.5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-console-ink-3 md:grid">
          <span>Check</span>
          <span>Before action</span>
          <span>After verification</span>
          <span className="text-right">Evidence source</span>
        </div>
        <ul className="divide-y divide-console-line">
          {verificationDeltas.map((row) => (
            <li
              key={row.metric}
              className="grid gap-2 px-4 py-3.5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:gap-4"
            >
              <span className="text-[0.9375rem] font-medium text-console-ink">
                {row.metric}
              </span>
              <span className="font-mono text-[0.8125rem] text-crit">
                <span className="mr-1.5 text-console-ink-3 md:hidden">Before:</span>
                {row.before}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.8125rem] font-medium text-ok">
                <Check className="size-3.5 shrink-0" aria-hidden="true" />
                {row.after}
              </span>
              <span className="font-mono text-[0.75rem] text-console-ink-3 md:text-right numeric">
                {row.source}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-console-line bg-console-surface px-4 py-3 font-mono text-[0.75rem] text-console-ink-2">
        <span>
          Audit chain linked:{" "}
          <span className="text-console-ink">
            detect -&gt; bundle E-01..04 -&gt; approval rmd-117 -&gt; verify 120s
          </span>
        </span>
        <span className="text-accent">sha256: 7e9b...41c8</span>
      </div>
    </div>
  );
}

export function IncidentJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = incidentStages[activeIndex];

  const select = (index: number) => {
    const next = Math.max(0, Math.min(incidentStages.length - 1, index));
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        select((activeIndex + 1) % incidentStages.length);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        select((activeIndex - 1 + incidentStages.length) % incidentStages.length);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(incidentStages.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-panel)]">
      {/* Connected incident header + interactive 4-stage horizontal tab strip */}
      <div className="border-b border-console-line bg-console-bar p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.75rem] text-console-ink-2">
            <span className="font-semibold text-console-ink">
              {syntheticIncidentMeta.id}
            </span>
            <span className="text-console-ink-3" aria-hidden="true">
              ·
            </span>
            <span>{syntheticIncidentMeta.host}</span>
            <span className="text-console-ink-3" aria-hidden="true">
              ·
            </span>
            <span>{syntheticIncidentMeta.service}</span>
          </div>
          <span className="font-mono text-[0.75rem] text-console-ink-3">
            Illustrative example · Synthetic data
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Incident investigation stages"
          onKeyDown={onKeyDown}
          className="grid grid-cols-2 gap-2 lg:grid-cols-4"
        >
          {incidentStages.map((stage, index) => {
            const selected = index === activeIndex;
            const Icon = stageIcon[stage.id];
            return (
              <button
                key={stage.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${stage.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group flex min-h-14 flex-col items-start justify-center rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-left transition-[background-color,border-color,color] duration-[var(--dur-fast)] ease-[var(--ease-out)]",
                  selected
                    ? "border-line-accent bg-console-bg text-console-ink shadow-[0_1px_2px_rgb(0_0_0/0.12)]"
                    : "border-console-line bg-console-surface/60 text-console-ink-2 hover:border-console-line-strong hover:bg-console-surface hover:text-console-ink",
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={cn(
                        "font-mono text-[0.75rem] font-medium numeric",
                        selected ? "text-accent" : "text-console-ink-3",
                      )}
                    >
                      {stage.index}
                    </span>
                    <span className="text-[0.9375rem] font-semibold tracking-[-0.01em]">
                      {stage.label}
                    </span>
                  </span>
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      selected ? "text-accent" : "text-console-ink-3",
                    )}
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-1 hidden truncate font-mono text-[0.75rem] text-console-ink-3 sm:block">
                  {stage.shortStatus}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active stage body */}
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className="flex flex-col justify-between p-4 sm:p-6 lg:min-h-[34rem] lg:p-7"
      >
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`Stage ${active.index} of 04: ${active.label}. ${active.headline}`}
        </p>

        <div key={active.id} className="animate-fade">
          <div className="flex flex-col justify-between gap-3 border-b border-console-line pb-5 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone={active.provenanceTone} dot>
                  {active.provenanceLabel}
                </Badge>
                <span className="font-mono text-[0.75rem] text-console-ink-3 numeric">
                  Stage {active.index} of 04
                </span>
              </div>
              <h3 className="type-subsection mt-3 text-console-ink">
                {active.headline}
              </h3>
              <p className="copy mt-2 max-w-2xl text-console-ink-2">
                {active.summary}
              </p>
            </div>
          </div>

          <div className="mt-6">
            {active.id === "detect" ? <DetectStageView /> : null}
            {active.id === "investigate" ? <InvestigateStageView /> : null}
            {active.id === "authorize" ? <AuthorizeStageView /> : null}
            {active.id === "verify" ? <VerifyStageView /> : null}
          </div>
        </div>

        {/* Stage footer navigation */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-console-line pt-4">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            disabled={activeIndex === 0}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-[7px] border border-console-line bg-console-surface px-3.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-console-ink-2 transition-colors duration-[var(--dur-fast)] hover:border-console-line-strong hover:text-console-ink disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Previous
          </button>

          <p className="font-mono text-[0.75rem] text-console-ink-3">
            Illustrative example · Synthetic data · Not live customer telemetry
          </p>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) =>
                Math.min(incidentStages.length - 1, prev + 1),
              )
            }
            disabled={activeIndex === incidentStages.length - 1}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-[7px] border border-console-line bg-console-surface px-3.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-console-ink-2 transition-colors duration-[var(--dur-fast)] hover:border-console-line-strong hover:text-console-ink disabled:pointer-events-none disabled:opacity-40"
          >
            Next stage
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
