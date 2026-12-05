import {
  CheckCircle2,
  FileSearch,
  LockKeyhole,
  ShieldCheck,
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

const journeyPills = [
  { step: "01", label: "Detect", state: "done" },
  { step: "02", label: "Investigate", state: "done" },
  { step: "03", label: "Authorize", state: "active" },
  { step: "04", label: "Verify", state: "next" },
] as const;

export function HeroInvestigationCanvas() {
  return (
    <figure
      aria-labelledby="hero-workbench-title"
      className="relative mx-auto w-full min-w-0"
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-float)]">
        {/* Top application chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-line bg-console-bar px-4 py-2.5 sm:px-5">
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
              <span className="hidden text-console-ink-3 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden text-console-ink-3 sm:inline">
                {syntheticIncidentMeta.host}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center rounded-[6px] border border-console-line bg-console-bg px-2.5 py-0.5 font-mono text-[0.6875rem] text-console-ink-3">
            Illustrative example · Synthetic data
          </span>
        </div>

        {/* Incident summary & stage progression header */}
        <div className="flex flex-col justify-between gap-3 border-b border-console-line bg-console-surface/70 px-4 py-3.5 sm:px-5 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="crit" dot>
                Service down
              </Badge>
              <span className="font-mono text-[0.75rem] text-console-ink-2">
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
              className="mt-1.5 text-[1.125rem] font-[570] leading-snug tracking-[-0.02em] text-console-ink sm:text-[1.25rem]"
            >
              nginx.service exited after reload and released port 443
            </h2>
          </div>

          <ol
            aria-label="Incident workflow progression"
            className="flex flex-wrap items-center gap-1.5"
          >
            {journeyPills.map((item) => (
              <li
                key={item.step}
                className={
                  item.state === "active"
                    ? "inline-flex items-center gap-1.5 rounded-[7px] border border-line-accent bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] font-medium text-accent"
                    : item.state === "done"
                      ? "inline-flex items-center gap-1.5 rounded-[7px] border border-console-line bg-console-bg px-2.5 py-1 font-mono text-[0.75rem] text-console-ink-2"
                      : "inline-flex items-center gap-1.5 rounded-[7px] border border-dashed border-console-line px-2.5 py-1 font-mono text-[0.75rem] text-console-ink-3"
                }
              >
                <span className="numeric opacity-75">{item.step}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Three-column operational workbench: Observed | Hypothesis | Authorization & Verification */}
        <div className="grid divide-y divide-console-line lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.98fr)_minmax(0,0.94fr)] lg:divide-x lg:divide-y-0">
          {/* Column 1: Observed diagnostic evidence */}
          <div className="min-w-0 p-4 lg:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileSearch className="size-4 text-info" aria-hidden="true" />
                <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-console-ink">
                  Observed evidence
                </span>
              </div>
              <Badge tone="info">Read-only</Badge>
            </div>

            <dl className="mt-3 space-y-2">
              {heroObservedProbes.map((row, index) => (
                <div
                  key={row.id}
                  className={
                    index > 1
                      ? "hidden rounded-[var(--radius-sm)] border border-console-line bg-console-surface px-3 py-2 sm:block"
                      : "rounded-[var(--radius-sm)] border border-console-line bg-console-surface px-3 py-2"
                  }
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[0.75rem]">
                    <dt className="min-w-0 truncate text-console-ink-3">
                      <span className="mr-1.5 text-info">{row.id}</span>
                      {row.probe}
                    </dt>
                    <span className="shrink-0 text-[0.6875rem] text-console-ink-3 numeric">
                      {row.at}
                    </span>
                  </div>
                  <dd
                    className={
                      row.tone === "crit"
                        ? "mt-0.5 font-mono text-[0.8125rem] font-medium text-crit"
                        : row.tone === "warn"
                          ? "mt-0.5 font-mono text-[0.8125rem] font-medium text-warn"
                          : "mt-0.5 font-mono text-[0.8125rem] font-medium text-ok"
                    }
                  >
                    {row.output}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-2.5 hidden overflow-hidden rounded-[var(--radius-sm)] border border-console-line bg-console-code lg:block">
              <div className="flex items-center justify-between border-b border-console-line px-3 py-1 font-mono text-[0.6875rem] text-console-ink-3">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="size-3 text-info" aria-hidden="true" />
                  journalctl -u nginx -n 2
                </span>
                <span>capped · redacted</span>
              </div>
              <div className="space-y-1 p-2.5 font-mono text-[0.75rem] leading-[1.45]">
                {heroJournalLines.slice(1).map((line) => (
                  <p key={line.ts} className="break-words text-console-ink-2">
                    <span className="mr-1.5 text-console-ink-3 numeric">
                      {line.ts}
                    </span>
                    <span className="text-crit">{line.text}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: AI investigation (distinct provenance boundary) */}
          <div className="min-w-0 bg-console-surface/35 p-4 lg:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-warn" aria-hidden="true" />
                <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-console-ink">
                  AI investigation
                </span>
              </div>
              <Badge tone="warn">Inferred · 0.91</Badge>
            </div>

            <div className="mt-3 rounded-[var(--radius-sm)] border border-dashed border-warn/45 bg-warn-soft p-3.5">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-warn">
                Primary hypothesis
              </p>
              <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-console-ink">
                During the 14:31:52Z reload, the incoming nginx worker raced the
                exiting process on <code className="font-mono text-[0.8125rem]">:443</code>,
                failed to bind, and exited. Configuration syntax is valid.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["Cites E-01", "Cites E-02", "Cites E-03"].map((cite) => (
                  <span
                    key={cite}
                    className="rounded-[5px] border border-warn/30 bg-console-bg px-2 py-0.5 font-mono text-[0.6875rem] text-console-ink-2"
                  >
                    {cite}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 hidden rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-3.5 sm:block">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-console-ink-3">
                Ruled out by evidence
              </p>
              <ul className="mt-2 space-y-2 text-[0.8125rem] leading-[1.5] text-console-ink-2">
                <li className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-console-ink-3"
                  />
                  <span>
                    <strong className="font-medium text-console-ink">
                      Config syntax:
                    </strong>{" "}
                    <code className="font-mono">nginx -t</code> passed (exit 0).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-console-ink-3"
                  />
                  <span>
                    <strong className="font-medium text-console-ink">
                      TLS expiry:
                    </strong>{" "}
                    Active cert valid 64 days; no handshake errors.
                  </span>
                </li>
              </ul>
            </div>

            <p className="mt-3 hidden border-l-2 border-warn/50 pl-3 text-[0.8125rem] leading-[1.5] text-console-ink-3 lg:block">
              Hypotheses never authorize execution on their own.
            </p>
          </div>

          {/* Column 3: Human authorization boundary & verification */}
          <div className="min-w-0 p-4 lg:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
                <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-console-ink">
                  Governed action
                </span>
              </div>
              <Badge tone="accent" dot>
                Human gate
              </Badge>
            </div>

            <div className="mt-3 rounded-[var(--radius-sm)] border border-console-line bg-console-surface p-3">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3">
                Allowlisted proposal · rmd-117
              </p>
              <p className="mt-1 break-all font-mono text-[0.8125rem] font-medium text-console-ink">
                restart_systemd_service{" "}
                <span className="text-accent">nginx</span>
              </p>
              <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.75rem] text-console-ink-3">
                <span>host: web-edge-03</span>
                <span>risk: low</span>
              </div>
            </div>

            <div className="mt-2.5 rounded-[var(--radius-sm)] border border-line-accent bg-accent-soft p-3">
              <div className="flex items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-accent">
                <LockKeyhole className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Human approval boundary</span>
              </div>
              <dl className="mt-2 space-y-1 font-mono text-[0.75rem]">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-console-ink-3">Approver</dt>
                  <dd className="text-console-ink">org_admin (separate)</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-console-ink-3">Grant</dt>
                  <dd className="text-accent">HMAC · 5m window</dd>
                </div>
              </dl>
            </div>

            <div className="mt-2.5 rounded-[var(--radius-sm)] border border-ok/30 bg-ok-soft p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-ok">
                  <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                  Verification
                </span>
                <span className="font-mono text-[0.6875rem] text-ok">
                  Post-action
                </span>
              </div>
              <ul className="mt-1.5 space-y-1 font-mono text-[0.75rem] text-console-ink-2">
                <li className="flex items-center justify-between gap-2">
                  <span>nginx.service</span>
                  <span className="font-medium text-ok">active (running)</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>port 443 · 5xx</span>
                  <span className="font-medium text-ok">LISTEN · 0.0%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom provenance footer */}
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-console-line bg-console-bar px-4 py-2 font-mono text-[0.75rem] text-console-ink-3 sm:px-5">
          <span>
            From a failed service to a verified recovery · Linked in an
            append-only audit trail
          </span>
          <span className="text-console-ink-2">Not live customer telemetry</span>
        </figcaption>
      </div>
    </figure>
  );
}
