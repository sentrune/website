import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InfrastructureTopology } from "@/components/product/InfrastructureTopology";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { platformComponents } from "@/content/home";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Product architecture",
  description:
    "Manager, Frontier and Edge run one governed incident loop across Linux applications, services and infrastructure, from AI incident investigation to human-approved remediation.",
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

const snapshot = [
  "Customer-owned Linux hosts",
  "Outbound-only connectivity",
  "Human-approved remediation",
  "Evidence-based verification",
] as const;

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title="From a failed check to a verified fix, in one governed loop."
        description="Sentrune runs as three components — Manager, Frontier and Edge — but you work with one connected incident: evidence, investigation, approval, execution and verification."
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
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <p className="mono-label">At a glance</p>
            <ul className="mt-4 space-y-3">
              {snapshot.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.8125rem] leading-[1.5] text-ink-2"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-[0.75rem] leading-[1.55] text-ink-3">
              The control plane decides. The Edge observes and enforces.
            </p>
          </div>
        }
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
                  <span className="font-mono text-[0.625rem] tabular-nums text-ink-3">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-5 text-[1.0625rem] font-[580] tracking-[-0.02em]">
                  {component.name}
                </h2>
                <p className="mono-label mt-1">{component.role}</p>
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
                    <h2 className="type-card">{outcome.title}</h2>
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
          <div className="grid gap-10 rounded-[var(--radius-md)] border border-line bg-panel/50 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8">
            <div>
              <p className="eyebrow">How it fits</p>
              <h2 className="type-subsection mt-3">
                Your servers stay yours. Sentrune keeps the thread.
              </h2>
              <p className="copy mt-2 max-w-2xl">
                The Edge runs on your Linux hosts and needs no inbound port. The
                Manager holds identity, policy, approvals and audit. You keep
                ownership of the estate; the product keeps one accountable record of
                what happened.
              </p>
            </div>
            <Button href="/security/" variant="secondary">
              Read the security model
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Start small"
        title="Bring one host. Validate one full loop."
        description="A pilot starts with a synthetic failure in a non-production environment: evidence, investigation, proposal, approval, execution and verification. Production access comes after the loop is understood."
        secondaryHref="/features/"
        secondaryLabel="Explore capabilities"
      />
    </>
  );
}
