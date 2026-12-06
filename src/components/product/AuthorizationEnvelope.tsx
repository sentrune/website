import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const envelope: ReadonlyArray<readonly [string, string]> = [
  ["proposal", "rmd-117"],
  ["action", "restart_systemd_service"],
  ["target", "web-edge-03 / nginx.service"],
  ["window", "14:34–14:39 UTC"],
  // Display label for the synthetic grant; the RBAC id is org_admin.
  ["approver", "Workspace Admin"],
  ["rule", "proposer ≠ approver"],
];

export function AuthorizationEnvelope({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-console-bg shadow-[var(--shadow-panel)]">
      <div className="flex items-center justify-between gap-3 border-b border-console-line bg-console-bar px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
          <h3 className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-console-ink">
            Authorization envelope
          </h3>
        </div>
        <Badge tone="warn" dot>
          Approval required
        </Badge>
      </div>
      <dl className={compact ? "px-4 py-2 sm:px-5" : "px-4 py-3 sm:px-5"}>
        {envelope.map(([label, value]) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-4 border-b border-console-line py-2.5 last:border-b-0"
          >
            <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-console-ink-3">
              {label}
            </dt>
            <dd className="min-w-0 break-words text-right font-mono text-[0.8125rem] text-console-ink">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-console-line bg-console-bar px-4 py-3 font-mono text-[0.75rem] text-console-ink-3 sm:px-5">
        <span>authorization_hash a41f…9c2e</span>
        <span className="font-medium text-accent">HMAC signed</span>
      </div>
    </div>
  );
}
