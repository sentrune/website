import {
  BrainCircuit,
  Cable,
  Lock,
  Server,
  ServerCog,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const customerHosts = [
  {
    name: "web-edge-03",
    detail: "Ubuntu 24.04 · Go Edge systemd unit",
    unit: "nginx.service",
  },
  {
    name: "api-node-01",
    detail: "Debian 12 · Go Edge systemd unit",
    unit: "checkout-api.service",
  },
  {
    name: "db-replica-02",
    detail: "Rocky Linux 9 · Go Edge systemd unit",
    unit: "postgresql.service",
  },
] as const;

export function ArchitectureDiagram() {
  return (
    <figure
      aria-labelledby="architecture-diagram-title"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-panel)]"
    >
      {/* Diagram header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-console-line bg-console-bar px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Cable className="size-4 text-accent" aria-hidden="true" />
          <span
            id="architecture-diagram-title"
            className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-console-ink"
          >
            Deployment &amp; connectivity topology
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent" dot>
            Outbound-only TLS
          </Badge>
          <Badge tone="outline">Zero inbound host ports</Badge>
        </div>
      </div>

      {/* Main topology canvas */}
      <div className="p-4 sm:p-6 lg:p-7">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_14.5rem_minmax(0,1.06fr)] lg:items-center lg:gap-0">
          {/* Left Zone: Sentrune-hosted Control Plane */}
          <div className="rounded-[var(--radius-md)] border border-console-line bg-console-surface p-4 sm:p-5">
            <div className="border-b border-console-line pb-3">
              <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent">
                Sentrune control plane
              </p>
              <p className="mt-0.5 text-[0.875rem] text-console-ink-3">
                Shared SaaS control plane · Hosted by Sentrune
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="rounded-[var(--radius-sm)] border border-console-line bg-console-bg p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[7px] border border-console-line bg-console-surface text-accent">
                    <ServerCog className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                      Manager
                    </p>
                    <p className="text-[0.8125rem] text-console-ink-2">
                      Identity, workspaces, policy, approvals &amp; audit
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[var(--radius-sm)] border border-line-accent bg-accent-soft p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[7px] border border-line-accent bg-console-bg text-accent">
                    <Waypoints className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                      Frontier
                    </p>
                    <p className="text-[0.8125rem] text-console-ink-2">
                      Authenticated TLS tunnel broker (outbound-only)
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[var(--radius-sm)] border border-console-line bg-console-bg p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[7px] border border-console-line bg-console-surface text-info">
                    <BrainCircuit className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                        Investigation worker
                      </p>
                      <span className="font-mono text-[0.6875rem] text-console-ink-3">
                        Pilot-managed
                      </span>
                    </div>
                    <p className="text-[0.8125rem] text-console-ink-2">
                      AI reasoning on redacted, bounded diagnostics
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Network Boundary Bridge: non-overlapping flexbox wire + boundary pill */}
          <div className="flex flex-col items-center justify-center lg:flex-row">
            {/* Mobile top vertical dashed connector */}
            <div
              aria-hidden="true"
              className="flex flex-col items-center lg:hidden"
            >
              <span className="h-5 w-px border-l border-dashed border-accent/70" />
            </div>

            {/* Desktop left unobstructed dashed wire terminating into Frontier */}
            <div
              aria-hidden="true"
              className="hidden flex-1 items-center lg:flex"
            >
              <svg
                viewBox="0 0 40 16"
                fill="none"
                className="h-4 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M 4 8 L 40 8"
                  stroke="var(--viz-wire-accent)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <path
                  d="M 10 3 L 4 8 L 10 13"
                  stroke="var(--viz-wire-accent)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Center Outbound TLS boundary card */}
            <div className="shrink-0 rounded-[var(--radius-sm)] border border-line-accent bg-console-surface px-3.5 py-2.5 text-center shadow-[var(--shadow-panel)]">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[0.75rem] font-medium text-accent">
                <Lock className="size-3.5" aria-hidden="true" />
                Outbound TLS
              </span>
              <span className="mt-0.5 block whitespace-nowrap font-mono text-[0.6875rem] text-console-ink-3">
                Edge dials Frontier
              </span>
            </div>

            {/* Desktop right unobstructed dashed wire emerging from Customer Network */}
            <div
              aria-hidden="true"
              className="hidden flex-1 items-center lg:flex"
            >
              <svg
                viewBox="0 0 40 16"
                fill="none"
                className="h-4 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M 0 8 L 36 8"
                  stroke="var(--viz-wire-accent)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle cx="36" cy="8" r="2.5" fill="var(--viz-wire-accent)" />
              </svg>
            </div>

            {/* Mobile bottom vertical dashed connector */}
            <div
              aria-hidden="true"
              className="flex flex-col items-center lg:hidden"
            >
              <span className="h-5 w-px border-l border-dashed border-accent/70" />
            </div>
          </div>

          {/* Right Zone: Customer-Owned Infrastructure */}
          <div className="rounded-[var(--radius-md)] border border-console-line-strong bg-console-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-line pb-3">
              <div>
                <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ok">
                  Customer infrastructure
                </p>
                <p className="mt-0.5 text-[0.875rem] text-console-ink-3">
                  Your VPC, cloud, or bare-metal servers · Workloads stay yours
                </p>
              </div>
              <Badge tone="ok">Customer-owned</Badge>
            </div>

            <div className="mt-4 space-y-2.5">
              {customerHosts.map((host) => (
                <div
                  key={host.name}
                  className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-console-line bg-console-bg px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Server
                      className="size-4 shrink-0 text-ok"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[0.875rem] font-medium text-console-ink">
                        {host.name}
                      </p>
                      <p className="truncate text-[0.8125rem] text-console-ink-3">
                        {host.detail}
                      </p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 rounded-[5px] border border-console-line bg-console-surface px-2 py-0.5 font-mono text-[0.6875rem] text-console-ink-2 sm:inline-block">
                    {host.unit}
                  </span>
                </div>
              ))}

              {/* Customer-hosted worker slot (truthful status: in development) */}
              <div className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-dashed border-console-line-strong bg-console-surface-2/60 px-3.5 py-2.5">
                <ShieldCheck
                  className="mt-0.5 size-4 shrink-0 text-console-ink-3"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[0.8125rem] font-medium text-console-ink">
                      Customer-hosted investigation worker
                    </p>
                    <span className="rounded-[4px] border border-console-line bg-console-bg px-1.5 py-0.5 font-mono text-[0.6875rem] text-console-ink-3">
                      In development
                    </span>
                  </div>
                  <p className="mt-0.5 text-[0.8125rem] text-console-ink-3">
                    Portable worker support for teams running model execution
                    inside their own network boundary.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagram caption */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-console-line bg-console-bar px-4 py-3 text-[0.8125rem] text-console-ink-3 sm:px-6">
        <span>
          Sentrune does not host customer workloads. Both Edge and Manager dial
          outbound to Frontier; Edge enforces local node policy before any
          approved execution.
        </span>
      </figcaption>
    </figure>
  );
}
