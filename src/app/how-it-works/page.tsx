import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { AuthorizationEnvelope } from "@/components/product/AuthorizationEnvelope";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { workflowKindTone, workflowSteps } from "@/content/workflow";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "How an incident investigation works",
  description:
    "Follow a sample Linux service failure from detection to recovery: bounded probes, coordinator-led specialist investigation, critic and reviewer checks, human approval and independent verification.",
  path: "/how-it-works/",
  ogTitle: "How Sentrune works — from failing check to verified recovery",
});

const legend = [
  {
    tone: "info" as const,
    label: "Observed",
    description: "Probe output with a command and a timestamp.",
  },
  {
    tone: "warn" as const,
    label: "Inferred",
    description: "A model hypothesis with confidence and rejected alternatives.",
  },
  {
    tone: "accent" as const,
    label: "Authorized",
    description: "A signed human decision for one action and one window.",
  },
  {
    tone: "ok" as const,
    label: "Verified",
    description: "Fresh evidence that the service recovered.",
  },
] as const;

const probeSpecs = [
  {
    name: "systemd_status",
    collects: "Unit active state, sub-state, restart count and recent reload/exit status.",
    guardrail: "Single unit query · read-only",
  },
  {
    name: "journald_logs",
    collects: "Time-bounded journald excerpt around the detected failure window.",
    guardrail: "Line & byte capped · redacted",
  },
  {
    name: "port_status",
    collects: "Socket listen state and local TCP connect check for the configured port.",
    guardrail: "Configured target port only",
  },
  {
    name: "process_health",
    collects: "Expected process presence and its mapping to the listening socket.",
    guardrail: "Metadata only · no memory dump",
  },
  {
    name: "http_health",
    collects: "HTTP status code, response latency and shape for a declared health endpoint.",
    guardrail: "Local/configured endpoint · capped body",
  },
  {
    name: "app_log",
    collects: "Trailing lines from a declared application log file around the failure time.",
    guardrail: "Allowlisted path · redacted · untrusted data",
  },
] as const;

const verificationCriteria = [
  {
    check: "Service state",
    criterion: "systemctl is-active → active",
    failureBehavior: "If inactive or flapping, incident stays open.",
  },
  {
    check: "Port binding",
    criterion: "port 443 → LISTEN (expected PID)",
    failureBehavior: "If unbound or refused, verification fails.",
  },
  {
    check: "HTTP error rate",
    criterion: "5xx < 1% across 5-minute window",
    failureBehavior: "Single 200 response never closes the incident.",
  },
] as const;

const operationalRoles = [
  {
    role: "Coordinator",
    scope: "Orchestration",
    detail: "Classifies the incident and dispatches the specialists it needs.",
  },
  {
    role: "Specialists",
    scope: "Read-only evidence",
    detail: "Six domain agents investigate and return cited findings.",
  },
  {
    role: "Critic",
    scope: "Diagnosis audit",
    detail: "Challenges critical-severity conclusions and evidence gaps.",
  },
  {
    role: "Reviewer",
    scope: "Change safety",
    detail: "Checks a proposed action before it reaches human approval.",
  },
  {
    role: "Verifier",
    scope: "Recovery",
    detail: "Confirms recovery from fresh checks; it cannot mutate.",
  },
] as const;

