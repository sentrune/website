import type { Metadata } from "next";
import { ArrowRight, Lock, ScanSearch, ShieldCheck } from "lucide-react";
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
  title: "How It Works",
  description:
    "A detailed walkthrough of the Sentrune loop: deterministic detection, bounded evidence, evidence-grounded AI investigation, typed proposals, signed human approval, restricted execution and independent recovery verification.",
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
];

const probes = [
  {
    name: "systemd_status",
    description: "Unit state, restart count and the last reload or exit.",
  },
  {
    name: "journald_logs",
    description: "A bounded journal excerpt around the failure window.",
  },
  {
    name: "port_status",
    description: "Listen state and connection result for a service port.",
  },
  {
    name: "process_health",
    description: "Expected process presence and its relationship to the listener.",
  },
  {
    name: "http_health",
    description: "Status, latency and response shape for an exposed endpoint.",
  },
  {
    name: "app_log",
    description: "A size-capped application log snippet, redacted where configured.",
  },
];

const verification = [
  { label: "Service state", value: "systemctl is-active → active" },
  { label: "Port binding", value: "port 8443 → listening" },
  { label: "Error rate", value: "5xx → 0.3% across 5 min" },
];

const recordRows = [
  ["Risk", "low · reversible"],
  ["Evidence", "systemd · port · journald"],
  ["Required verification", "port 8443 · HTTP 5xx < 1%"],
  ["Authorization", "signed · expiring"],
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Detection is the beginning. Verification closes the loop."
        description="This is the full incident record: what the Edge observed, what the investigation inferred, what a human authorized, what executed, and what fresh evidence proved afterward."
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
            <p className="mono-label text-[0.5625rem]">Reading the record</p>
            <ul className="mt-4 space-y-3">
              {legend.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <Badge tone={item.tone} className="mt-0.5 shrink-0">
                    {item.label}
                  </Badge>
                  <p className="text-[0.6875rem] leading-[1.5] text-ink-3">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        }
        meta={
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">
              {[
                ["#stages", "Incident stages"],
                ["#evidence", "Evidence probes"],
                ["#approval", "Authorization"],
                ["#verification", "Verification"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-6 items-center transition-colors hover:text-ink-2"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <Section id="stages" className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="The incident record"
            title="Seven stages. One accountable thread."
            description="Each stage adds a different kind of evidence. The boundary between them is the point: an observation is not a hypothesis, and a proposal is not an authorization."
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
                    <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                      {step.index}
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
                        <div key={record.label} className="bg-base p-3">
                          <dt className="mono-label text-[0.5625rem]">
                            {record.label}
                          </dt>
                          <dd
                            className={cn(
                              "mt-1.5 font-mono text-[0.6875rem]",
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

                    <p className="mt-4 max-w-2xl border-l border-line-accent pl-3.5 text-[0.75rem] leading-[1.6] text-ink-3">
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
            <div>
              <SectionHeading
                eyebrow="Evidence collection"
                title="The investigation only knows what the Edge observed."
                description="Probes are fixed and read-only. The agent returns bounded output with timestamps, and every claim in the investigation points back to one of these records."
              />
              <p className="mt-6 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
                Evidence is size-capped and redacted where configured. Tool output is
                treated as untrusted data rather than instructions.
              </p>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
              {probes.map((probe) => (
                <li key={probe.name} className="bg-base p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.6875rem] text-accent">
                      {probe.name}
                    </span>
                    <Badge tone="outline">Read-only</Badge>
                  </div>
                  <p className="mt-2 text-[0.75rem] leading-[1.55] text-ink-3">
                    {probe.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section id="approval" className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Authorization"
                title="The model can propose. Only a human can authorize."
                description="A proposal is a typed record, not a shell command. Approval binds that record to a target and a time window, and the person who proposed it cannot sign it."
              />

              <dl className="mt-8 divide-line">
                {recordRows.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)]"
                  >
                    <dt className="mono-label text-[0.5625rem]">{label}</dt>
                    <dd className="font-mono text-[0.6875rem] text-ink-2">{value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 space-y-2.5">
                {[
                  "Authorization is revalidated immediately before execution.",
                  "Expired approvals are refused, not refreshed silently.",
                  "Destructive actions can require a second signature.",
                  "The console never runs a host command directly.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[0.8125rem] leading-[1.55] text-ink-2"
                  >
                    <ShieldCheck
                      className="mt-0.5 size-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <AuthorizationEnvelope />
              <div className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-line bg-panel/60 p-4 text-[0.75rem] leading-[1.6] text-ink-3">
                <Lock className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p>
                  Execution happens on the Edge, inside a restricted runner. The
                  authorization envelope is illustrative; field names are simplified
                  for this page.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="verification" className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Verification"
            title="A successful command is not a recovery."
            description="Verification runs separately from execution and uses fresh probes. The incident only closes when the service state, port binding and error rate are all back inside the expected window."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
            {verification.map((check) => (
              <div key={check.label} className="flex items-start gap-3 bg-base p-5">
                <ScanSearch className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                <div>
                  <h3 className="text-[0.8125rem] font-semibold tracking-[-0.01em]">
                    {check.label}
                  </h3>
                  <p className="mt-1 font-mono text-[0.6875rem] text-ink-2">
                    {check.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 max-w-3xl border-l border-warn/50 pl-4">
            <p className="text-[0.8125rem] leading-[1.65] text-ink-2">
              If verification fails, the incident stays open for human review.
              Sentrune does not claim automatic rollback. Independent verification is
              a P14 capability validated on staging, not a production guarantee.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="See it end to end"
        title="Walk the loop yourself on a synthetic incident."
        description="The homepage walkthrough steps through the same seven records with a synthetic checkout-api failure. No live customer data is used anywhere on this site."
        secondaryHref="/features/"
        secondaryLabel="Explore capabilities"
      />
    </>
  );
}
