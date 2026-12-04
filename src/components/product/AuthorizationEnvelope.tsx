import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const envelope: ReadonlyArray<readonly [string, string]> = [
  ["proposal", "rmd-117"],
  ["action", "restart_systemd_service"],
  ["target", "prod-web-03 / checkout-api"],
  ["window", "14:42–14:47 UTC"],
  ["approver", "org_admin"],
  ["rule", "proposer ≠ approver"],
];

export function AuthorizationEnvelope({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-panel shadow-[var(--shadow-panel)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
          <h3 className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink">
            Authorization envelope
          </h3>
        </div>
        <Badge tone="warn" dot>
          Approval required
        </Badge>
      </div>
      <dl className={compact ? "px-4 py-2" : "px-4 py-3"}>
        {envelope.map(([label, value]) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-4 border-b border-line py-2 last:border-b-0"
          >
            <dt className="mono-label text-[0.5625rem]">{label}</dt>
            <dd className="text-right font-mono text-[0.625rem] text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-base/40 px-4 py-3 font-mono text-[0.5625rem] text-ink-3">
        <span>authorization_hash a41f…9c2e</span>
        <span className="text-accent">HMAC signed</span>
      </div>
    </div>
  );
}
