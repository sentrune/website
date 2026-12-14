import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { publicAvailability } from "@/config/capabilities";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Early access pilot",
  description:
    "Early access is a scoped pilot for the autonomous AI infrastructure engineer, not a self-serve product. See what a pilot includes and what it does not.",
  path: "/early-access/",
  ogTitle: "Sentrune early access — pilot access, honestly scoped",
});

const pilotSteps = [
  {
    index: "1",
    title: "Scope the evaluation",
    body: "Start with the services and failure modes you actually care about. The pilot workspace is sized around that question, not a generic tier.",
  },
  {
    index: "2",
    title: "Install one Edge",
    body: "Deploy the Go agent on a Linux host. It dials outbound through Frontier and needs no inbound port or console-side host access.",
  },
  {
    index: "3",
    title: "Validate the loop safely",
    body: "Reproduce a synthetic failure in a non-production environment and walk the evidence, investigation, proposal and approval records. Production write actions are not the first step.",
  },
  {
    index: "4",
    title: "Review the loop together",
    body: "Inspect the evidence trail, the rejected hypotheses and the verification result with the team. Decide whether a production pilot makes sense.",
  },
] as const;

const accessRows = [
  { label: "Pilot access", value: publicAvailability.pilotAccess },
  { label: "Onboarding", value: publicAvailability.onboarding },
  { label: "Public signup", value: publicAvailability.publicSignup },
  { label: "Commercial billing", value: publicAvailability.billing },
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
        title="Start with one Linux host in a scoped pilot."
        description="Pilot access is by invitation. Evaluation begins in a non-production environment with synthetic incidents, before any production write access is discussed."
        actions={
          siteConfig.contactMailto ? (
            <>
              <Button href={siteConfig.contactMailto}>
                Email the team
                <Mail className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/how-it-works/" variant="secondary">
                See the workflow
              </Button>
            </>
          ) : siteConfig.links.contact ? (
            <>
              <Button href={siteConfig.links.contact} external>
                Request pilot access
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/how-it-works/" variant="secondary">
                See the workflow
              </Button>
            </>
          ) : (
            <>
              <Button href="#request-pilot">
                Request a pilot conversation
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/how-it-works/" variant="secondary">
                See the workflow
              </Button>
            </>
          )
        }
        aside={
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-panel shadow-[var(--shadow-panel)]">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-base-raised px-5 py-3">
              <span className="mono-label">Access today</span>
              <span className="font-mono text-[0.6875rem] text-accent">guided</span>
            </div>
            <dl className="divide-y divide-line p-5">
              {accessRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="text-[0.75rem] text-ink-3">{row.label}</dt>
                  <dd className="text-right font-mono text-[0.75rem] font-medium text-ink">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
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

          <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-line shadow-[var(--shadow-panel)] md:grid-cols-2">
            {pilotSteps.map((step) => (
              <li key={step.index} className="bg-panel p-6 sm:p-7">
                <span className="font-mono text-[0.75rem] font-semibold text-accent">
                  Step 0{step.index}
                </span>
                <h2 className="type-card mt-3.5 text-ink">{step.title}</h2>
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
                description="A pilot is not a discount on a finished product. It is a scoped evaluation, and the limits are part of the arrangement."
              />
              <p className="mt-6 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
                Pilot terms are agreed directly with the team. Nothing on this page
                creates an entitlement.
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

      <Section id="request-pilot" className="border-b border-line">
        <Container>
          <div className="grid gap-8 rounded-[var(--radius-md)] border border-line bg-panel/60 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8">
            <div>
              <p className="eyebrow">Start a conversation</p>
              {siteConfig.contactEmail && siteConfig.contactMailto ? (
                <>
                  <h2 className="type-subsection mt-3">
                    Tell us which failure you want to understand.
                  </h2>
                  <p className="copy mt-2 max-w-2xl">
                    Include your Linux distribution, the approximate size of the
                    estate and the incident types you would want to validate. The
                    address below is a request channel, not a support desk.
                  </p>
                  <p className="mt-4 font-mono text-[0.8125rem] text-accent">
                    {siteConfig.contactEmail}
                  </p>
                </>
              ) : siteConfig.links.contact ? (
                <>
                  <h2 className="type-subsection mt-3">
                    Tell us which failure you want to understand.
                  </h2>
                  <p className="copy mt-2 max-w-2xl">
                    Share your Linux distribution, the approximate size of the
                    estate and the service failure modes you want to validate in a
                    non-production pilot workspace.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="type-subsection mt-3">
                    Initiate a scoped pilot inquiry.
                  </h2>
                  <p className="copy mt-2 max-w-2xl">
                    No self-serve form is open on this site. Until a dedicated
                    pilot inbox is published on an official Sentrune domain, you
                    can open an inquiry on Sentrune&apos;s public GitHub tracker or
                    continue directly with your existing team contact.
                  </p>
                  <p className="mt-3 text-[0.8125rem] leading-[1.55] text-ink-3">
                    Public tracker note: share only high-level Linux distribution
                    and evaluation goals. Never post private hostnames, logs or
                    credentials in a public GitHub issue.
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2">
              {siteConfig.contactMailto ? (
                <Button href={siteConfig.contactMailto}>
                  Email Sentrune
                  <Mail className="size-4" aria-hidden="true" />
                </Button>
              ) : siteConfig.links.contact ? (
                <Button href={siteConfig.links.contact} external>
                  Request pilot access
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button href={siteConfig.links.githubInquiry} external>
                  Open GitHub inquiry
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              )}
              <Button href="/how-it-works/" variant="secondary">
                See the workflow
              </Button>
              <Button href="/security/" variant="ghost">
                Security model
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Evaluate the loop"
        title="One host is enough to see whether this is real."
        description="The pilot starts with synthetic incidents in a non-production environment. Bring a failure you understand, and check whether Sentrune's evidence, proposal and verification records hold up."
        primaryHref="/how-it-works/"
        primaryLabel="See the evaluation steps"
        secondaryHref="/security/"
        secondaryLabel="Read the security model"
      />
    </>
  );
}
