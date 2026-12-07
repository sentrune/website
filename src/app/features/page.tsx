import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { featureGroups, features, plannedFeatures } from "@/content/features";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Capabilities and Linux support",
  description:
    "Explore Sentrune's monitoring, bounded diagnostics, AI root cause analysis, governed remediation, audit and outbound Edge connectivity for Linux applications and services.",
  path: "/features/",
  ogTitle: "Sentrune capabilities — Linux monitoring, AI investigation and governance",
});

const scopeSummary = [
  ["Target estate", "Linux hosts (systemd)"],
  ["Diagnostics", "6 fixed read-only probes"],
  ["Pilot investigations", "Team-managed"],
  ["Host changes", "Human approval required"],
] as const;

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Monitor services. Investigate failures. Control remediation."
        description="Explore Sentrune's monitoring, AI investigation, root cause analysis and remediation capabilities for applications and services running on Linux. See what each feature does, what evidence it uses and which actions require human approval."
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
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <p className="mono-label">Current scope</p>
            <dl className="mt-4 divide-y divide-line">
              {scopeSummary.map(([label, value]) => (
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
        meta={
          <nav aria-label="Capability groups">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-3">
              {featureGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="inline-flex min-h-6 items-center transition-colors hover:text-ink"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#direction"
                  className="inline-flex min-h-6 items-center transition-colors hover:text-ink"
                >
                  In development
                </a>
              </li>
            </ul>
          </nav>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Capability reference"
            title="What Sentrune supports, requires and bounds today."
            description="Each capability below lists what it supports in the current Linux pilot, what it requires on your host, and the limits enforced by the platform."
          />

          <div className="mt-12 space-y-16">
            {featureGroups.map((group) => {
              const groupFeatures = features.filter(
                (feature) => feature.group === group.id,
              );
              return (
                <section
                  key={group.id}
                  id={group.id}
                  aria-labelledby={`${group.id}-heading`}
                >
                  <div className="grid gap-3 border-t-2 border-line-strong pt-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
                    <h2 id={`${group.id}-heading`} className="type-card text-ink">
                      {group.title}
                    </h2>
                    <p className="max-w-2xl text-[0.9375rem] leading-[1.6] text-ink-2">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-6 divide-y divide-line border-t border-line">
                    {groupFeatures.map((feature) => (
                      <article
                        key={feature.id}
                        id={feature.id}
                        className="py-8"
                      >
                        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-baseline lg:gap-8">
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-[0.75rem] tabular-nums text-accent">
                                {feature.index}.
                              </span>
                              <h3 className="type-subsection text-ink">
                                {feature.title}
                              </h3>
                            </div>
                            <p className="copy mt-2 max-w-3xl">
                              {feature.summary}
                            </p>
                          </div>

                          <p className="shrink-0 font-mono text-[0.75rem] text-ink-3">
                            {feature.scope}
                          </p>
                        </div>

                        <dl className="mt-5 grid divide-y divide-line overflow-hidden rounded-[var(--radius-sm)] border border-line bg-base sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                          <div className="p-4">
                            <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3">
                              What it supports
                            </dt>
                            <dd className="mt-1.5 text-[0.875rem] leading-[1.55] text-ink-2">
                              {feature.supports}
                            </dd>
                          </div>
                          <div className="p-4">
                            <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3">
                              Requirements
                            </dt>
                            <dd className="mt-1.5 text-[0.875rem] leading-[1.55] text-ink-2">
                              {feature.requires}
                            </dd>
                          </div>
                          <div className="p-4">
                            <dt className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3">
                              Current limits
                            </dt>
                            <dd className="mt-1.5 text-[0.875rem] leading-[1.55] text-ink-2">
                              {feature.limits}
                            </dd>
                          </div>
                        </dl>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section id="direction" tone="surface" className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
              <SectionHeading
                eyebrow="In development"
                title="Portable workers and model choice."
                description="Pilot investigations are currently team-managed, and standalone shared workers are not offered. The capabilities on the right are in development and not yet customer-facing."
              />
            </div>

            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3">
              {plannedFeatures.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col justify-between bg-base p-5"
                >
                  <div>
                    <h3 className="type-card text-ink">{item.title}</h3>
                    <p className="copy mt-2 text-[0.875rem]">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-line pt-2.5 font-mono text-[0.75rem] text-ink-3">
                    {item.status}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Next"
        title="See these capabilities on a sample failure trace."
        description="Walk through the synthetic checkout-api incident stage by stage, including bounded probe outputs, approval validation and recovery criteria, or request a guided pilot."
        secondaryHref="/how-it-works/"
        secondaryLabel="Walk through an incident"
      />
    </>
  );
}
