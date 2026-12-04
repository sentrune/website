import type { Metadata } from "next";
import { ArrowRight, ChevronDown, CircleAlert } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { pricingFaq, pricingTerms, type PricingTerm } from "@/content/pricing";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Sentrune pricing is being finalized. See the planned commercial structure for subscriptions, included AI usage, metered overage, bring-your-own AI and execution capacity — with no invented prices.",
  path: "/pricing/",
  ogTitle: "Sentrune pricing — pilot terms and the planned model",
});

const statusTone: Record<PricingTerm["status"], "accent" | "warn" | "outline"> = {
  Pilot: "accent",
  Finalizing: "warn",
  Planned: "outline",
};

const pilotIncludes = [
  {
    title: "A scoped workspace",
    status: "Pilot",
    body: "A deliberately small workspace for evaluating the loop: a handful of customer-owned hosts, monitored services and a daily AI investigation cap.",
  },
  {
    title: "Guided onboarding",
    status: "P15 in development",
    body: "Edge installation and workspace provisioning happen directly with the Sentrune team while self-serve onboarding is built.",
  },
  {
    title: "Staging validation",
    status: "P13/P14 validated",
    body: "The full loop is exercised on staging with synthetic incidents before any production write action is considered.",
  },
] as const;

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
        title="Priced around AI work, not seat count."
        description="Commercial pricing is being finalized with pilot workspaces. This page describes the planned structure and what the current pilot includes — without inventing prices, launch dates or entitlements."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Discuss a pilot
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/product/#status" variant="secondary">
              Review rollout status
            </Button>
          </>
        }
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <div className="flex items-center gap-2">
              <CircleAlert className="size-4 text-warn" aria-hidden="true" />
              <p className="mono-label text-[0.5625rem]">Prelaunch</p>
            </div>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Badge tone="outline">No prices published</Badge>
              </li>
              <li>
                <Badge tone="outline">No billing implemented</Badge>
              </li>
              <li>
                <Badge tone="accent">Pilot workspaces by invitation</Badge>
              </li>
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-[1.55] text-ink-3">
              Nothing on this page is a quote or a contractual commitment. Commercial
              terms will be published before any paid offering opens.
            </p>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Current pilot"
            title="What a pilot workspace includes today."
            description="The pilot is intentionally constrained. It exists to validate the loop with real operators, not to serve as a self-serve product tier."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
            {pilotIncludes.map((item) => (
              <div key={item.title} className="bg-base p-6">
                <Badge
                  tone={
                    item.status === "P15 in development"
                      ? "warn"
                      : item.status === "Pilot"
                        ? "accent"
                        : "ok"
                  }
                >
                  {item.status}
                </Badge>
                <h2 className="type-card mt-4">{item.title}</h2>
                <p className="copy mt-2">{item.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl text-[0.75rem] leading-[1.6] text-ink-3">
            AI usage in the pilot is metered per workspace and capped. There is no
            checkout, invoice or overage billing. A workspace cannot silently run
            past its allowance.
          </p>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Planned commercial model"
            title="The shape of the model, before the numbers."
            description="These are the commercial dimensions Sentrune is being designed around. Statuses indicate how settled each one is — not what it will cost."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-2">
            {pricingTerms.map((term) => (
              <div key={term.label} className="bg-base p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-8 place-items-center rounded-[6px] border border-line bg-panel text-accent">
                    <term.icon className="size-4" aria-hidden="true" />
                  </span>
                  <Badge tone={statusTone[term.status]}>{term.status}</Badge>
                </div>
                <h2 className="type-card mt-4">{term.label}</h2>
                <p className="copy mt-2">{term.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-3xl text-[0.75rem] leading-[1.6] text-ink-3">
            Planned items are not available today and are not included in a pilot
            entitlement. No price, allowance number or launch date is implied.
          </p>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading
              eyebrow="Questions"
              title="Straight answers about a prelaunch product."
              description="If something is not ready, this page says so."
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
        description="Pilot workspaces are scoped with the Sentrune team while onboarding, billing and portable AI workers are still being built. No public checkout exists."
        secondaryHref="/product/#status"
        secondaryLabel="See what is available"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
