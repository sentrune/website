import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { MaturityPanel } from "@/components/sections/MaturityPanel";
import { InfrastructureTopology } from "@/components/product/InfrastructureTopology";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { platformComponents } from "@/content/home";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Product",
  description:
    "Sentrune combines a Go control plane, an authenticated tunnel broker and a Linux Edge agent into one governed incident loop — detect, investigate, propose, approve, execute and verify.",
  path: "/product/",
  ogTitle: "Manager, Frontier and Edge — the Sentrune product architecture",
});

const outcomes = [
  {
    index: "01",
    title: "Your estate becomes legible",
    body: "Services, hosts, monitors and incidents share one workspace-scoped model instead of living across a dashboard, a runbook and someone's terminal history.",
  },
  {
    index: "02",
    title: "Incidents arrive with evidence",
    body: "The Edge collects bounded diagnostics at detection time. The investigation starts from probe output, not from a blank prompt and a hunch.",
  },
  {
    index: "03",
    title: "Actions become proposals",
    body: "Remediation is a typed, allowlisted action with scope and risk — reviewed by a human and signed before the Edge can execute it.",
  },
  {
    index: "04",
    title: "Recovery is demonstrated",
    body: "Fresh probes confirm service state, port binding and error rate after execution. The loop closes on evidence, not on an exit code.",
  },
] as const;

const executionModels = [
  {
    name: "Shared workers",
    status: "Pilot",
    tone: "accent" as const,
    description:
      "Investigation runs on shared Sentrune workers. AI usage is metered per workspace and capped during the pilot.",
  },
  {
    name: "Bring your own AI",
    status: "Planned",
    tone: "outline" as const,
    description:
      "Connect a preferred provider key or worker while keeping the same evidence, proposal and approval model.",
  },
  {
    name: "Customer-owned execution",
    status: "Planned",
    tone: "outline" as const,
    description:
      "Run execution capacity inside infrastructure you control for stricter network and data boundaries.",
  },
] as const;

const rollout = [
  { label: "P13 AI investigation", status: "Validated on staging", tone: "ok" as const },
  {
    label: "P14 governed remediation",
    status: "Validated on staging",
    tone: "ok" as const,
  },
  {
    label: "P15 onboarding & autonomous monitoring",
    status: "In development",
    tone: "warn" as const,
  },
  {
    label: "Public registration & customer-admin flows",
    status: "Not yet launched",
    tone: "outline" as const,
  },
  {
    label: "Commercial subscriptions & billing",
    status: "Not yet launched",
    tone: "outline" as const,
  },
  {
    label: "BYO AI workers & customer-owned execution",
    status: "Planned",
    tone: "outline" as const,
  },
] as const;

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title="One governed loop, split across three components."
        description="Sentrune keeps identity, policy and approval in a central control plane; evidence collection and execution next to the host. Manager, Frontier and Edge are the seams that make that possible."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Request early access
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/how-it-works/" variant="secondary">
              See the workflow
            </Button>
          </>
        }
        aside={<MaturityPanel />}
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Architecture"
            title="A control plane that decides. An agent that observes and enforces."
            description="The split is deliberate. The Manager holds the authority, Frontier holds the connection, and the Edge holds the evidence. None of them is asked to do another component's job."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
            {platformComponents.map((component, index) => (
              <div key={component.name} className="bg-base p-6">
                <div className="flex items-center justify-between gap-3">
                  <component.icon className="size-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-[0.5625rem] tabular-nums text-ink-3">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.0625rem] font-[580] tracking-[-0.02em]">
                  {component.name}
                </h3>
                <p className="mono-label mt-1 text-[0.5625rem]">{component.role}</p>
                <p className="copy mt-3">{component.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <InfrastructureTopology />
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <SectionHeading
                eyebrow="Outcomes"
                title="Less archaeology. More recovery."
                description="Sentrune is judged by whether an incident becomes easier to resolve — not by how much telemetry it can accumulate."
              />
              <p className="mt-6 max-w-md border-l border-line-accent pl-4 text-[0.8125rem] leading-[1.65] text-ink-2">
                Sentrune is not a replacement for metrics, logs or paging. It is the
                layer that turns a signal into evidence, a decision and a verified
                outcome.
              </p>
            </div>

            <ol className="divide-line">
              {outcomes.map((outcome) => (
                <li
                  key={outcome.index}
                  className="grid gap-3 py-6 first:pt-0 sm:grid-cols-[3rem_minmax(0,1fr)]"
                >
                  <span className="font-mono text-[0.625rem] text-accent">
                    {outcome.index}
                  </span>
                  <div>
                    <h3 className="type-card">{outcome.title}</h3>
                    <p className="copy mt-2 max-w-xl">{outcome.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Commercial architecture"
            title="Shared today. Portable when it is ready."
            description="The pilot uses shared investigation capacity. The architecture is designed to move AI and execution closer to the customer without changing the evidence or approval model."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
            {executionModels.map((model) => (
              <div key={model.name} className="bg-base p-6">
                <Badge tone={model.tone}>{model.status}</Badge>
                <h3 className="type-card mt-4">{model.name}</h3>
                <p className="copy mt-2">{model.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-[0.75rem] leading-[1.6] text-ink-3">
            Planned capabilities are not available today and are not included in any
            current pilot entitlement. This site does not publish unreleased
            commitments.
          </p>
        </Container>
      </Section>

      <Section id="status" className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Rollout status"
                title="What is real, what is in progress."
                description="Sentrune is being built in the open against a staging environment. The status below is the honest boundary of what has been validated and what has not."
              />
              <p className="mt-6 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
                Staging validation is not a production guarantee. No certifications,
                customer deployments or uptime commitments are claimed. See the{" "}
                <Link
                  href="/security/"
                  className="text-accent underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-strong"
                >
                  security model
                </Link>
                .
              </p>
            </div>

            <ul className="overflow-hidden rounded-[var(--radius-md)] border border-line">
              {rollout.map((row) => (
                <li
                  key={row.label}
                  className="flex flex-col gap-2 border-b border-line p-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-[0.8125rem] text-ink-2">{row.label}</span>
                  <Badge tone={row.tone}>{row.status}</Badge>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/early-access/"
            className="mt-8 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-accent transition-colors hover:text-accent-strong"
          >
            How pilot access works
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Start small"
        title="Bring one host. Validate one full loop."
        description="A pilot starts on staging with a synthetic failure: evidence, investigation, proposal, approval, execution and verification. Production access comes after the loop is understood."
        secondaryHref="/features/"
        secondaryLabel="Explore capabilities"
      />
    </>
  );
}
