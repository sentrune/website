import { Badge } from "@/components/ui/Badge";

const rows = [
  {
    tone: "ok" as const,
    status: "Validated on staging",
    label: "P13 AI investigation",
  },
  {
    tone: "ok" as const,
    status: "Validated on staging",
    label: "P14 governed remediation",
  },
  {
    tone: "warn" as const,
    status: "In development",
    label: "P15 onboarding & autonomous monitoring",
  },
  {
    tone: "outline" as const,
    status: "Not yet available",
    label: "Public signup, billing, BYO AI workers",
  },
];

export function MaturityPanel() {
  return (
    <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
      <p className="mono-label text-[0.5625rem]">Rollout status</p>
      <ul className="mt-4 space-y-3.5">
        {rows.map((row) => (
          <li key={row.label}>
            <Badge tone={row.tone}>{row.status}</Badge>
            <p className="mt-1.5 text-[0.75rem] leading-[1.5] text-ink-2">
              {row.label}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-line pt-3 text-[0.6875rem] leading-[1.55] text-ink-3">
        Staging validation is not a production guarantee. This site does not imply
        certifications, customer deployments or uptime commitments.
      </p>
    </div>
  );
}
