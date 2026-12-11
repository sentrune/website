import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ArchitectureDiagram } from "@/components/product/ArchitectureDiagram";
import { ArchitectureMobileSummary } from "@/components/product/ArchitectureMobileSummary";
import { OrchestrationConsole } from "@/components/product/OrchestrationConsole";
import { TrustBoundaryMark } from "@/components/product/TrustBoundaryMark";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { specialistRoster } from "@/content/ai-team";

export const metadata: Metadata = pageMetadata({
  title: "AI SRE platform and architecture",
  description:
    "How Sentrune coordinates specialist AI agents for Linux incident investigation, and how Manager, Frontier and Edge enforce bounded diagnostics, workspace isolation and human-approved execution.",
  path: "/product/",
  ogTitle: "Sentrune platform — coordinated AI investigation on customer-owned Linux",
});

const deploymentFacts = [
  ["Host ownership", "Customer-owned Linux"],
  ["Transport", "Outbound-only TLS"],
  ["Inbound ports", "None required"],
  ["Write execution", "Signed human approval"],
] as const;

const componentSpecs = [
  {
    name: "Manager",
    role: "Control plane",
    placement: "Sentrune cloud",
    owns: "Identity, workspace policy, incident state, approval grants and the hash-chained audit ledger.",
    boundary: "Never opens a shell on customer hosts.",
  },
  {
    name: "Frontier",
    role: "Tunnel broker",
    placement: "Sentrune cloud",
    owns: "Authenticated TLS session brokering between Manager and connected Edge agents.",
    boundary: "Never initiates inbound connections into customer networks.",
  },
  {
    name: "Edge",
    role: "Linux agent",
    placement: "Customer Linux host",
    owns: "Allowlisted read-only probes, local policy checks, grant revalidation and restricted execution.",
    boundary: "Never executes unapproved or free-form shell actions.",
  },
] as const;

const operationalBoundaries = [
  {
    title: "Bounded, redacted diagnostics",
    body: "Fixed read-only probes return size-capped host state, journal excerpts, socket status and HTTP health checks. Configured secrets are redacted before analysis, and Sentrune does not ingest continuous metrics, logs or traces.",
    spec: "Allowlisted probes · Capped payloads · Untrusted-output fencing",
  },
  {
    title: "Outbound-only tunnel initiation",
    body: "The Go-native Edge agent runs as a systemd service and dials outbound TLS to Frontier. Manager also connects out to Frontier, so customer firewalls never expose SSH or an inbound agent port.",
    spec: "Outbound TLS · No inbound port · Single-use hashed enrollment",
  },
  {
    title: "Workspace-isolated tenancy",
    body: "Tenant identity comes from authenticated claims rather than client-supplied IDs. Hosts, incidents, diagnostic bundles, proposals and audit trails remain strictly partitioned by workspace.",
    spec: "Authenticated claims · Workspace scope · Distinct operator roles",
  },
  {
    title: "Investigation separate from execution",
    body: "During the pilot, AI investigation runs in team-managed capacity over collected evidence. Any proposed host change requires a separate human approver and is revalidated by Edge immediately before execution.",
    spec: "Pilot-managed investigation · proposer ≠ approver · 5m HMAC grant",
  },
] as const;

const qualityGates = [
  {
    role: "Critic",
    scope: "Diagnosis",
    detail:
      "Audits root-cause conclusions against supplied evidence for critical-severity investigations.",
  },
  {
    role: "Reviewer",
    scope: "Proposed change",
    detail:
      "Checks action type, exact target, blast radius and rollback before human approval.",
  },
  {
    role: "Verifier",
    scope: "Recovery",
    detail:
      "Re-runs health checks after execution. It cannot mutate a host or roll back on its own.",
  },
] as const;

