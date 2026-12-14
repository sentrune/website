import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuditHashChainVector } from "@/components/vectors/SecurityVectors";
import { Button } from "@/components/ui/Button";
import {
  auditVerificationSample,
  authorityMatrix,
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
  "Two distinct org_admin signers (proposer ≠ signer)",
  "Platform operators blocked from customer workspaces",
  "Bounded, redacted host diagnostics only",
] as const;

export default function SecurityPage() {
  return (
    <>
      <header className="astra-hero-stage border-b border-line bg-base">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14">
            <div className="min-w-0">
              <p className="astra-label">Trust &amp; security</p>
              <h1 className="astra-display mt-3 max-w-[16ch]">
                Security controls for Linux operations.
              </h1>
              <p className="astra-lead mt-4 max-w-2xl">
                Sentrune separates AI investigation from production execution.
                Workspace permissions, scoped approvals and local Edge
                enforcement determine what the platform can access and which
                actions it can perform on your Linux servers.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={siteConfig.links.earlyAccess} size="lg">
                  Request early access
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <Button href="/how-it-works/#approval" size="lg" variant="secondary">
                  Inspect approval mechanics
                </Button>
              </div>
            </div>

            <aside
              aria-label="Control posture"
              className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-panel shadow-[var(--shadow-panel)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line bg-base-raised px-5 py-3">
                <span className="mono-label">Control posture</span>
                <span className="font-mono text-[0.6875rem] text-ink-3">
                  boundary enforced
                </span>
              </div>
              <ul className="divide-y divide-line">
                {postureItems.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 px-5 py-3.5 text-[0.875rem] leading-[1.5] text-ink-2"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.71875rem] font-semibold text-accent"
                    >
                      0{idx + 1}
                    </span>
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

          <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-line shadow-[var(--shadow-panel)] md:grid-cols-2">
            {securityControls.map((control, idx) => (
              <li
                key={control.index}
                className={
                  idx === securityControls.length - 1 && securityControls.length % 2 === 1
                    ? "flex flex-col justify-between bg-panel p-6 sm:p-7 md:col-span-2"
                    : "flex flex-col justify-between bg-panel p-6 sm:p-7"
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.75rem] font-semibold tabular-nums text-accent">
                      {control.index}
                    </span>
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                  </div>
                  <h2 className="type-subsection mt-3.5 text-ink">{control.title}</h2>
                  <p className="copy mt-2 max-w-3xl">{control.summary}</p>
                </div>
                <p className="mt-4 border-t border-line pt-3 font-mono text-[0.71875rem] leading-[1.6] text-ink-3">
                  {control.mechanism}
                </p>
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
          <SectionHeading
            eyebrow="Audit & integrity check"
            title="Workspace-scoped audit log and hash-chain verification."
            description="Workspace Admins inspect operational audit records and verify HMAC chain continuity inside their workspace. Platform operators see only metadata-only platform events."
          />

          <figure className="mt-10 overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-base shadow-[var(--shadow-panel)]">
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel px-5 py-3 text-[0.75rem] text-ink-3">
              <span>
                <code className="font-mono text-ink">{auditVerificationSample.route}</code>
                {" · "}
                <code className="font-mono text-ink">{auditVerificationSample.workspace}</code>
                {" · "}
                {auditVerificationSample.retention}
              </span>
              <span>Illustrative example · synthetic data</span>
            </figcaption>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel/50 px-5 py-3.5 text-[0.8125rem]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[color-mix(in_srgb,var(--ok)_35%,transparent)] bg-[color-mix(in_srgb,var(--ok)_10%,var(--panel))] px-2.5 py-0.5 font-mono text-[0.75rem] font-medium text-ok">
                  {auditVerificationSample.chain.status}
                </span>
                <span className="font-mono text-[0.75rem] text-ink">
                  {auditVerificationSample.chain.span}
                </span>
              </div>
              <span className="font-mono text-[0.75rem] text-ink-3">
                {auditVerificationSample.chain.scope}
              </span>
            </div>

            <AuditHashChainVector />

            <div className="overflow-x-auto">
              <table className="w-full min-w-[38rem] border-collapse text-left text-[0.8125rem]">
                <thead className="border-b border-line bg-panel/30 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-3">
                  <tr>
                    <th scope="col" className="px-5 py-2.5">Seq</th>
                    <th scope="col" className="px-5 py-2.5">Time</th>
                    <th scope="col" className="px-5 py-2.5">Actor</th>
                    <th scope="col" className="px-5 py-2.5">Action</th>
                    <th scope="col" className="px-5 py-2.5">Resource</th>
                    <th scope="col" className="px-5 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {auditVerificationSample.entries.map((entry) => (
                    <tr key={entry.seq}>
                      <td className="px-5 py-3 font-mono text-[0.75rem] text-ink-3">{entry.seq}</td>
                      <td className="px-5 py-3 font-mono text-[0.75rem] text-ink-3">{entry.at}</td>
                      <td className="px-5 py-3">
                        <span className="block font-medium text-ink">{entry.actor}</span>
                        <span className="font-mono text-[0.6875rem] text-ink-3">{entry.role}</span>
                      </td>
                      <td className="px-5 py-3 font-mono text-[0.75rem] text-ink">{entry.action}</td>
                      <td className="px-5 py-3 font-mono text-[0.75rem] text-ink-2">{entry.resource}</td>
                      <td className="px-5 py-3 font-mono text-[0.75rem] text-ok">{entry.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="border-t border-line bg-panel px-5 py-3 text-[0.75rem] leading-[1.55] text-ink-3">
              {auditVerificationSample.caveat}
            </p>
          </figure>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Isolation and RBAC boundaries"
            title="Company Account, Workspace and platform operator separation."
            description="Holding a Company or Platform role never grants backdoor access to a customer Workspace's incidents, Edges or Secrets Vault."
          />

          <div className="mt-10 overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-panel/40">
            <dl className="divide-y divide-line">
              {authorityMatrix.map((row) => (
                <div
                  key={row.principal}
                  className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[15rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-8"
                >
                  <dt className="min-w-0">
                    <span className="block text-[0.9375rem] font-semibold text-ink">
                      {row.principal}
                    </span>
                    <span className="mt-1 block font-mono text-[0.71875rem] text-ink-3">
                      {row.scope}
                    </span>
                  </dt>
                  <dd className="min-w-0 text-[0.875rem] leading-[1.55] text-ink-2">
                    <span className="mb-1 block font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ok">
                      Permitted
                    </span>
                    {row.allowed}
                  </dd>
                  <dd className="min-w-0 text-[0.875rem] leading-[1.55] text-ink-2">
                    <span className="mb-1 block font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-crit">
                      Refused by design
                    </span>
                    {row.refused}
                  </dd>
                </div>
              ))}
            </dl>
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
