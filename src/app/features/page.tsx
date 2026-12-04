import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { features, plannedFeatures, type FeatureStatus } from "@/content/features";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "Linux monitoring, deterministic incident detection, evidence-grounded AI investigation, typed remediation proposals, signed approval, restricted execution, recovery verification and hash-chained audit.",
  path: "/features/",
  ogTitle: "Sentrune capabilities — the complete incident loop",
});

const statusTone: Record<FeatureStatus, "accent" | "ok" | "outline"> = {
  Pilot: "accent",
  "Staging validated": "ok",
  Planned: "outline",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Everything needed to close the incident loop."
        description="Not a longer list of dashboards. A connected set of capabilities that carries one incident from a failed probe to verified recovery, with evidence and authorization at every step."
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
            <p className="mono-label text-[0.5625rem]">Capability status</p>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-2.5">
                <Badge tone="accent" className="mt-0.5 shrink-0">
                  Pilot
                </Badge>
                <p className="text-[0.6875rem] leading-[1.5] text-ink-3">
                  Available inside scoped pilot workspaces.
                </p>
              </li>
              <li className="flex items-start gap-2.5">
                <Badge tone="ok" className="mt-0.5 shrink-0">
                  Staging validated
                </Badge>
                <p className="text-[0.6875rem] leading-[1.5] text-ink-3">
                  Validated on staging; limited pilot availability.
                </p>
              </li>
              <li className="flex items-start gap-2.5">
                <Badge tone="outline" className="mt-0.5 shrink-0">
                  Planned
                </Badge>
                <p className="text-[0.6875rem] leading-[1.5] text-ink-3">
                  Not available today and not part of current entitlements.
                </p>
              </li>
            </ul>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="A single loop, not a toolbox."
            description="Each capability is here because the loop needs it. Monitoring opens an incident; evidence constrains the investigation; approval governs execution; verification closes it."
          />

          <div className="mt-10 border-t border-line">
            {features.map((feature) => (
              <article
                key={feature.id}
                id={feature.id}
                className="grid gap-5 border-b border-line py-8 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <feature.icon className="size-4 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[0.625rem] tabular-nums text-ink-3">
                      {feature.index}
                    </span>
                  </div>
                  <Badge tone={statusTone[feature.status]} className="mt-3">
                    {feature.status}
                  </Badge>
                </div>

                <div>
                  <h2 className="type-subsection">{feature.title}</h2>
                  <p className="copy mt-2 max-w-2xl">{feature.summary}</p>
                  <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-3">
                    {feature.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[0.75rem] leading-[1.55] text-ink-3"
                      >
                        <Check className="mt-0.5 size-3 shrink-0 text-accent" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-line pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-ink-3">
                    {feature.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Planned"
                title="Portability is next, not present."
                description="The loop is designed to run on shared workers today and closer to the customer later. These capabilities are not available in the current pilot."
              />
            </div>
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3">
              {plannedFeatures.map((item) => (
                <li key={item.title} className="bg-base p-5">
                  <div className="flex items-start justify-between gap-2">
                    <item.icon className="size-4 text-ink-3" aria-hidden="true" />
                    <Badge tone="outline">Planned</Badge>
                  </div>
                  <h3 className="type-card mt-4">{item.title}</h3>
                  <p className="copy mt-2 text-[0.75rem]">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Next"
        title="See how the capabilities connect."
        description="The workflow page walks through the same failure at each stage, including the evidence the Edge collects and the envelope a human signs before execution."
        secondaryHref="/how-it-works/"
        secondaryLabel="Walk through the loop"
      />
    </>
  );
}
