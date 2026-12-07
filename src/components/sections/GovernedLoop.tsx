import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { AuthorizationEnvelope } from "@/components/product/AuthorizationEnvelope";

function ReadOnlyGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-info"
    >
      <path
        d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6.5 12h3l1.75-3.25 2.25 6.5L15.25 12h2.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ApprovalGateGlyph() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="size-7 shrink-0 text-accent"
    >
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="6"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      <path
        d="M9.5 13V10.5a4.5 4.5 0 0 1 9 0V13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="7.5"
        y="13"
        width="13"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M14 16v2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VerifiedExecutionGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-ok"
    >
      <path
        d="M12 3.25 19 6.2v5.4c0 4.4-2.95 8.15-7 9.4-4.05-1.25-7-5-7-9.4V6.2l7-2.95Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m9.25 12.15 2 2 3.75-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const readOnlySteps = [
  {
    index: "1",
    name: "Detect",
    detail: "Edge detects a supported service failure.",
  },
  {
    index: "2",
    name: "Evidence",
    detail: "Collects relevant service state, logs and health checks.",
  },
  {
    index: "3",
    name: "Investigate",
    detail: "AI explains the likely cause using collected evidence.",
  },
  {
    index: "4",
    name: "Propose",
    detail: "Prepares a policy-checked action and recovery plan.",
  },
] as const;

const governedSteps = [
  {
    index: "5",
    name: "Execute",
    detail: "Runs only after Edge validates the approval.",
  },
  {
    index: "6",
    name: "Verify",
    detail: "Checks service health after execution.",
  },
  {
    index: "7",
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
              Nothing changes on a host without human approval.
            </h2>
          </div>
          <div className="min-w-0 border-t border-line pt-4 lg:pb-1">
            <p className="text-[0.8125rem] font-medium tracking-[0.01em] text-ink-3">
              Governed AI remediation
            </p>
            <p className="lead mt-2 max-w-2xl">
              Sentrune investigates incidents without changing your servers.
              When it recommends a supported fix, the platform checks its scope
              and policy before asking an authorized team member to approve it.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2.5">
              <ReadOnlyGlyph />
              <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-info">
                Read-only phase
              </span>
            </div>
            <span className="font-mono text-[0.75rem] text-ink-3">
              Zero host mutation
            </span>
          </div>

          <ol className="grid gap-5 border-t-2 border-info pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:pt-0">
            {readOnlySteps.map((step, idx) => (
              <li
                key={step.index}
                className={[
                  "relative min-w-0 lg:pt-5",
                  "lg:px-5",
                  idx === 0 ? "lg:pl-0" : "",
                  idx === readOnlySteps.length - 1 ? "lg:pr-0" : "",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={[
                    "hidden size-2 rounded-full border border-info bg-base lg:absolute lg:-top-[5px] lg:block",
                    idx === 0 ? "lg:left-0" : "lg:left-5",
                  ].join(" ")}
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                    {step.index}
                  </span>
                  <span className="text-[1rem] font-semibold text-ink">
                    {step.name}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-ink-2">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-y border-line-accent bg-panel/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex min-w-0 items-center gap-3.5">
            <ApprovalGateGlyph />
            <div className="min-w-0">
              <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent">
                Human approval gate
              </p>
              <p className="mt-0.5 text-[0.9375rem] font-medium text-ink">
                Execution blocks until an authorized teammate signs the proposal.
              </p>
            </div>
          </div>
          <p className="shrink-0 font-mono text-[0.75rem] text-ink-2">
            proposer ≠ approver · 5m HMAC grant
          </p>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2.5">
              <VerifiedExecutionGlyph />
              <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ok">
                Governed execution phase
              </span>
            </div>
            <span className="font-mono text-[0.75rem] text-ink-3">
              Edge-verified authorization
            </span>
          </div>

          <ol className="grid gap-5 border-t-2 border-ok pt-5 sm:grid-cols-3 sm:gap-0 sm:pt-0">
            {governedSteps.map((step, idx) => (
              <li
                key={step.index}
                className={[
                  "relative min-w-0 sm:pt-5",
                  "sm:px-6",
                  idx === 0 ? "sm:pl-0" : "",
                  idx === governedSteps.length - 1 ? "sm:pr-0" : "",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={[
                    "hidden size-2 rounded-full border border-ok bg-base sm:absolute sm:-top-[5px] sm:block",
                    idx === 0 ? "sm:left-0" : "sm:left-6",
                  ].join(" ")}
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[0.75rem] text-ink-3 numeric">
                    {step.index}
                  </span>
                  <span className="text-[1rem] font-semibold text-ink">
                    {step.name}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-ink-2">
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

            <ul className="mt-5 divide-y divide-line border-y border-line">
              {boundaries.map((rule) => (
                <li
                  key={rule}
                  className="flex items-baseline gap-3 py-3 text-[0.9375rem] leading-[1.55] text-ink-2"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 translate-y-[-1px] bg-accent"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[0.875rem] leading-[1.55] text-ink-3">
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
