import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { AuthorizationEnvelope } from "@/components/product/AuthorizationEnvelope";
import { ApprovalBoundary } from "@/components/product/ApprovalBoundary";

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
  {
    index: "01",
    title: "Typed actions only",
    detail:
      "Allowlisted typed actions only; no arbitrary shell is exposed to the model.",
  },
  {
    index: "02",
    title: "Separation of duties",
    detail:
      "Proposer and approver are distinct identities; self-approval is refused.",
  },
  {
    index: "03",
    title: "Short-lived grants",
    detail:
      "Nonce-bound, time-limited HMAC grants are revalidated by Edge before execution.",
  },
  {
    index: "04",
    title: "Failed checks stay open",
    detail:
      "No automatic rollback is claimed; failed verification leaves the incident open.",
  },
] as const;

export function GovernedLoop() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow">Governed AI remediation</p>
            <h2 className="type-section mt-5 max-w-[20ch]">
              Nothing changes on a host without human approval.
            </h2>
          </div>
          <p className="lead max-w-xl border-t border-line pt-4 lg:col-span-5 lg:border-t-0 lg:pb-1 lg:pt-0">
            Sentrune investigates incidents without changing your servers. When
            it recommends a supported fix, the platform checks its scope and
            policy before asking an authorized team member to approve it.
          </p>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div className="flex items-center gap-2.5">
              <ReadOnlyGlyph />
              <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-info">
                Read-only investigation
              </span>
            </div>
            <span className="font-mono text-[0.6875rem] text-ink-3">
              Zero host mutation
            </span>
          </div>

          <ol className="grid gap-5 border-t-2 border-info pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:pt-0">
            {readOnlySteps.map((step, idx) => (
              <li
                key={step.index}
                className={[
                  "relative min-w-0 lg:pt-5",
                  "lg:px-6",
                  idx === 0 ? "lg:pl-0" : "",
                  idx === readOnlySteps.length - 1 ? "lg:pr-0" : "",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={[
                    "hidden size-2 rounded-full border border-info bg-base lg:absolute lg:-top-[5px] lg:block",
                    idx === 0 ? "lg:left-0" : "lg:left-6",
                  ].join(" ")}
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[0.75rem] tabular-nums text-ink-3">
                    {step.index}
                  </span>
                  <span className="text-[1.0625rem] font-semibold text-ink">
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

        <div className="relative mt-10 overflow-hidden border-y border-line-accent bg-panel/70 px-5 py-6 sm:px-8 lg:mt-12">
          <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)_13rem] lg:items-center lg:gap-10">
            <ApprovalBoundary className="h-auto w-full max-w-[15rem] text-accent" />
            <div className="min-w-0">
              <p className="eyebrow">Human approval gate</p>
              <p className="type-subsection mt-2 max-w-[26ch] text-ink">
                The model proposes. A person authorizes. Edge executes.
              </p>
              <p className="copy mt-2 max-w-xl">
                Diagnostic investigation stays read-only. A separate reviewer
                checks the action, target, blast radius and rollback before a
                distinct, authorized teammate signs a short-lived grant.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 font-mono text-[0.75rem] lg:grid-cols-1 lg:border-t-0 lg:pt-0">
              <div>
                <dt className="text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
                  Proposer
                </dt>
                <dd className="mt-0.5 text-ink">Investigation worker</dd>
              </div>
              <div>
                <dt className="text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
                  Approver
                </dt>
                <dd className="mt-0.5 text-ink">Workspace Admin</dd>
              </div>
              <div>
                <dt className="text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
                  Independent review
                </dt>
                <dd className="mt-0.5 text-ink">Reviewer · scope + safety</dd>
              </div>
              <div>
                <dt className="text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
                  Grant
                </dt>
                <dd className="mt-0.5 text-accent">5m · nonce · HMAC</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div className="flex items-center gap-2.5">
              <VerifiedExecutionGlyph />
              <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ok">
                Governed execution
              </span>
            </div>
            <span className="font-mono text-[0.6875rem] text-ink-3">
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
                  <span className="font-mono text-[0.75rem] tabular-nums text-ink-3">
                    {step.index}
                  </span>
                  <span className="text-[1.0625rem] font-semibold text-ink">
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

        <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <h3 className="type-subsection">
              Safety rules enforced by the platform
            </h3>
            <p className="copy mt-2.5 max-w-xl">
              Sentrune checks the action type, target and approval before a
              change runs on your Linux server. These restrictions are enforced
              by the platform and Edge agent—not left to the AI model to decide.
            </p>

            <dl className="mt-6 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {boundaries.map((rule) => (
                <div
                  key={rule.index}
                  className="min-w-0 border-b border-line py-5"
                >
                  <dt className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[0.6875rem] tabular-nums text-ink-3">
                      {rule.index}
                    </span>
                    <span className="text-[1rem] font-semibold text-ink">
                      {rule.title}
                    </span>
                  </dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-[1.55] text-ink-2">
                    {rule.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 max-w-xl text-[0.875rem] leading-[1.55] text-ink-2">
              The critic audits a diagnosis, the reviewer checks a proposed
              action and a verifier confirms recovery. Each is a separate role,
              and none of them authorizes execution.
            </p>

            <p className="mt-3 text-[0.875rem] leading-[1.55] text-ink-3">
              Investigations use bounded Linux diagnostics. Unsupervised
              remediation and full-stack APM tracing are not claimed.
            </p>
          </div>

          <div className="lg:col-span-5">
            <AuthorizationEnvelope compact />
          </div>
        </div>
      </Container>
    </Section>
  );
}
