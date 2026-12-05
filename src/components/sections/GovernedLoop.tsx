import { ArrowRight, Check, LockKeyhole, ShieldAlert } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuthorizationEnvelope } from "@/components/product/AuthorizationEnvelope";

const readOnlySteps = [
  {
    index: "01",
    name: "Detect",
    detail: "Service failure observed by Edge",
  },
  {
    index: "02",
    name: "Evidence",
    detail: "Capped read-only probes collected",
  },
  {
    index: "03",
    name: "Investigate",
    detail: "AI hypothesis cited to evidence",
  },
  {
    index: "04",
    name: "Propose",
    detail: "Allowlisted action & check plan",
  },
] as const;

const governedSteps = [
  {
    index: "05",
    name: "Execute",
    detail: "Edge revalidates signature & runs scoped action",
  },
  {
    index: "06",
    name: "Verify",
    detail: "Fresh probes confirm recovery window",
  },
  {
    index: "07",
    name: "Audit",
    detail: "Hash-chained record links every stage",
  },
] as const;

const boundaries = [
  "Allowlisted typed actions only; Sentrune never exposes an arbitrary shell to the model.",
  "Proposer and approver are distinct identities; self-approval is refused by policy.",
  "Every approval grant is time-bounded and revalidated by the Edge immediately before execution.",
  "No automatic rollback is claimed. If post-action verification fails, the incident stays open for human operators.",
] as const;

export function GovernedLoop() {
  return (
    <Section className="border-b border-line">
      <Container>
        <SectionHeading
          eyebrow="The governed incident loop"
          title="Investigation is automated. Execution is governed."
          description="Sentrune connects diagnostic evidence, proposed actions, human authorization, and recovery verification in one unbroken chain, with an explicit authority gate before any host state changes."
        />

        {/* Visual pipeline with vertically centered human authority gate and explicit connectors */}
        <div className="mt-9 rounded-[var(--radius-lg)] border border-line-strong bg-panel p-5 shadow-[var(--shadow-panel)] sm:p-6 lg:mt-10 lg:p-7">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_auto_14.5rem_auto_minmax(0,0.95fr)] lg:items-center lg:gap-0">
            {/* Automated Read-Only Zone */}
            <div className="rounded-[var(--radius-md)] border border-line bg-base-raised/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-info">
                  Automated · Read-only
                </span>
                <span className="font-mono text-[0.75rem] text-ink-3">
                  No host mutation
                </span>
              </div>

              <ol className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {readOnlySteps.map((step) => (
                  <li
                    key={step.index}
                    className="rounded-[var(--radius-sm)] border border-line bg-panel p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.9375rem] font-semibold text-ink">
                        {step.name}
                      </span>
                      <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                        {step.index}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.8125rem] leading-[1.45] text-ink-2">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Connector 1 */}
            <div
              aria-hidden="true"
              className="hidden items-center px-2 text-accent lg:flex"
            >
              <span className="h-px w-4 bg-line-accent" />
              <ArrowRight className="size-4 -ml-1" />
            </div>

            {/* Proportionate Human Authorization Boundary */}
            <div className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-line-accent bg-accent-soft px-4 py-5 text-center">
              <span className="grid size-9 place-items-center rounded-full border border-line-accent bg-panel text-accent">
                <LockKeyhole className="size-4" aria-hidden="true" />
              </span>
              <p className="mt-3 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.07em] text-accent">
                Human approval gate
              </p>
              <p className="mt-1.5 text-[0.8125rem] leading-[1.5] text-ink-2">
                Policy validation, separate approver role, and signed 5m
                authorization.
              </p>
            </div>

            {/* Connector 2 */}
            <div
              aria-hidden="true"
              className="hidden items-center px-2 text-accent lg:flex"
            >
              <span className="h-px w-4 bg-line-accent" />
              <ArrowRight className="size-4 -ml-1" />
            </div>

            {/* Restricted Execution & Verification Zone */}
            <div className="rounded-[var(--radius-md)] border border-line bg-base-raised/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-ok">
                  Governed · Verified
                </span>
                <span className="font-mono text-[0.75rem] text-ink-3">
                  Scoped runner
                </span>
              </div>

              <ol className="mt-3.5 space-y-2.5">
                {governedSteps.map((step) => (
                  <li
                    key={step.index}
                    className="rounded-[var(--radius-sm)] border border-line bg-panel p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.9375rem] font-semibold text-ink">
                        {step.name}
                      </span>
                      <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                        {step.index}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.8125rem] leading-[1.45] text-ink-2">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Lower detail split: Boundary guarantees + Signed Authorization Envelope */}
        <div className="mt-9 grid gap-9 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start lg:gap-12">
          <div>
            <h3 className="type-subsection">
              Clear operational boundaries at every handoff
            </h3>
            <p className="copy mt-2.5 max-w-xl">
              Investigation and remediation have been exercised in a private
              environment with guided pilot onboarding. Sentrune enforces strict
              execution boundaries by architecture rather than prompt instruction.
            </p>

            <ul className="mt-5 space-y-3">
              {boundaries.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 text-[0.9375rem] leading-[1.55] text-ink-2"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-line-accent bg-accent-soft text-accent">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-start gap-3 rounded-[var(--radius-sm)] border border-line bg-panel p-3.5">
              <ShieldAlert
                className="mt-0.5 size-4 shrink-0 text-warn"
                aria-hidden="true"
              />
              <p className="text-[0.875rem] leading-[1.55] text-ink-2">
                <strong className="font-medium text-ink">
                  Explicit operational scope:
                </strong>{" "}
                Pilot investigations are team-managed and focused on bounded Linux
                diagnostics. Sentrune does not claim general availability for
                unsupervised remediation or broad APM tracing.
              </p>
            </div>
          </div>

          <AuthorizationEnvelope compact />
        </div>
      </Container>
    </Section>
  );
}
