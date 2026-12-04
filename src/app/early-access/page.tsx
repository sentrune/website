import type { Metadata } from "next";
import { ArrowRight, Check, CircleAlert, Mail } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Early Access",
  description:
    "Sentrune early access is a scoped pilot, not a public launch. See what a pilot involves, what it does not include, and how to start a conversation with the team.",
  path: "/early-access/",
  ogTitle: "Sentrune early access — pilot access, honestly scoped",
});

const pilotSteps = [
  {
    index: "01",
    title: "Scope the evaluation",
    body: "Start with the services and failure modes you actually care about. The pilot workspace is sized around that question, not a generic tier.",
  },
  {
    index: "02",
    title: "Install one Edge",
    body: "Deploy the Go agent on a Linux host. It dials outbound through Frontier and needs no inbound port or console-side host access.",
  },
  {
    index: "03",
    title: "Validate on staging",
    body: "Reproduce a synthetic failure and walk the evidence, investigation, proposal and approval records. Production write actions are not the first step.",
  },
  {
    index: "04",
    title: "Review the loop together",
    body: "Inspect the evidence trail, the rejected hypotheses and the verification result with the team. Decide whether a production pilot makes sense.",
  },
] as const;

const notIncluded = [
  "Public self-serve signup or instant workspace provisioning",
  "Checkout, invoices or paid subscriptions",
  "A production SLA, uptime commitment or certification claim",
  "BYO AI workers, customer-owned execution or dedicated capacity",
  "Automatic rollback or fully unsupervised remediation",
] as const;

export default function EarlyAccessPage() {
  return (
    <>
      <PageHero
        eyebrow="Early access"
        title="Early access is a pilot, not a public launch."
        description="Sentrune is opening in deliberately small steps. A pilot validates the full incident loop with real operators on staging before any production write access is discussed."
        actions={
          siteConfig.contactEmail ? (
            <>
              <Button href={`mailto:${siteConfig.contactEmail}`}>
                Email the team
                <Mail className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/product/#status" variant="secondary">
                Review rollout status
              </Button>
            </>
          ) : (
            <>
              <Button href="/product/#status">
                Review rollout status
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/security/" variant="secondary">
                Read the security model
              </Button>
            </>
          )
        }
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <div className="flex items-center gap-2">
              <CircleAlert className="size-4 text-warn" aria-hidden="true" />
              <p className="mono-label text-[0.5625rem]">Access status</p>
            </div>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Badge tone="accent">Pilot workspaces by invitation</Badge>
              </li>
              <li>
                <Badge tone="outline">Public signup not enabled</Badge>
              </li>
              <li>
                <Badge tone="outline">Billing not implemented</Badge>
              </li>
              <li>
                <Badge tone="ok">P13 / P14 validated on staging</Badge>
              </li>
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-[1.55] text-ink-3">
              This site does not pretend a form submitted successfully. No request
              channel is fabricated.
            </p>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="The pilot"
            title="Four steps, one Linux host, no production surprises."
            description="The evaluation is designed to answer a single question: does an evidence-grounded investigation plus a governed action actually make an incident easier to resolve?"
          />

          <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-2">
            {pilotSteps.map((step) => (
              <li key={step.index} className="bg-base p-6">
                <span className="font-mono text-[0.625rem] text-accent">
                  {step.index}
                </span>
                <h2 className="type-card mt-4">{step.title}</h2>
                <p className="copy mt-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Boundaries"
                title="What a pilot does not include."
                description="A pilot is not a discount on a finished product. It is a scoped evaluation of an in-progress one, and the limits are part of the arrangement."
              />
              <p className="mt-6 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
                P15 onboarding, commercial subscriptions and portable AI workers are
                still being built. Nothing on this page creates an entitlement.
              </p>
            </div>

            <ul className="divide-line rounded-[var(--radius-md)] border border-line bg-panel/40 px-5">
              {notIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 py-3.5 text-[0.8125rem] leading-[1.55] text-ink-2 first:pt-4 last:pb-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-ink-3"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-8 rounded-[var(--radius-md)] border border-line bg-panel/60 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8">
            <div>
              <p className="eyebrow">Start a conversation</p>
              {siteConfig.contactEmail ? (
                <>
                  <h2 className="type-subsection mt-3">
                    Tell us which failure you want to understand.
                  </h2>
                  <p className="copy mt-2 max-w-2xl">
                    Include your Linux distribution, the approximate size of the
                    estate and the incident types you would want to validate on
                    staging. The address below is a request channel, not a support
                    desk.
                  </p>
                  <p className="mt-4 font-mono text-[0.8125rem] text-accent">
                    {siteConfig.contactEmail}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="type-subsection mt-3">
                    A public request channel is being finalized.
                  </h2>
                  <p className="copy mt-2 max-w-2xl">
                    No request form or public signup is enabled on this site, and no
                    email address has been established for this launch surface yet.
                    Until one is configured, the rollout status and the security model
                    are the authoritative public references.
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2">
              {siteConfig.contactEmail ? (
                <Button href={`mailto:${siteConfig.contactEmail}`}>
                  Email Sentrune
                  <Mail className="size-4" aria-hidden="true" />
                </Button>
              ) : null}
              <Button href="/product/#status" variant="secondary">
                Rollout status
              </Button>
              <Button href="/security/" variant="ghost">
                Security model
              </Button>
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {[
              "No fabricated form",
              "No implied acceptance",
              "No public signup",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink-3"
              >
                <Check className="size-3 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Evaluate the loop"
        title="One host is enough to see whether this is real."
        description="The pilot starts on staging with synthetic incidents. Bring a failure you understand, and check whether Sentrune's evidence, proposal and verification records hold up."
        secondaryHref="/how-it-works/"
        secondaryLabel="See the full workflow"
      />
    </>
  );
}
