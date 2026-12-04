import type { Metadata } from "next";
import { ArrowRight, Check, ServerCog, ShieldAlert, Waypoints } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { securityControls, securityNonClaims } from "@/content/security";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description:
    "How Sentrune scopes tenancy, authorizes actions and enforces execution: authenticated claims, role-based access, signed approval envelopes, restricted Edge execution, replay prevention and hash-chained audit.",
  path: "/security/",
  ogTitle: "The Sentrune security model — scoped, signed and auditable",
});

const enforcement = [
  {
    name: "Manager",
    role: "Control plane",
    icon: ServerCog,
    points: [
      "Tenant context from authenticated claims",
      "Role-based access and approval rules",
      "Authorization hashes and HMAC signatures",
      "Append-only audit chain",
    ],
  },
  {
    name: "Frontier",
    role: "Tunnel broker",
    icon: Waypoints,
    points: [
      "Authenticated outbound tunnels",
      "No inbound customer host port",
      "Manager and Edge both dial out",
    ],
  },
  {
    name: "Edge",
    role: "Linux agent",
    icon: ShieldAlert,
    points: [
      "Single-use, time-limited enrollment",
      "Local node policy enforcement",
      "Allowlisted execution in a restricted runner",
      "Bounded, read-only evidence probes",
    ],
  },
] as const;

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Security is a property of the loop, not a page at the end."
        description="Tenant scope, roles, signed approvals, restricted execution and a hash-chained audit are part of the same incident record. This page describes the mechanisms, where they are enforced, and what remains unclaimed."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Request early access
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/how-it-works/#approval" variant="secondary">
              See approval controls
            </Button>
          </>
        }
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <p className="mono-label text-[0.5625rem]">Posture</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Badge tone="ok">Designed &amp; staging-validated</Badge>
              </li>
              <li>
                <Badge tone="outline">No certifications claimed</Badge>
              </li>
              <li>
                <Badge tone="accent">Outbound-only Edge</Badge>
              </li>
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-[1.55] text-ink-3">
              Mechanisms are described as designed and validated on staging. They are
              not independent certification or a production guarantee.
            </p>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Controls"
            title="Scoped by default. Signed at the boundary."
            description="Every control below exists to answer one of three questions: who is asking, what are they allowed to do, and can the action be reconstructed afterward?"
          />

          <div className="mt-10 border-t border-line">
            {securityControls.map((control) => (
              <article
                key={control.index}
                className="grid gap-5 border-b border-line py-7 lg:grid-cols-[4rem_minmax(0,1fr)] lg:gap-10"
              >
                <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <control.icon className="size-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-[0.625rem] tabular-nums text-ink-3">
                    {control.index}
                  </span>
                </div>
                <div>
                  <h2 className="type-subsection">{control.title}</h2>
                  <p className="copy mt-2 max-w-3xl">{control.summary}</p>
                  <p className="mt-3 font-mono text-[0.625rem] leading-[1.6] text-ink-3">
                    {control.mechanism}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Enforcement points"
            title="The control plane decides. The agent enforces."
            description="Authority and execution are deliberately separated. The Manager never needs to run a host command, and the Edge never decides policy on its own."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
            {enforcement.map((component) => (
              <div key={component.name} className="bg-base p-6">
                <div className="flex items-center justify-between gap-3">
                  <component.icon className="size-4 text-accent" aria-hidden="true" />
                  <span className="mono-label text-[0.5625rem]">{component.role}</span>
                </div>
                <h3 className="mt-4 text-[1.0625rem] font-[580] tracking-[-0.02em]">
                  {component.name}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {component.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[0.75rem] leading-[1.55] text-ink-3"
                    >
                      <Check className="mt-0.5 size-3 shrink-0 text-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Honest limits"
                title="What this page does not claim."
                description="Security marketing is easy to overstate. This is the boundary of what is true today."
              />
              <p className="mt-6 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
                If an assurance is not listed as validated here, do not assume it.
                Ask the team directly during a pilot conversation.
              </p>
            </div>

            <div className="rounded-[var(--radius-md)] border border-warn/30 bg-warn/[0.04] p-5">
              <div className="flex items-center gap-2">
                <ShieldAlert className="size-4 text-warn" aria-hidden="true" />
                <h3 className="text-[0.875rem] font-semibold tracking-[-0.01em]">
                  Current limits
                </h3>
              </div>
              <ul className="mt-4 divide-line">
                {securityNonClaims.map((claim) => (
                  <li
                    key={claim}
                    className="py-3 text-[0.8125rem] leading-[1.6] text-ink-2 first:pt-0 last:pb-0"
                  >
                    {claim}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/60 p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Vulnerability reporting</p>
                <h2 className="type-subsection mt-3">
                  Found something? A private reporting channel is being prepared.
                </h2>
                <p className="copy mt-2 max-w-2xl">
                  Sentrune is under active development. A public support address and
                  a monitored security inbox are not established yet, so this site
                  does not publish one or accept reports through a fake form.
                </p>
              </div>
              <Badge tone="outline">Private channel · soon</Badge>
            </div>
            <p className="mt-5 border-t border-line pt-4 text-[0.75rem] leading-[1.6] text-ink-3">
              Until a channel is published, do not disclose exploit details in public
              issues or on this site. A coordinated reporting route will be announced
              with launch.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Next"
        title="The loop is only trustworthy if it is accountable."
        description="Read how a signed authorization moves from a proposal to the Edge, and how verification closes the incident with fresh evidence."
        secondaryHref="/how-it-works/"
        secondaryLabel="Read the workflow"
      />
    </>
  );
}
