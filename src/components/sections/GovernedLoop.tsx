import { ArrowDown, ArrowRight, Check, LockKeyhole } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuthorizationEnvelope } from "@/components/product/AuthorizationEnvelope";

const readOnlySteps = [
  {
    index: "01",
    name: "Detect",
    detail: "Edge detects a supported service failure.",
  },
  {
    index: "02",
    name: "Evidence",
    detail: "Collects relevant service state, logs and health checks.",
  },
  {
    index: "03",
    name: "Investigate",
    detail: "AI explains the likely cause using collected evidence.",
  },
  {
    index: "04",
    name: "Propose",
    detail: "Prepares a policy-checked action and recovery plan.",
  },
] as const;

const governedSteps = [
  {
    index: "05",
    name: "Execute",
    detail: "Runs only after Edge validates the approval.",
  },
  {
    index: "06",
    name: "Verify",
    detail: "Checks service health after execution.",
  },
  {
    index: "07",
    name: "Audit",
    detail: "Records evidence, decisions and outcomes.",
  },
] as const;

const boundaries = [
  "Allowlisted typed actions only; no arbitrary shell is exposed to the model.",
  "Proposer and approver are distinct identities; self-approval is refused.",
  "Nonce-bound, time-limited HMAC grants are revalidated by Edge before execution.",
  "No automatic rollback is claimed; failed verification leaves the incident open.",
] as const;

export function GovernedLoop() {
  return (
    <Section className="border-b border-line">
      <Container>
        <SectionHeading
          eyebrow="Governed AI remediation"
          title="Your team decides what runs in production."
          description="Sentrune investigates incidents without changing your servers. When it recommends a supported fix, the platform checks its scope and policy before asking an authorized team member to approve it."
        />

        {/* Open architectural state pipeline: top status hairlines + single focal Human Gate */}
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1.22fr)_auto_13.5rem_auto_minmax(0,0.92fr)] lg:items-center lg:gap-4">
          {/* Left Zone: Automated Read-Only (01-04) */}
          <div className="min-w-0 border-t-2 border-info pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-info">
                Automated · Read-only
              </span>
              <span className="font-mono text-[0.75rem] text-ink-3">
                Zero host mutation
              </span>
            </div>

            <ol className="mt-3.5 grid gap-x-6 gap-y-3.5 border-t border-line pt-3.5 sm:mt-4 sm:grid-cols-2 sm:gap-y-5 sm:pt-4">
              {readOnlySteps.map((step) => (
                <li key={step.index} className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[0.75rem] font-medium text-info numeric">
                      {step.index}
                    </span>
                    <span className="text-[1rem] font-semibold text-ink">
                      {step.name}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.875rem] leading-[1.5] text-ink-2">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Connector into Human Gate */}
          <div
            aria-hidden="true"
            className="flex justify-center text-accent lg:px-1"
          >
            <ArrowDown className="size-4 lg:hidden" />
            <ArrowRight className="hidden size-4 lg:block" />
          </div>

          {/* Single elevated focal node: Explicit Human Approval Gate */}
          <div className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-line-accent bg-accent-soft px-4 py-4 text-center sm:py-6">
            <span className="grid size-9 place-items-center rounded-full border border-line-accent bg-panel text-accent">
              <LockKeyhole className="size-4" aria-hidden="true" />
            </span>
            <p className="mt-3 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-accent">
              Human approval gate
            </p>
            <p className="mt-1.5 text-[0.8125rem] leading-[1.5] text-ink-2">
              Separate approver role, workspace policy check, and signed 5m
              grant.
            </p>
          </div>

          {/* Connector out of Human Gate */}
          <div
            aria-hidden="true"
            className="flex justify-center text-accent lg:px-1"
          >
            <ArrowDown className="size-4 lg:hidden" />
            <ArrowRight className="hidden size-4 lg:block" />
          </div>

          {/* Right Zone: Governed Execution & Proof (05-07) */}
          <div className="min-w-0 border-t-2 border-ok pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-ok">
                Governed · Verified
              </span>
              <span className="font-mono text-[0.75rem] text-ink-3">
                Scoped runner
              </span>
            </div>

            <ol className="mt-3.5 divide-y divide-line border-t border-line sm:mt-4">
              {governedSteps.map((step) => (
                <li
                  key={step.index}
                  className="min-w-0 py-2.5 first:pt-3 last:pb-0 sm:py-3 sm:first:pt-3.5"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[0.75rem] font-medium text-ok numeric">
                      {step.index}
                    </span>
                    <span className="text-[1rem] font-semibold text-ink">
                      {step.name}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[0.875rem] leading-[1.5] text-ink-2">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Lower detail split: Boundary guarantees + single framed Authorization Envelope */}
        <div className="mt-9 grid gap-8 border-t border-line pt-8 sm:mt-12 sm:gap-10 sm:pt-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-14">
          <div className="min-w-0">
            <h3 className="type-subsection">
              Safety rules enforced by the platform
            </h3>
            <p className="copy mt-2.5 max-w-xl">
              Sentrune checks the action type, target and approval before a
              change runs on your Linux server. These restrictions are enforced
              by the platform and Edge agent—not left to the AI model to decide.
            </p>

            <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {boundaries.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 text-[0.9375rem] leading-[1.55] text-ink-2"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-l-2 border-line-strong pl-3.5 text-[0.875rem] leading-[1.55] text-ink-3 sm:mt-5">
              Pilot investigations are team-managed over bounded Linux
              diagnostics; unsupervised remediation and full-stack APM tracing
              are not claimed.
            </p>
          </div>

          <AuthorizationEnvelope compact />
        </div>
      </Container>
    </Section>
  );
}
