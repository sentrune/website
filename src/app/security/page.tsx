import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  dataHandlingBoundaries,
  enforcementBoundaries,
  securityControls,
  securityNonClaims,
} from "@/content/security";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security controls and data handling",
  description:
    "How Sentrune governs AI-driven Linux operations: tenant isolation, role-based approvals, restricted Edge execution, bounded diagnostic data handling and audit integrity.",
  path: "/security/",
  ogTitle: "Sentrune security — controls, execution boundaries and data handling",
});

const postureItems = [
  "Tenant-scoped by authenticated claims",
  "Separate proposer and approver roles",
  "Signed, time-bounded authorization grants",
  "Bounded, redacted host diagnostics only",
] as const;

export default function SecurityPage() {
  return (
    <>
      <header className="border-b border-line bg-base">
        <Container className="py-14 sm:py-18 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
            <div className="min-w-0 animate-rise">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-3">
                Sentrune / Trust &amp; Security
              </p>
              <h1 className="type-page mt-4 max-w-3xl">
                Security controls for AI-driven infrastructure operations.
              </h1>
              <p className="lead mt-5 max-w-2xl">
                Sentrune separates AI investigation from production execution.
                Workspace permissions, scoped approvals and local Edge
                enforcement determine what the platform can access and which
                actions it can perform on your Linux servers.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={siteConfig.links.earlyAccess}>
                  Request early access
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <Button href="/how-it-works/#approval" variant="secondary">
                  Inspect approval mechanics
                </Button>
              </div>
            </div>

            <aside
              aria-label="Control posture"
              className="min-w-0 border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
            >
              <p className="mono-label">Control posture</p>
              <ul className="mt-4 divide-y divide-line">
                {postureItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-2.5 py-2.5 text-[0.875rem] leading-[1.5] text-ink-2 first:pt-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 translate-y-[-1px] bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </header>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Controls"
            title="Scoped by default. Signed at the boundary."
            description="Every control below exists to answer three operational questions: who is asking, what are they allowed to do, and can the action be reconstructed afterward?"
          />

          <ol className="mt-10 divide-y divide-line border-y border-line">
            {securityControls.map((control) => (
              <li
                key={control.index}
                className="grid gap-4 py-7 lg:grid-cols-[3.5rem_minmax(0,1fr)] lg:gap-8"
              >
                <span className="font-mono text-[0.75rem] tabular-nums text-accent">
                  {control.index}.
                </span>
                <div>
                  <h2 className="type-subsection text-ink">{control.title}</h2>
                  <p className="copy mt-2 max-w-3xl">{control.summary}</p>
                  <p className="mt-3 font-mono text-[0.75rem] leading-[1.6] text-ink-3">
                    {control.mechanism}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
              <SectionHeading
                eyebrow="Data handling and AI boundaries"
                title="What leaves your host, and what reaches the model."
                description="Diagnostic collection is read-only and size-bounded. Unverified retention, privacy or compliance guarantees are not claimed here."
              />
            </div>

            <div className="divide-y divide-line border-t border-line lg:border-t-0">
              {dataHandlingBoundaries.map((item) => (
                <article
                  key={item.question}
                  className="min-w-0 py-7 first:pt-6 lg:py-8 lg:first:pt-0"
                >
                  <h3 className="type-subsection text-ink">{item.question}</h3>
                  <p className="copy mt-2.5 max-w-2xl">{item.answer}</p>
                  <p className="mt-3 font-mono text-[0.75rem] text-ink-3">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface" className="border-b border-line">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
            <SectionHeading
              eyebrow="Enforcement boundaries"
              title="Where each security rule is enforced."
              description="Policy decisions live in Manager; host enforcement lives on Edge."
            />
            <div className="lg:justify-self-end lg:pb-1">
              <Link
                href="/product/"
                className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
              >
                See full deployment architecture
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            {enforcementBoundaries.map((row) => (
              <div
                key={row.component}
                className="grid gap-2 py-5 md:grid-cols-[8rem_9rem_minmax(0,1fr)] md:items-baseline md:gap-6"
              >
                <dt className="text-[1.0625rem] font-[580] tracking-[-0.015em] text-ink">
                  {row.component}
                </dt>
                <dd className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3">
                  {row.role}
                </dd>
                <dd className="copy max-w-2xl">{row.enforces}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <div className="min-w-0">
              <SectionHeading
                eyebrow="Honest limits"
                title="What is not claimed today."
              />
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {securityNonClaims.map((claim) => (
                  <li
                    key={claim}
                    className="py-3.5 text-[0.9375rem] leading-[1.55] text-ink-2"
                  >
                    {claim}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 rounded-[var(--radius-md)] border border-line bg-panel/60 p-6 md:p-8">
              <p className="eyebrow">Vulnerability reporting</p>
              <h2 className="type-subsection mt-3">
                Coordinated disclosure channel
              </h2>
              {siteConfig.contactMailto && siteConfig.contactEmail ? (
                <>
                  <p className="copy mt-2.5">
                    Report suspected vulnerabilities privately to{" "}
                    <a
                      href={siteConfig.contactMailto}
                      className="font-mono text-accent underline-offset-4 hover:underline"
                    >
                      {siteConfig.contactEmail}
                    </a>
                    . Do not post exploit details in public issues.
                  </p>
                </>
              ) : (
                <>
                  <p className="copy mt-2.5">
                    A dedicated private security reporting inbox is not
                    published yet, and this static site does not accept
                    security submissions through a web form.
                  </p>
                  <p className="mt-4 border-t border-line pt-4 text-[0.8125rem] leading-[1.6] text-ink-3">
                    Do not submit exploit details or sensitive findings to
                    public GitHub issues. A private disclosure channel will be
                    published ahead of general release.
                  </p>
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Security evaluation"
        title="Evaluate these controls on a non-production Linux host."
        description="Review the tenant boundaries, bounded diagnostic probes and signed approval workflow with our team in a guided pilot."
        secondaryHref="/how-it-works/#approval"
        secondaryLabel="Inspect approval mechanics"
      />
    </>
  );
}
