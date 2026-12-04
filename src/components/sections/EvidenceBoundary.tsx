import { CircleCheck, CircleX, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

const findings = [
  {
    claim: "The checkout-api systemd unit is in a failed state.",
    source: "systemd_status · 14:32:09Z",
  },
  {
    claim: "Nothing is listening on port 8443.",
    source: "port_status · 14:32:10Z",
  },
  {
    claim: "The unit reloaded nine seconds before the first failed probe.",
    source: "journald_logs · 14:31:52Z",
  },
] as const;

const rejected = [
  {
    claim: "Memory exhaustion",
    reason: "No pressure metrics or OOM events in the affected window.",
  },
  {
    claim: "Bad deployment",
    reason: "A deploy preceded the reload, but the unit exit explains the port loss.",
  },
] as const;

const envelope = [
  ["Approver", "org_admin"],
  ["Separation", "proposer ≠ approver"],
  ["Action", "restart_systemd_service"],
  ["Window", "14:42–14:47 UTC"],
] as const;

export function EvidenceBoundary() {
  return (
    <Section tone="light" className="border-y border-line">
      <Container>
        <SectionHeading
          eyebrow="Trust boundaries"
          title="Facts, hypotheses and human decisions never share an unlabeled box."
          description="Sentrune keeps the record honest. Observed facts carry probe names and timestamps. Model reasoning is labeled as inference, with a confidence score and the evidence it used. Authorization is a separate, deliberate human act."
        />

        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          <div className="rounded-[var(--radius-md)] border border-line bg-panel p-5 shadow-[var(--shadow-panel)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CircleCheck className="size-4 text-ok" aria-hidden="true" />
                <h3 className="text-[0.875rem] font-semibold tracking-[-0.01em]">
                  Confirmed findings
                </h3>
              </div>
              <Badge tone="ok">Observed</Badge>
            </div>
            <ul className="mt-4 space-y-4">
              {findings.map((finding) => (
                <li key={finding.claim}>
                  <p className="text-[0.8125rem] leading-[1.55] text-ink">
                    {finding.claim}
                  </p>
                  <p className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-ink-3">
                    {finding.source}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-md)] border border-dashed border-line-strong bg-panel-2/50 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CircleX className="size-4 text-warn" aria-hidden="true" />
                <h3 className="text-[0.875rem] font-semibold tracking-[-0.01em]">
                  Rejected hypotheses
                </h3>
              </div>
              <Badge tone="warn">Inferred</Badge>
            </div>
            <ul className="mt-4 space-y-4">
              {rejected.map((item) => (
                <li key={item.claim}>
                  <p className="text-[0.8125rem] font-medium leading-[1.55] text-ink">
                    {item.claim}
                  </p>
                  <p className="mt-1 text-[0.75rem] leading-[1.55] text-ink-3">
                    {item.reason}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink-3">
              Kept in the record · not discarded
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-line-accent bg-accent-soft p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
                <h3 className="text-[0.875rem] font-semibold tracking-[-0.01em]">
                  Human authorization
                </h3>
              </div>
              <Badge tone="accent">Explicit</Badge>
            </div>
            <dl className="mt-4 space-y-2.5">
              {envelope.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-3">
                  <dt className="mono-label text-[0.5625rem]">{label}</dt>
                  <dd className="text-right font-mono text-[0.625rem] text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-line pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink-3">
              Signed · time-bounded · revalidated
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-[0.8125rem] leading-[1.65] text-ink-2">
          Model investigations and deterministic fallbacks are tagged with different
          provenance. A model&apos;s recommendation is never treated as authorization
          to act.
        </p>
      </Container>
    </Section>
  );
}
