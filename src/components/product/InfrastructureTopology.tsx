import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Cable,
  Lock,
  Server,
  ServerCog,
  Waypoints,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

type NodeProps = {
  icon: LucideIcon;
  name: string;
  detail: string;
  status?: "online" | "neutral";
};

function TopologyNode({ icon: Icon, name, detail, status = "neutral" }: NodeProps) {
  return (
    <div className="flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-line bg-panel-2/50 px-3 py-2">
      <Icon className="size-3.5 text-accent" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-mono text-[0.625rem] text-ink">{name}</p>
        <p className="truncate text-[0.625rem] text-ink-3">{detail}</p>
      </div>
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          status === "online" ? "bg-ok" : "bg-line-strong"
        }`}
      />
    </div>
  );
}

export function InfrastructureTopology() {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-panel shadow-[var(--shadow-panel)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink-3">
          Connectivity model
        </span>
        <Badge tone="accent" dot>
          Outbound only
        </Badge>
      </div>

      <div className="p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-4">
          <div>
            <p className="mono-label text-[0.5625rem]">Sentrune cloud</p>
            <div className="mt-2.5 space-y-1.5">
              <TopologyNode
                icon={ServerCog}
                name="Manager"
                detail="control plane"
              />
              <TopologyNode
                icon={Waypoints}
                name="Frontier"
                detail="tunnel broker"
              />
              <TopologyNode
                icon={BrainCircuit}
                name="Investigation worker"
                detail="AI investigation"
              />
            </div>
          </div>

          <div className="flex flex-row items-center justify-center gap-2 py-1 text-ink-3 sm:flex-col sm:gap-1.5 sm:py-0">
            <span
              aria-hidden="true"
              className="h-px w-8 border-t border-dashed border-line-strong sm:h-5 sm:w-px sm:border-l sm:border-t-0"
            />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-base px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.08em] text-ink-3">
              <Lock className="size-2.5 text-accent" aria-hidden="true" />
              Outbound TLS
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 border-t border-dashed border-line-strong sm:h-5 sm:w-px sm:border-l sm:border-t-0"
            />
          </div>

          <div>
            <p className="mono-label text-[0.5625rem]">Customer network</p>
            <div className="mt-2.5 space-y-1.5">
              <TopologyNode
                icon={Server}
                name="prod-web-03"
                detail="Ubuntu 24.04 · Edge"
                status="online"
              />
              <TopologyNode
                icon={Server}
                name="prod-web-04"
                detail="Ubuntu 24.04 · Edge"
                status="online"
              />
              <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-dashed border-line px-3 py-2 text-[0.625rem] text-ink-3">
                <Cable className="size-3.5" aria-hidden="true" />
                No inbound host ports
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-line bg-base/40 px-4 py-2.5 text-[0.6875rem] text-ink-3">
        Edge and Manager both dial out to Frontier. Hosts remain customer-owned; the
        console never executes a host command directly.
      </figcaption>
    </figure>
  );
}
