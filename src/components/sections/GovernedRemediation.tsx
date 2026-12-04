import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuthorizationEnvelope } from "@/components/product/AuthorizationEnvelope";

const steps = [
  {
    title: "Typed proposal",
    body: "The investigator proposes an allowlisted action with a target, a risk level and the checks required to call it successful.",
    detail: "restart_systemd_service · prod-web-03",
  },
  {
    title: "Policy check",
    body: "The Manager validates the action against workspace policy and the node's own constraints before a human is asked to decide.",
    detail: "action allowlist · target scope",
  },
  {
    title: "Human approval",
    body: "An authorized operator approves one action for one time window. The proposer cannot approve their own proposal.",
    detail: "signed authorization · proposer excluded",
  },
  {
    title: "Restricted execution",
    body: "The Edge verifies the signed authorization and runs only the approved action inside its restricted runner.",
    detail: "console never runs host commands",
  },
  {
    title: "Evidence-based verification",
    body: "A separate check confirms service state, port binding and error rate across an observation window. Exit code alone is not proof.",
    detail: "fresh probes · baseline window",
  },
] as const;

const safeguards = [
  "Allowlisted actions, never free-form shell",
  "Proposer and approver are separate identities",
  "Authorization expires within minutes",
  "Execution is revalidated immediately before it runs",
] as const;

export function GovernedRemediation() {
  return (
    <Section className="border-b border-line">
      <Container>
        <SectionHeading
          eyebrow="Governed remediation"
          title="Autonomy where it is safe. A human where it matters."
          description="Sentrune can investigate on its own. It cannot act on its own. Remediation moves through a typed proposal, a policy check, a signed human approval and a restricted execution path."
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <ol className="border-l border-line">
            {steps.map((step, index) => (
              <li key={step.title} className="relative pb-7 pl-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[9px] top-0 grid size-4 place-items-center rounded-full border border-line-accent bg-panel font-mono text-[0.5rem] text-accent"
                >
                  {index + 1}
                </span>
                <h3 className="type-card">{step.title}</h3>
                <p className="copy mt-1.5 max-w-xl">{step.body}</p>
                <p className="mt-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink-3">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          <div className="space-y-3">
            <AuthorizationEnvelope />

            <ul className="grid gap-2 rounded-[var(--radius-md)] border border-line bg-panel/60 p-4 sm:grid-cols-2">
              {safeguards.map((safeguard) => (
                <li
                  key={safeguard}
                  className="flex items-start gap-2 text-[0.75rem] leading-[1.5] text-ink-2"
                >
                  <Check className="mt-0.5 size-3 shrink-0 text-ok" aria-hidden="true" />
                  {safeguard}
                </li>
              ))}
            </ul>

            <p className="rounded-[var(--radius-sm)] border border-line bg-panel-2/40 p-4 text-[0.75rem] leading-[1.6] text-ink-3">
              <span className="font-medium text-ink-2">No automatic rollback is claimed.</span>{" "}
              If verification fails, the incident stays open for human review.
              P14 governed remediation is validated on staging; pilot availability is
              limited.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
