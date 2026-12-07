import {
  BrainCircuit,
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
    distro: "Ubuntu 24.04",
    unit: "nginx.service",
  },
  {
    name: "api-node-01",
    distro: "Debian 12",
    unit: "checkout-api.service",
  },
  {
    name: "db-replica-02",
    distro: "Rocky Linux 9",
    unit: "postgresql.service",
  },
] as const;

export function ArchitectureDiagram() {
  return (
    <figure
      aria-labelledby="architecture-diagram-title"
      className="relative overflow-hidden rounded-[var(--radius-lg)] border border-console-line-strong bg-console-bg shadow-[var(--shadow-panel)]"
    >
      {/* Diagram header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-console-line bg-console-bar px-4 py-3 sm:px-6">
        <span
          id="architecture-diagram-title"
          className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-console-ink"
        >
          Manager, Frontier &amp; Edge deployment topology
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent" dot>
            Outbound-only TLS
          </Badge>
          <Badge tone="outline">No inbound agent port</Badge>
        </div>
      </div>

      {/* Two-domain topology with endpoint-aligned Edge -> Frontier bridge */}
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_13.5rem_minmax(0,1.08fr)] lg:items-stretch lg:gap-0">
          {/* Left Domain: Sentrune Services */}
          <div className="flex min-w-0 flex-col justify-between rounded-[var(--radius-sm)] border-t-2 border-accent bg-console-surface/80 p-4 sm:p-5">
            <div className="flex flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent">
                  Sentrune services
                </p>
                <span className="font-mono text-[0.6875rem] text-console-ink-3">
                  Hosted control plane
                </span>
              </div>
              <p className="mt-1 text-[0.875rem] text-console-ink-2">
                Coordinates identity, policy, investigation, and approvals
                without direct host access.
              </p>

              {/* On desktop (lg), Frontier sits first so it aligns horizontally with Edge across the bridge.
                  On mobile/tablet (<lg), Frontier sits last right above the upward tunnel bridge. */}
              <div className="mt-4 flex flex-col">
                <div className="order-last mt-2 rounded-[var(--radius-xs)] border-l-2 border-accent bg-accent-soft px-3.5 py-3 lg:order-first lg:mt-0 lg:mb-3">
                  <div className="flex items-start gap-2.5">
                    <Waypoints
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                          Frontier
                        </p>
                        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent">
                          Tunnel broker
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.8125rem] leading-[1.45] text-console-ink-2">
                        Terminates authenticated outbound TLS sessions dialed by
                        Edge and Manager.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-console-line border-t border-console-line">
                  <div className="flex items-start gap-3 py-3.5">
                    <ServerCog
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                          Manager
                        </p>
                        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-console-ink-3">
                          Control plane
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.8125rem] leading-[1.5] text-console-ink-2">
                        Tenant auth, workspace policy, human approval grants,
                        and hash-chained audit.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 py-3.5 pb-1">
                    <BrainCircuit
                      className="mt-0.5 size-4 shrink-0 text-info"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                          Investigation worker
                        </p>
                        <span className="font-mono text-[0.6875rem] text-console-ink-3">
                          Pilot-managed
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.8125rem] leading-[1.5] text-console-ink-2">
                        Synthesizes cited hypotheses from size-capped, redacted
                        probe bundles.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Trust & Firewall Boundary Bridge: aligned directly between Edge (right) and Frontier (left) */}
          <div className="relative flex flex-col items-center justify-center py-2 lg:justify-start lg:px-2 lg:pt-[8.35rem] lg:pb-0">
            {/* Desktop vertical trust-boundary dashed line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 left-1/2 hidden -translate-x-1/2 border-l border-dashed border-console-line-strong lg:block"
            />
            {/* Mobile/Tablet horizontal trust-boundary dashed line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 border-t border-dashed border-console-line-strong lg:hidden"
            />

            {/* Mobile/Tablet upward directional SVG arrow (Edge -> Frontier) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 28"
              fill="none"
              className="relative z-10 mb-1.5 h-7 w-6 lg:hidden"
            >
              <path
                d="M12 26 L12 4"
                stroke="var(--viz-wire-accent)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <path
                d="M7 9 L12 3 L17 9"
                stroke="var(--viz-wire-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Desktop horizontal directional SVG wire (Edge on right dials Frontier on left) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 24"
              fill="none"
              className="relative z-10 mb-2.5 hidden h-6 w-full lg:block"
            >
              <path
                d="M 194 12 L 8 12"
                stroke="var(--viz-wire-accent)"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <path
                d="M 16 6 L 6 12 L 16 18"
                stroke="var(--viz-wire-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="194" cy="12" r="3.5" fill="var(--viz-wire-accent)" />
            </svg>

            {/* High-contrast connection callout */}
            <div className="relative z-10 rounded-[var(--radius-xs)] border border-line-accent bg-console-bg px-3 py-2 text-center shadow-[var(--shadow-panel)]">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[0.75rem] font-semibold text-accent">
                <Lock className="size-3.5" aria-hidden="true" />
                Outbound TLS
              </span>
              <span className="mt-0.5 block whitespace-nowrap font-mono text-[0.6875rem] text-console-ink-2">
                Edge dials Frontier
              </span>
              <span className="mt-0.5 block whitespace-nowrap font-mono text-[0.6875rem] text-console-ink-3">
                Firewall boundary
              </span>
            </div>

            {/* Mobile/Tablet bottom stem */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 20"
              fill="none"
              className="relative z-10 mt-1.5 h-5 w-6 lg:hidden"
            >
              <path
                d="M12 16 L12 0"
                stroke="var(--viz-wire-accent)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle cx="12" cy="16" r="3" fill="var(--viz-wire-accent)" />
            </svg>
          </div>

          {/* Right Domain: Customer-Owned Linux Infrastructure */}
          <div className="flex min-w-0 flex-col justify-between rounded-[var(--radius-sm)] border-t-2 border-ok bg-console-surface/80 p-4 sm:p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ok">
                  Customer Linux infrastructure
                </p>
                <Badge tone="ok">Customer-owned</Badge>
              </div>
              <p className="mt-1 text-[0.875rem] text-console-ink-2">
                Your VPC, cloud instances, or bare-metal hosts. Workloads stay
                in your environment.
              </p>

              {/* Prominent Sentrune Edge architectural layer */}
              <div className="mt-4 rounded-[var(--radius-xs)] border-l-2 border-ok bg-ok-soft px-3.5 py-3">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 size-4 shrink-0 text-ok"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono text-[0.875rem] font-semibold text-console-ink">
                        Edge
                      </p>
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ok">
                        Go systemd agent
                      </span>
                    </div>
                    <p className="mt-0.5 text-[0.8125rem] leading-[1.45] text-console-ink-2">
                      Runs fixed read-only probes and revalidates signed HMAC
                      grants locally before executing approved actions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean hairline host inventory (no nested boxes) */}
              <ul className="mt-3.5 divide-y divide-console-line border-y border-console-line font-mono text-[0.8125rem]">
                {customerHosts.map((host) => (
                  <li
                    key={host.name}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2 text-console-ink">
                      <Server
                        className="size-3.5 shrink-0 text-ok"
                        aria-hidden="true"
                      />
                      <span className="truncate font-medium">{host.name}</span>
                      <span className="hidden text-console-ink-3 sm:inline">
                        , {host.distro}
                      </span>
                    </span>
                    <span className="text-[0.75rem] text-console-ink-2">
                      {host.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 pt-1 font-mono text-[0.75rem] text-console-ink-3">
              <span>Portable customer-hosted worker</span>
              <span>In development</span>
            </div>
          </div>
        </div>
      </div>

      {/* Diagram caption */}
      <figcaption className="border-t border-console-line bg-console-bar px-4 py-3 text-[0.8125rem] text-console-ink-3 sm:px-6">
        Sentrune never hosts customer workloads or requires inbound host ports
        or SSH. Both Manager and Edge initiate outbound TLS sessions to
        Frontier, and Edge enforces local policy before running any approved
        action.
      </figcaption>
    </figure>
  );
}
