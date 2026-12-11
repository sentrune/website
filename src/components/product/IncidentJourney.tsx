"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import {
  Check,
  CheckCircle2,
  LockKeyhole,
  Pause,
  Play,
  ShieldCheck,
  Terminal,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  authorizeChecks,
  detectTimeline,
  incidentStages,
  investigateProbes,
  rejectedCauses,
  syntheticIncidentMeta,
  verificationDeltas,
} from "@/content/incident-v2";
import { cn } from "@/lib/utils";

function DetectArtifact() {
  return (
    <div className="divide-y divide-console-line">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-console-bar px-4 py-3 sm:px-6">
        <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
          Correlated host signal timeline, {syntheticIncidentMeta.host}
        </span>
        <Badge tone="info">4 signals -&gt; 1 incident</Badge>
      </div>

      <ol className="divide-y divide-console-line px-4 sm:px-6">
        {detectTimeline.map((item) => (
          <li
            key={item.offset}
            className="grid gap-1.5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
          >
            <div className="flex items-baseline gap-2 font-mono text-[0.75rem] numeric">
              <span className="text-console-ink-2">{item.offset}</span>
              <span className="text-console-ink-3">({item.delta})</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    item.tone === "crit"
                      ? "bg-crit"
                      : item.tone === "warn"
                        ? "bg-warn"
                        : "bg-info",
                  )}
                />
                <p className="font-mono text-[0.8125rem] font-medium text-console-ink">
                  {item.signal}
                </p>
              </div>
              <p className="mt-0.5 pl-3.5 text-[0.8125rem] leading-[1.5] text-console-ink-3">
                {item.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-console-surface/60 px-4 py-3 font-mono text-[0.75rem] text-console-ink-3 sm:px-6">
        <span>
          Opened{" "}
          <span className="font-medium text-console-ink">
            {syntheticIncidentMeta.id}
          </span>{" "}
          in workspace{" "}
          <span className="text-console-ink">
            {syntheticIncidentMeta.workspace}
          </span>
        </span>
        <span>{syntheticIncidentMeta.edgeAgent}</span>
      </div>
    </div>
  );
}

function InvestigateArtifact() {
  return (
    <div className="divide-y divide-console-line">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-console-bar px-4 py-3 sm:px-6">
        <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
          <Terminal className="size-3.5 text-info" aria-hidden="true" />
          Read-only diagnostic bundle
        </span>
        <Badge tone="info">Observed facts</Badge>
      </div>

      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-console-line bg-console-surface/40 px-4 py-2.5 font-mono text-[0.6875rem] text-console-ink-3 sm:px-6">
        <span className="text-console-ink-2">Specialists dispatched:</span>
        <span>
          <span className="text-accent">Operations</span> · unit state
        </span>
        <span>
          <span className="text-accent">Network</span> · socket &amp; TLS
        </span>
        <span>
          <span className="text-accent">Investigator</span> · causal chain
        </span>
        <span>SRE · compute · storage not dispatched</span>
      </div>

      <div className="bg-console-code px-4 py-3.5 font-mono text-[0.75rem] sm:px-6">
        <ol className="divide-y divide-console-line">
          {investigateProbes.map((item) => (
            <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-console-ink-3">
                <span className="min-w-0 break-words">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mr-2 inline-block size-1.5 rounded-full align-middle",
                      item.tone === "crit"
                        ? "bg-crit"
                        : item.tone === "warn"
                          ? "bg-warn"
                          : "bg-ok",
                    )}
                  />
                  <span className="mr-2 font-medium text-console-ink-2">
                    {item.id}
                  </span>
                  <span className="text-console-ink-2">$ {item.cmd}</span>
                </span>
                <span className="shrink-0 text-console-ink-3 numeric">
                  {item.at}
                </span>
              </div>
              <p
                className={cn(
                  "mt-1 break-words pl-3.5 text-[0.8125rem] leading-[1.5]",
                  item.tone === "crit"
                    ? "text-console-ink"
                    : "text-console-ink-3",
                )}
              >
                {item.out}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Falsification & retained hypothesis ledger */}
      <div className="px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
            Hypothesis evaluation &amp; falsified causes
          </span>
          <Badge tone="outline">Inferred 0.91</Badge>
        </div>

        <ul className="mt-3 divide-y divide-console-line border-t border-console-line text-[0.875rem]">
          <li className="flex items-start justify-between gap-4 border-l-2 border-warn bg-console-surface/70 px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="font-medium text-console-ink">
                Socket drain race during reload on :443
              </p>
              <p className="mt-0.5 text-[0.8125rem] text-console-ink-2">
                Consistent with E-01, E-02, E-03, and E-04; port 443 is now free.
              </p>
            </div>
            <span className="shrink-0 font-mono text-[0.75rem] font-medium text-warn">
              Primary (0.91)
            </span>
          </li>
          {rejectedCauses.map((item) => (
            <li
              key={item.cause}
              className="flex items-start justify-between gap-4 py-2.5"
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <XCircle
                  className="mt-0.5 size-4 shrink-0 text-console-ink-3"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-medium text-console-ink">{item.cause}</p>
                  <p className="mt-0.5 text-[0.8125rem] text-console-ink-2">
                    {item.reason}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[0.75rem] text-console-ink-3">
                Ruled out: {item.probe}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AuthorizeArtifact() {
  const [inspectEnvelope, setInspectEnvelope] = useState(false);

  return (
    <div className="divide-y divide-console-line">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-console-bar px-4 py-3 sm:px-6">
        <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
          <LockKeyhole className="size-3.5 text-accent" aria-hidden="true" />
          Proposal rmd-117, pre-execution policy checks
        </span>
        <Badge tone="accent" dot>
          Human gate
        </Badge>
      </div>

      <ul className="divide-y divide-console-line px-4 sm:px-6">
        {authorizeChecks.map((check) => {
          const pending = check.status === "Pending human";
          return (
            <li
              key={check.label}
              className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="text-[0.9375rem] font-medium text-console-ink">
                  {check.label}
                </p>
                <p className="mt-0.5 text-[0.8125rem] leading-[1.5] text-console-ink-2">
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

      <div className="bg-console-surface/50 px-4 py-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-accent">
              Signed grant preview
            </p>
            <p className="mt-0.5 text-[0.8125rem] text-console-ink-2">
              Read-only preview. No live host command is executed here.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={inspectEnvelope}
            onClick={() => setInspectEnvelope((prev) => !prev)}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[8px] border border-line-accent bg-console-bg px-3.5 py-2 font-mono text-[0.75rem] font-medium text-console-ink transition-colors duration-[var(--dur-fast)] hover:border-accent hover:text-accent"
          >
            <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
            {inspectEnvelope ? "Hide signed grant" : "Inspect signed grant"}
          </button>
        </div>

        {inspectEnvelope ? (
          <div className="mt-3 rounded-[var(--radius-xs)] border border-console-line bg-console-code p-3.5 font-mono text-[0.75rem] leading-[1.65] text-console-ink-2 animate-fade">
            <p className="text-accent">{`// Synthetic HMAC authorization grant`}</p>
            <p>{`proposal_id: "rmd-117"`}</p>
            <p>{`action: "restart_systemd_service" ("nginx.service")`}</p>
            <p>{`target_host: "web-edge-03" ("prod-eu-west")`}</p>
            <p>{`approver_role: "org_admin" (distinct from proposer)`}</p>
            <p>{`expires_at: "2026-12-05T14:39:00Z" (5m, nonce-bound)`}</p>
            <p>{`hmac_sha256: "a41f90c2...9c2e" (revalidated by Edge)`}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function VerifyArtifact() {
  return (
    <div className="divide-y divide-console-line">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-console-bar px-4 py-3 sm:px-6">
        <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.07em] text-console-ink">
          <CheckCircle2 className="size-3.5 text-ok" aria-hidden="true" />
          Post-action verification, 120s observation window
        </span>
        <Badge tone="ok" dot>
          Verified
        </Badge>
      </div>

      {/* Selective timeline visualization of the 120s recovery window */}
      <div className="bg-console-surface/50 px-4 py-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { t: "t + 0s", label: "Signed restart run", state: "exit 0" },
            { t: "t + 2s", label: "Unit & :443 socket", state: "LISTEN" },
            { t: "t + 4s", label: "Pass 1 /healthz", state: "200 OK" },
            { t: "t + 120s", label: "Pass 4 stability", state: "0 flaps" },
          ].map((point) => (
            <div
              key={point.t}
              className="border-t border-console-line-strong pt-2 font-mono text-[0.75rem]"
            >
              <p className="text-console-ink-3 numeric">{point.t}</p>
              <p className="mt-0.5 font-sans text-[0.8125rem] font-medium text-console-ink">
                {point.label}
              </p>
              <p className="text-ok">{point.state}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-6">
        <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,0.95fr)_minmax(0,0.95fr)] gap-4 border-b border-console-line py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3 md:grid">
          <span>Probe check</span>
          <span>Before</span>
          <span>After</span>
          <span className="text-right">Evidence source</span>
        </div>
        <ul className="divide-y divide-console-line">
          {verificationDeltas.map((row) => (
            <li
              key={row.metric}
              className="grid gap-1.5 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,0.95fr)_minmax(0,0.95fr)] md:items-center md:gap-4"
            >
              <span className="text-[0.875rem] font-medium text-console-ink">
                {row.metric}
              </span>
              <span className="font-mono text-[0.8125rem] text-console-ink-3">
                <span className="mr-1.5 md:hidden">
                  Before:
                </span>
                {row.before}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.8125rem] font-medium text-console-ink">
                <Check className="size-3.5 shrink-0 text-ok" aria-hidden="true" />
                {row.after}
              </span>
              <span className="font-mono text-[0.75rem] text-console-ink-3 md:text-right numeric">
                {row.source}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-console-bar px-4 py-2.5 font-mono text-[0.75rem] text-console-ink-3 sm:px-6">
        <span>
          Audit chain:{" "}
          <span className="text-console-ink">
            detect -&gt; E-01..06 -&gt; rmd-117 -&gt; verify 120s
          </span>
        </span>
        <span className="text-accent">sha256: 7e9b...41c8</span>
      </div>
    </div>
  );
}

const AUTO_ADVANCE_MS = 6000;

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function IncidentJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = incidentStages[activeIndex];

  const isRunning = autoPlay && !prefersReducedMotion && !isPausedByInteraction;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % incidentStages.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const select = (index: number) => {
    const next = Math.max(0, Math.min(incidentStages.length - 1, index));
    setActiveIndex(next);
    setAutoPlay(false);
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
        select(
          (activeIndex - 1 + incidentStages.length) % incidentStages.length,
        );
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

  const keyFact = active.facts[0];

  return (
    <div
      onMouseEnter={() => setIsPausedByInteraction(true)}
      onMouseLeave={() => setIsPausedByInteraction(false)}
      onFocusCapture={() => setIsPausedByInteraction(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPausedByInteraction(false);
        }
      }}
    >
      {/* Case-file header: operational metadata, then synthetic attribution */}
      <div className="overflow-hidden rounded-[var(--radius-sm)] border border-line bg-panel/40">
        <dl className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-4 sm:divide-y-0">
          {[
            ["Incident", syntheticIncidentMeta.id],
            ["Host", syntheticIncidentMeta.host],
            ["Service", syntheticIncidentMeta.service],
            [
              "Incident span",
              `${syntheticIncidentMeta.detectedAt.slice(0, 5)}–${syntheticIncidentMeta.recoveredAt.slice(0, 5)} UTC`,
            ],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0 px-4 py-3">
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
                {label}
              </dt>
              <dd className="mt-0.5 truncate font-mono text-[0.8125rem] text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-4 py-2.5">
          <span className="font-mono text-[0.6875rem] text-ink-3">
            <span className="text-ink-2">Synthetic scenario</span> ·{" "}
            {syntheticIncidentMeta.os} · {syntheticIncidentMeta.edgeAgent}
          </span>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[0.6875rem] text-ink-3 sm:inline">
              Illustrative example · synthetic data
            </span>
            <button
              type="button"
              aria-pressed={autoPlay}
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex min-h-7 items-center gap-1.5 rounded-[6px] border border-line-strong bg-panel px-2.5 py-1 font-mono text-[0.6875rem] font-medium text-ink-2 transition-colors duration-[var(--dur-fast)] hover:border-ink-3 hover:text-ink"
            >
              {autoPlay ? (
                <>
                  <Pause className="size-3 text-accent" aria-hidden="true" />
                  Auto
                </>
              ) : (
                <>
                  <Play className="size-3 text-ink-3" aria-hidden="true" />
                  Paused
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Hairline stage filmstrip on the page surface */}
      <div
        role="tablist"
        aria-label="Incident investigation stages"
        onKeyDown={onKeyDown}
        className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4 sm:gap-x-6"
      >
        {incidentStages.map((stage, index) => {
          const selected = index === activeIndex;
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
              onClick={() => {
                setActiveIndex(index);
                setAutoPlay(false);
              }}
              className={cn(
                "relative flex min-h-[4.75rem] flex-col items-start justify-start border-t-2 pt-3 pb-2 text-left transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)]",
                selected
                  ? "border-line-strong text-ink"
                  : "border-line text-ink-3 hover:border-ink-3 hover:text-ink-2",
              )}
            >
              {selected ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-0.5 h-0.5 overflow-hidden"
                >
                  <span
                    key={`${stage.id}-${isRunning ? "run" : "stop"}`}
                    className={cn(
                      "block h-full w-full bg-accent",
                      isRunning ? "animate-progress" : "",
                    )}
                  />
                </span>
              ) : null}
              <span className="flex items-center gap-2 font-mono text-[0.6875rem] tabular-nums tracking-[0.08em]">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    selected ? "bg-accent" : "bg-ink-3/40",
                  )}
                />
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 text-[1.0625rem] font-semibold tracking-[-0.018em]">
                {stage.label}
              </span>
              <span className="mt-0.5 text-[0.8125rem] text-ink-3">
                {stage.shortStatus}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage panel: editorial context outside, pure product UI inside */}
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className="mt-8 sm:mt-10"
      >
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`Stage ${active.index} of 4: ${active.label}. ${active.headline}`}
        </p>

        <div
          key={active.id}
          className="grid gap-6 animate-fade sm:gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:items-start lg:gap-12"
        >
          {/* Editorial narrative on the section background */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone={active.provenanceTone} dot>
                {active.provenanceLabel}
              </Badge>
              <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                Stage {active.index} of 4
              </span>
            </div>
            <h3 className="type-subsection mt-3 text-ink">
              {active.headline}
            </h3>
            <p className="copy mt-2.5 text-ink-2">
              {active.summary}
            </p>

            {keyFact ? (
              <div className="mt-5 border-t border-line pt-3">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-3">
                  {keyFact[0]}
                </p>
                <p className="mt-1 font-mono text-[0.8125rem] text-ink">
                  {keyFact[1]}
                </p>
              </div>
            ) : null}
          </div>

          {/* Distinct product UI console window */}
          <div
            data-nosnippet="true"
            aria-describedby={`${baseId}-demo-note`}
            className="min-w-0 select-none overflow-hidden rounded-[var(--radius-md)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-panel)]"
          >
            <p id={`${baseId}-demo-note`} className="sr-only">
              Illustrative product demonstration using synthetic incident data.
              Not real customer data or live telemetry.
            </p>
            {active.id === "detect" ? <DetectArtifact /> : null}
            {active.id === "investigate" ? <InvestigateArtifact /> : null}
            {active.id === "authorize" ? <AuthorizeArtifact /> : null}
            {active.id === "verify" ? <VerifyArtifact /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
