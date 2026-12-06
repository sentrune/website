import { LockKeyhole } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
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
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <h2 className="type-section max-w-[20ch]">
              Your team decides what runs in production.
            </h2>
          </div>
          <div className="min-w-0 border-t border-line pt-4 lg:pb-1">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-ink-3">
              Governed AI remediation
            </p>
            <p className="lead mt-2 max-w-2xl">
              Sentrune investigates incidents without changing your servers.
              When it recommends a supported fix, the platform checks its scope
              and policy before asking an authorized team member to approve it.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t-2 border-info pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-2">
              Automated · Read-only
            </span>
            <span className="font-mono text-[0.75rem] text-ink-3">
              Zero host mutation
            </span>
          </div>

          <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {readOnlySteps.map((step, idx) => (
              <li
                key={step.index}
                className={[
                  "min-w-0",
                  "lg:px-5",
                  idx === 0 ? "lg:pl-0" : "",
                  idx === readOnlySteps.length - 1 ? "lg:pr-0" : "",
                ].join(" ")}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                    {step.index}
                  </span>
                  <span className="text-[1rem] font-semibold text-ink">
                    {step.name}
                  </span>
                </div>
                <p className="mt-1 text-[0.9375rem] leading-[1.5] text-ink-2">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 border-y border-line-accent bg-accent-soft/40 px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-accent bg-panel text-accent">
              <LockKeyhole className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent">
                Human approval gate
              </p>
              <p className="type-subsection mt-1.5 max-w-[42rem] text-ink">
                Separate approver role, workspace policy check, and signed 5m
                grant.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t-2 border-ok pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-2">
              Governed · Verified
            </span>
            <span className="font-mono text-[0.75rem] text-ink-3">
              Scoped runner
            </span>
          </div>

          <ol className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
            {governedSteps.map((step, idx) => (
              <li
                key={step.index}
                className={[
                  "min-w-0",
                  "sm:px-6",
                  idx === 0 ? "sm:pl-0" : "",
                  idx === governedSteps.length - 1 ? "sm:pr-0" : "",
                ].join(" ")}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                    {step.index}
                  </span>
                  <span className="text-[1rem] font-semibold text-ink">
                    {step.name}
                  </span>
                </div>
                <p className="mt-1 text-[0.9375rem] leading-[1.5] text-ink-2">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:gap-10 sm:pt-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-14">
          <div className="min-w-0">
            <h3 className="type-subsection">
              Safety rules enforced by the platform
            </h3>
            <p className="copy mt-2.5 max-w-xl">
              Sentrune checks the action type, target and approval before a
              change runs on your Linux server. These restrictions are enforced
              by the platform and Edge agent—not left to the AI model to decide.
            </p>

            <ul className="mt-5 space-y-3 border-l-2 border-line-strong pl-4">
              {boundaries.map((rule) => (
                <li
                  key={rule}
                  className="text-[0.9375rem] leading-[1.55] text-ink-2"
                >
                  {rule}
                </li>
              ))}
            </ul>

            <p className="mt-5 border-l-2 border-line-strong pl-3.5 text-[0.875rem] leading-[1.55] text-ink-3">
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
