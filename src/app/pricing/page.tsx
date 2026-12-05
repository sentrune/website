import type { Metadata } from "next";
import { ArrowRight, ChevronDown, Info } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  billingHierarchy,
  commercialNotes,
  pilotIncludes,
  pricingFacts,
  pricingFaq,
  pricingTerms,
} from "@/config/commercial";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Sentrune pricing is being finalized with pilot customers. See what a scoped pilot includes and the planned Company Account with workspaces underneath — with no invented prices.",
  path: "/pricing/",
  ogTitle: "Sentrune pricing — pilot terms and the planned model",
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

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Pilot terms today. Public pricing when it's ready."
        description="Pricing is being shaped with pilot customers. This page explains what a scoped pilot includes and the planned Company Account → Workspaces structure — without inventing prices or entitlements."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Discuss a pilot
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/product/" variant="secondary">
              Explore the product
            </Button>
          </>
        }
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <div className="flex items-center gap-2">
              <Info className="size-4 text-accent" aria-hidden="true" />
              <p className="mono-label">Commercial principles</p>
            </div>
            <ul className="mt-4 space-y-3">
              {pricingFacts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2.5 text-[0.8125rem] leading-[1.5] text-ink-2"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {fact}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-[0.75rem] leading-[1.55] text-ink-3">
              {commercialNotes.planned}
            </p>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Current pilot"
            title="What a scoped pilot includes."
            description="The pilot is intentionally constrained. It exists to validate the loop with real operators, not to serve as a self-serve product tier."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
            {pilotIncludes.map((item) => (
              <div key={item.title} className="bg-base p-6">
                <h2 className="type-card">{item.title}</h2>
                <p className="copy mt-2">{item.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl text-[0.75rem] leading-[1.6] text-ink-3">
            {commercialNotes.pilotUsage}
          </p>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Planned commercial model"
            title="The shape of the model, before the numbers."
            description="These are the commercial dimensions Sentrune is being designed around. They are directional, not a rate card."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-2">
            {pricingTerms.map((term) => (
              <div key={term.label} className="bg-base p-6">
                <span className="grid size-8 place-items-center rounded-[6px] border border-line bg-panel text-accent">
                  <term.icon className="size-4" aria-hidden="true" />
                </span>
                <h2 className="type-card mt-4">{term.label}</h2>
                <p className="copy mt-2">{term.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Planned billing hierarchy"
                title="One Company Account, many workspaces."
                description="The chosen future model attaches subscription and billing to a Company Account, with workspaces underneath for operational scope and usage."
              />
              <p className="mt-6 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
                Billing is not implemented today. No subscription, invoice or
                overage charge exists.
              </p>
            </div>

            <ol className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
              {billingHierarchy.map((level, index) => (
                <li key={level.name} className="bg-base p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mono-label">{level.role}</span>
                  </div>
                  <h2 className="type-card mt-4">{level.name}</h2>
                  <p className="copy mt-2">{level.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading
              eyebrow="Questions"
              title="Straight answers for a pilot-first product."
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
                  <p className="max-w-2xl pb-5 pr-8 text-[0.8125rem] leading-[1.65] text-ink-2">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Pilot"
        title="Talk terms in a pilot, not in a pricing table."
        description={commercialNotes.pilotCta}
        secondaryHref="/product/"
        secondaryLabel="Explore the product"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
