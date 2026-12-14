import type { Metadata } from "next";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { publicAvailability } from "@/config/capabilities";
import {
  commercialNotes,
  futurePricingModel,
  pilotIncludes,
  pricingFaq,
} from "@/config/commercial";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing and pilot availability",
  description:
    "Sentrune is currently available through guided pilot evaluations. Review what a one-host pilot includes and how the planned Company Account pricing model is structured.",
  path: "/pricing/",
  ogTitle: "Pricing for Sentrune — guided pilot terms and planned model",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pricingFaq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const statusRows = [
  ["Availability", publicAvailability.pilotAccess],
  ["Initial scope", publicAvailability.pilotScope],
  ["Public signup", publicAvailability.publicSignup],
  ["Commercial billing", publicAvailability.billing],
] as const;

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Pricing for Sentrune"
        description="Sentrune is currently available through guided pilot evaluations. Public plans and subscription prices haven't been announced. Explore what's included in a pilot and how usage-based pricing is expected to work."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Request a pilot evaluation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/product/" variant="secondary">
              Explore product architecture
            </Button>
          </>
        }
        aside={
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-panel shadow-[var(--shadow-panel)]">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-base-raised px-5 py-3">
              <span className="mono-label">Current status</span>
              <span className="font-mono text-[0.6875rem] text-accent">pilot</span>
            </div>
            <div className="p-5">
              <dl className="divide-y divide-line">
                {statusRows.map(([label, value]) => (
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
              <p className="mt-4 border-t border-line pt-3 text-[0.75rem] leading-[1.55] text-ink-3">
                {commercialNotes.planned}
              </p>
            </div>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Pilot details"
            title="What a guided pilot includes."
            description="Pricing is being finalized. Invitation-only pilot evaluations validate Sentrune on one non-production Linux host before broader rollout."
          />

          <div className="mt-10 grid divide-y divide-line overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-panel shadow-[var(--shadow-panel)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {pilotIncludes.map((item, idx) => (
              <div key={item.title} className="p-6 sm:p-7">
                <span className="font-mono text-[0.71875rem] font-semibold text-accent">
                  0{idx + 1}
                </span>
                <h2 className="type-card mt-3 text-ink">{item.title}</h2>
                <p className="copy mt-2.5">{item.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl text-[0.8125rem] leading-[1.6] text-ink-3">
            {commercialNotes.pilotUsage}
          </p>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
              <SectionHeading
                eyebrow="Future pricing model"
                title="Company Account billing with workspace-level usage."
                description="When commercial plans launch, billing attaches to a Company Account while hosts, monitors and AI usage stay partitioned by workspace."
              />
              <p className="mt-6 max-w-md text-[0.8125rem] leading-[1.6] text-ink-3">
                Billing, invoices and customer-facing BYO-AI workflows are not
                available today. The structure on the right is directional, not
                a rate card.
              </p>
            </div>

            <div className="divide-y divide-line border-t border-line lg:border-t-0">
              {futurePricingModel.map((item) => (
                <article
                  key={item.title}
                  className="min-w-0 py-7 first:pt-6 lg:py-8 lg:first:pt-0"
                >
                  <h3 className="type-subsection text-ink">{item.title}</h3>
                  <p className="copy mt-2.5 max-w-xl">{item.summary}</p>
                  <p className="mt-3 font-mono text-[0.75rem] text-ink-3">
                    {item.status}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading
              eyebrow="Questions"
              title="Common questions on pricing and pilot access."
              description="Commercial terms are still taking shape. These answers reflect what is true today."
            />

            <div className="border-t border-line">
              {pricingFaq.map((item) => (
                <details key={item.question} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[0.9375rem] font-medium tracking-[-0.01em] text-ink [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown
                      className="size-4 shrink-0 text-ink-3 transition-transform duration-[var(--dur-base)] group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-2xl pb-5 pr-8 text-[0.875rem] leading-[1.6] text-ink-2">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Pilot evaluation"
        title="Request a pilot evaluation."
        description={commercialNotes.pilotCta}
        secondaryHref="/product/"
        secondaryLabel="Explore product architecture"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
