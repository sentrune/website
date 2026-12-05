import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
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
  title: "Features",
  description:
    "Linux monitoring, deterministic incident detection, evidence-grounded AI investigation, typed remediation proposals, signed approval, restricted execution, recovery verification and hash-chained audit.",
  path: "/features/",
  ogTitle: "Sentrune capabilities — the complete incident loop",
});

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
            <p className="mono-label">Design rule</p>
            <p className="mt-3 text-[0.9375rem] leading-[1.6] text-ink-2">
              The model can investigate. Only a human can authorize. Fresh evidence
              closes the incident.
            </p>
            <p className="mt-4 border-t border-line pt-3 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3">
              No free-form shell · No silent action
            </p>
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

          <div className="mt-10 space-y-16">
            {featureGroups.map((group) => {
              const groupFeatures = features.filter(
                (feature) => feature.group === group.id,
              );
              return (
                <section key={group.id} aria-labelledby={`${group.id}-heading`}>
                  <div className="grid gap-3 border-t border-line pt-7 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
                    <h3 id={`${group.id}-heading`} className="type-card">
                      {group.title}
                    </h3>
                    <p className="max-w-2xl text-[0.8125rem] leading-[1.6] text-ink-3">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {groupFeatures.map((feature) => (
                      <article
                        key={feature.id}
                        id={feature.id}
                        className="grid gap-5 border-b border-line py-8 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12"
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <feature.icon
                              className="size-4 text-accent"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-[0.625rem] tabular-nums text-ink-3">
                              {feature.index}
                            </span>
                          </div>
                        </div>

                        <div>
                          <h4 className="type-subsection">{feature.title}</h4>
                          <p className="copy mt-2 max-w-2xl">{feature.summary}</p>
                          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-3">
                            {feature.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2 text-[0.75rem] leading-[1.55] text-ink-3"
                              >
                                <Check
                                  className="mt-0.5 size-3 shrink-0 text-accent"
                                  aria-hidden="true"
                                />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-4 border-t border-line pt-3 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-ink-3">
                            {feature.detail}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Product direction"
                title="The loop, made portable."
                description="These directions describe where the architecture is headed, not features in the current pilot. No dates or commercial commitments are implied."
              />
            </div>
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3">
              {plannedFeatures.map((item) => (
                <li key={item.title} className="bg-base p-5">
                  <item.icon className="size-4 text-ink-3" aria-hidden="true" />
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
