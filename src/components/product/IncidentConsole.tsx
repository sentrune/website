import { Badge } from "@/components/ui/Badge";
import { LogoMark } from "@/components/layout/Logo";

const observed = [
  { command: "systemctl is-active", value: "failed", tone: "crit" },
  { command: "port 8443", value: "refused", tone: "crit" },
  { command: "5xx rate", value: "18.4%", tone: "warn" },
  { command: "last change", value: "deploy 2f8c1a", tone: "neutral" },
] as const;

export function IncidentConsole() {
  return (
    <figure
      aria-labelledby="incident-demo-title"
      className="relative mx-auto w-full min-w-0 max-w-[41rem]"
    >
      <div className="min-w-0 overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-panel shadow-[var(--shadow-float)]">
        <div className="flex h-10 min-w-0 items-center justify-between gap-2 border-b border-line bg-base/40 px-3.5">
          <div className="flex min-w-0 items-center gap-2 text-ink-2">
            <LogoMark className="size-3.5 shrink-0" />
            <span className="truncate font-mono text-[0.5625rem] uppercase tracking-[0.16em]">
              Sentrune / Operations
            </span>
          </div>
          <Badge tone="outline" className="shrink-0 normal-case tracking-normal">
            Example
          </Badge>
        </div>

        <div className="p-3.5 sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-crit" aria-hidden="true" />
                  INC-2481
                </span>
                <span aria-hidden="true">·</span>
                <span>prod-web-03</span>
                <span aria-hidden="true">·</span>
                <span>14:32:08 UTC</span>
              </p>
              <h2
                id="incident-demo-title"
                className="mt-1.5 text-[1.0125rem] font-[580] tracking-[-0.02em] text-ink"
              >
                checkout-api is not serving
              </h2>
            </div>
            <Badge tone="crit" dot className="shrink-0">
              Service down
            </Badge>
          </div>

          <div className="mt-3.5 grid gap-2.5 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[var(--radius-sm)] border border-line bg-panel-2/50 p-3">
              <div className="flex items-center justify-between">
                <span className="mono-label text-[0.5625rem]">Observed</span>
                <span className="font-mono text-[0.5625rem] text-ink-3">
                  read-only probes
                </span>
              </div>
              <dl className="mt-2 space-y-1.5 font-mono text-[0.6875rem]">
                {observed.map((row) => (
                  <div key={row.command} className="flex items-baseline justify-between gap-3">
                    <dt className="truncate text-ink-3">{row.command}</dt>
                    <dd
                      className={
                        row.tone === "crit"
                          ? "text-crit"
                          : row.tone === "warn"
                            ? "text-warn"
                            : "text-ink-2"
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-[var(--radius-sm)] border border-dashed border-warn/35 bg-warn/[0.045] p-3">
              <div className="flex items-center justify-between">
                <span className="mono-label text-[0.5625rem] text-warn">AI hypothesis</span>
                <span className="font-mono text-[0.5625rem] text-warn">0.92</span>
              </div>
              <p className="mt-2 text-[0.75rem] leading-[1.5] text-ink-2">
                The unit reloaded at 14:31:52Z. The worker exited before it could
                re-bind port 8443.
              </p>
              <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink-3">
                Supported by evidence 1–3
              </p>
            </div>
          </div>

          <div className="mt-2.5 rounded-[var(--radius-sm)] border border-line bg-panel-2/40 p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="mono-label text-[0.5625rem]">Proposed remediation</p>
                <p className="mt-1 truncate font-mono text-[0.6875rem] text-ink">
                  restart_systemd_service{" "}
                  <span className="text-ink-3">checkout-api</span>
                </p>
              </div>
              <Badge tone="warn" dot className="shrink-0">
                Awaiting approval
              </Badge>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-ink-3">
              <span>risk: low</span>
              <span>scope: prod-web-03</span>
              <span>expires: 14:47Z</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-line pt-2.5">
            <p className="text-[0.6875rem] text-ink-3">
              Approval is a human decision, recorded in the audit trail.
            </p>
            <Badge tone="accent" className="shrink-0">
              Human governed
            </Badge>
          </div>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-base/50 px-3.5 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">
          <span>Illustrative example · synthetic data</span>
          <span>Not live telemetry</span>
        </figcaption>
      </div>
    </figure>
  );
}