const validationMechanics = [
  {
    label: "Action allowlist",
    value: "Typed actions only; free-form shell is disabled",
  },
  {
    label: "Separation of duties",
    value: "proposer ≠ approver; self-approval is rejected",
  },
  {
    label: "Grant lifetime",
    value: "Short-lived expiry; expired grants are refused, not refreshed",
  },
  {
    label: "Execution validation",
    value: "Edge revalidates signature, target unit, nonce and expiry locally",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="What happens when a monitored service fails?"
        description="Follow a sample application incident from detection to recovery. See which specialist agents investigate, how a critic and reviewer check the work, when a human must approve an action and how a separate verifier confirms recovery."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Request early access
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/security/" variant="secondary">
              Read the security model
            </Button>
          </>
        }
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <p className="mono-label">Reading the record</p>
            <ul className="mt-4 space-y-3">
              {legend.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <Badge tone={item.tone} className="mt-0.5 shrink-0">
                    {item.label}
                  </Badge>
                  <p className="text-[0.75rem] leading-[1.5] text-ink-3">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        }
        meta={
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-3">
              {[
                ["#stages", "Incident walkthrough"],
                ["#evidence", "Probe mechanics"],
                ["#approval", "Approval validation"],
                ["#verification", "Pass/fail criteria"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-6 items-center transition-colors hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div id="workflow-roles" className="border-b border-line bg-base-raised/50">
        <Container>
          <div className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
              Operational chain
            </p>
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink">
              {["Monitor", "Investigate", "Remediate", "Govern", "Verify", "Operate"].map(
                (step, index, chain) => (
                  <span key={step} className="inline-flex items-center gap-1.5">
                    {step}
                    {index < chain.length - 1 ? (
                      <span aria-hidden="true" className="text-accent">
                        →
                      </span>
                    ) : null}
                  </span>
                ),
              )}
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-5 py-6 sm:grid-cols-2 lg:grid-cols-5">
            {operationalRoles.map((role) => (
              <div key={role.role} className="min-w-0">
                <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
                    {role.role}
                  </span>
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.08em] text-accent">
                    {role.scope}
                  </span>
                </dt>
                <dd className="mt-1 text-[0.8125rem] leading-[1.5] text-ink-3">
                  {role.detail}
                </dd>
              </div>
            ))}
          </dl>
          <p className="sr-only">
            The coordinator, specialist agents, critic, reviewer and verifier
            are separate responsibilities. Only an authorized human can approve
            a production change.
          </p>
        </Container>
      </div>

      <Section id="stages" className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Incident walkthrough · synthetic nginx failure on web-edge-03"
            title="Ten stages. One accountable thread."
            description="Each stage appends a distinct class of record. The coordinator, specialists, critic, reviewer and verifier have separate jobs, and a proposal never substitutes for human authorization."
          />

          <div className="mt-10 border-t border-line">
            {workflowSteps.map((step) => {
              const kind = workflowKindTone[step.tone];
              return (
                <article
                  key={step.id}
                  id={step.id}
                  className="grid gap-6 border-b border-line py-9 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12"
                >
                  <div>
                    <span className="font-mono text-[0.75rem] tabular-nums text-accent">
                      Stage {step.index}
                    </span>
                    <h2 className="type-subsection mt-1.5">{step.label}</h2>
                    <Badge tone={kind.badge} className="mt-3">
                      {kind.text}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-[1.125rem] font-[560] leading-[1.35] tracking-[-0.02em] sm:text-[1.25rem]">
                      {step.title}
                    </h3>
                    <p className="copy mt-2 max-w-2xl">{step.summary}</p>

                    <dl className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line sm:grid-cols-2">
                      {step.records.map((record) => (
                        <div key={record.label} className="bg-base p-3.5">
                          <dt className="mono-label">{record.label}</dt>
                          <dd
                            className={cn(
                              "mt-1.5 font-mono text-[0.75rem]",
                              record.tone === "ok"
                                ? "text-ok"
                                : record.tone === "warn"
                                  ? "text-warn"
                                  : record.tone === "crit"
                                    ? "text-crit"
                                    : record.tone === "accent"
                                      ? "text-accent"
                                      : "text-ink-2",
                            )}
                          >
                            {record.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-4 max-w-2xl border-l-2 border-line-accent pl-3.5 text-[0.8125rem] leading-[1.6] text-ink-3">
                      {step.note}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section id="evidence" className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
              <SectionHeading
                eyebrow="Probe mechanics"
                title="Fixed probes with explicit caps."
                description="Edge does not run arbitrary shell commands during investigation. It executes a fixed set of read-only probes, tags every output with a timestamp, and redacts configured patterns before AI analysis."
              />
              <p className="mt-6 max-w-md border-l-2 border-line pl-4 text-[0.8125rem] leading-[1.6] text-ink-3">
                Probe output is fenced as untrusted host data so log contents
                cannot alter agent instructions or grant permissions.
              </p>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
              {probeSpecs.map((probe) => (
                <li key={probe.name} className="flex flex-col justify-between bg-base p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.75rem] font-medium text-accent">
                        {probe.name}
                      </span>
                      <Badge tone="outline">Read-only</Badge>
                    </div>
                    <p className="mt-2.5 text-[0.875rem] leading-[1.55] text-ink-2">
                      {probe.collects}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-line pt-2.5 font-mono text-[0.75rem] text-ink-3">
                    {probe.guardrail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section id="approval" className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Decision mechanics"
                title="How proposals are scoped, signed and revalidated."
                description="Approval binds a specific typed action to one host, one unit and a short execution window. Higher-risk actions can require a second reviewer."
              />

              <dl className="mt-8 divide-y divide-line border-y border-line">
                {validationMechanics.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3">
                      {row.label}
                    </dt>
                    <dd className="text-[0.875rem] leading-[1.55] text-ink-2">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-3">
              <AuthorizationEnvelope />
              <p className="rounded-[var(--radius-sm)] border border-line bg-panel/60 p-4 text-[0.75rem] leading-[1.6] text-ink-3">
                Execution happens on the Edge inside a restricted runner; the
                web console never executes host commands directly. The envelope
                above is illustrative with simplified field names.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="verification" className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Pass / fail criteria"
            title="Exit code 0 does not close an incident."
            description="Verification runs as an independent phase after execution using fresh probes across an observation window. A separate verifier worker performs the checks and cannot mutate the host. Every declared check must pass before the incident can close."
          />

          <div className="mt-10 grid divide-y divide-line overflow-hidden rounded-[var(--radius-md)] border border-line bg-base md:grid-cols-3 md:divide-x md:divide-y-0">
            {verificationCriteria.map((item) => (
              <div key={item.check} className="flex flex-col justify-between p-6">
                <div>
                  <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
                    {item.check}
                  </h3>
                  <p className="mt-2 font-mono text-[0.8125rem] text-ok">
                    {item.criterion}
                  </p>
                </div>
                <p className="mt-4 border-t border-line pt-3 text-[0.8125rem] leading-[1.5] text-ink-3">
                  {item.failureBehavior}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 max-w-3xl border-l-2 border-warn/60 pl-4">
            <p className="text-[0.875rem] leading-[1.6] text-ink-2">
              If any verification pass fails, the incident remains open for
              human review. Sentrune does not claim automatic rollback.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Next"
        title="Compare with the interactive homepage demo."
        description="Explore the interactive nginx.service incident example on our homepage, or use this page to inspect each stage of Sentrune's investigation and approval process. All examples use synthetic data."
        secondaryHref="/features/"
        secondaryLabel="Evaluate capabilities"
      />
    </>
  );
}