const ownershipSplit = [
  {
    side: "Customer Linux estate",
    subtitle: "Remains in your infrastructure",
    items: [
      "Application runtimes, systemd services, TLS keys and host filesystems",
      "Edge binary running locally under explicit systemd and node constraints",
      "Network perimeter with zero inbound ports opened for Sentrune",
      "Human approval authority over every proposed production change",
    ],
  },
  {
    side: "Sentrune control plane",
    subtitle: "Operates governance and coordination",
    items: [
      "Manager APIs, workspace RBAC, policy validation and approval workflows",
      "Frontier tunnel broker terminating authenticated outbound sessions",
      "Pilot-managed AI investigation and structured root-cause reporting",
      "Append-only, hash-chained audit record linking evidence to outcomes",
    ],
  },
] as const;

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product platform"
        title="An AI engineering team for your Linux estate."
        description="Sentrune pairs a coordinator with specialist AI agents to investigate application and service failures. Manager, Frontier and Edge keep the work evidence-bound, scoped per workspace and executed only on your own hosts."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Request early access
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/how-it-works/" variant="secondary">
              Walk through an incident
            </Button>
          </>
        }
        aside={
          <div className="mx-auto w-full max-w-md rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <TrustBoundaryMark />
            <p className="mono-label mt-5">Deployment profile</p>
            <dl className="mt-4 divide-y divide-line">
              {deploymentFacts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="text-[0.8125rem] text-ink-3">{label}</dt>
                  <dd className="font-mono text-[0.75rem] font-medium text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <Section id="ai-team" className="border-b border-line">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                eyebrow="Coordinated investigation"
                title="One coordinator. Only the specialists an incident needs."
                description="The coordinator receives the incident, classifies the operational domain and dispatches specialist agents when delegation is useful. It then reconciles their read-only findings into one evidence-backed investigation instead of a set of disconnected agent opinions."
              />
            </div>
            <div className="min-w-0 lg:col-span-5 lg:pb-1">
              <p className="copy max-w-md border-t border-line pt-4 lg:border-t-0 lg:pt-0">
                Not every incident wakes every specialist. An nginx failure may
                involve operations, network and causal investigation; it does not
                require the storage agent. All specialist tools are read-only.
              </p>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <OrchestrationConsole initialStage={1} />
          </div>

          <div className="mt-10 border-t border-line pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="mono-label">Specialist roster</p>
              <p className="font-mono text-[0.6875rem] text-ink-3">
                Selected by domain · read-only tools
              </p>
            </div>
            <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {specialistRoster.map((specialist, index) => (
                <div
                  key={specialist.id}
                  className="min-w-0 border-b border-line py-4"
                >
                  <dt className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-mono text-[0.6875rem] tabular-nums text-ink-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1rem] font-semibold tracking-[-0.012em] text-ink">
                      {specialist.name}
                    </span>
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-accent">
                      {specialist.domain}
                    </span>
                  </dt>
                  <dd className="mt-1.5 max-w-md text-[0.875rem] leading-[1.55] text-ink-2">
                    {specialist.focus}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            {qualityGates.map((gate) => (
              <div key={gate.role} className="min-w-0">
                <p className="mono-label">
                  {gate.role} · {gate.scope}
                </p>
                <p className="mt-1.5 max-w-sm text-[0.875rem] leading-[1.55] text-ink-2">
                  {gate.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[0.875rem] leading-[1.55] text-ink-3">
            Diagnosis, change review and recovery verification are separate
            responsibilities. None of them authorizes production execution.{" "}
            <Link
              href="/how-it-works/"
              className="font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
            >
              Follow an incident through every gate
            </Link>
            .
          </p>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Component split"
            title="Three components with strict boundaries."
            description="Authority, transport and host observation are intentionally separated. No component holds permissions outside its role."
          />

          <div className="mt-10 grid divide-y divide-line overflow-hidden rounded-[var(--radius-md)] border border-line bg-base md:grid-cols-3 md:divide-x md:divide-y-0">
            {componentSpecs.map((component) => (
              <article key={component.name} className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-[1.125rem] font-[580] tracking-[-0.02em] text-ink">
                      {component.name}
                    </h2>
                    <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-accent">
                      {component.role}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[0.75rem] text-ink-3">
                    Runs in: {component.placement}
                  </p>
                  <p className="copy mt-4">{component.owns}</p>
                </div>

                <p className="mt-5 border-t border-line pt-3 font-mono text-[0.75rem] leading-[1.5] text-ink-3">
                  {component.boundary}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <div className="lg:hidden">
              <ArchitectureMobileSummary />
            </div>
            <div className="hidden lg:block">
              <ArchitectureDiagram />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
              <SectionHeading
                eyebrow="Data and trust boundaries"
                title="What crosses the wire, and what stays on your host."
                description="Sentrune integrates without broad telemetry ingestion or inbound network access. Every boundary is enforced in code across Manager and Edge."
              />
              <p className="mt-6 max-w-md border-l-2 border-line-accent pl-4 text-[0.875rem] leading-[1.6] text-ink-2">
                Sentrune does not replace your metrics, logging or alerting
                tools. It connects to failing Linux services to collect bounded
                evidence, investigate cause and govern approved fixes.
              </p>
            </div>

            <div className="divide-y divide-line border-t border-line lg:border-t-0">
              {operationalBoundaries.map((item) => (
                <article
                  key={item.title}
                  className="min-w-0 py-7 first:pt-6 lg:py-8 lg:first:pt-0"
                >
                  <h3 className="type-subsection text-ink">{item.title}</h3>
                  <p className="copy mt-2.5 max-w-xl">{item.body}</p>
                  <p className="mt-3 font-mono text-[0.75rem] text-ink-3">
                    {item.spec}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface" className="border-b border-line">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12">
            <SectionHeading
              eyebrow="Ownership model"
              title="Clear separation between your estate and the control plane."
            />
            <div className="lg:justify-self-end lg:pb-1">
              <Link
                href="/security/"
                className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
              >
                Read the security model
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid divide-y divide-line overflow-hidden rounded-[var(--radius-md)] border border-line bg-base md:grid-cols-2 md:divide-x md:divide-y-0">
            {ownershipSplit.map((col) => (
              <div key={col.side} className="p-6 sm:p-8">
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-accent">
                  {col.subtitle}
                </p>
                <h3 className="type-subsection mt-2 text-ink">{col.side}</h3>
                <ul className="mt-5 divide-y divide-line border-t border-line">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="py-3 text-[0.9375rem] leading-[1.55] text-ink-2 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Pilot deployment"
        title="Connect one non-production Linux host."
        description="Start a guided pilot to test outbound Frontier connectivity, bounded Edge diagnostics and human-approved execution before onboarding production services."
        secondaryHref="/features/"
        secondaryLabel="Evaluate capabilities"
      />
    </>
  );
}
