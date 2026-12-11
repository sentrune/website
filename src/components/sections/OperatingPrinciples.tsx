import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

const operatingPrinciples = [
  {
    index: "01",
    category: "Access",
    title: "Keep workspaces separate.",
    description:
      "Access to incidents, evidence and server connections follows authenticated workspace permissions.",
    detail: "Authenticated tenant claims, isolated workspace scope",
  },
  {
    index: "02",
    category: "AI scope",
    title: "Limit what AI can inspect.",
    description:
      "Read-only diagnostic tools collect relevant host information with limits on access and output.",
    detail: "Bounded read-only probes, redacted before modeling",
  },
  {
    index: "03",
    category: "Approval",
    title: "Require approval for production changes.",
    description:
      "Authorized people review proposed actions, and the person proposing a change cannot approve it.",
    detail: "proposer != approver, short-lived HMAC grants",
  },
  {
    index: "04",
    category: "Audit",
    title: "Know what happened and why.",
    description:
      "A tamper-evident record links the investigation, approval, execution and recovery checks.",
    detail: "Append-only ledger, end-to-end attribution",
  },
  {
    index: "05",
    category: "Connectivity",
    title: "Connect without opening inbound ports.",
    description:
      "The lightweight Edge agent runs on your Linux servers and establishes outbound connections to Sentrune.",
    detail: "Go-native Linux agent, no inbound port for Sentrune",
  },
] as const;

export function OperatingPrinciples() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
            <p className="eyebrow">Security and operational control</p>
            <h2 className="type-section mt-5 max-w-[18ch]">
              Built for teams responsible for production.
            </h2>
            <p className="lead mt-5 max-w-xl">
              Investigations stay within defined permissions. Production changes
              require approval, and every important decision is recorded for
              review.
            </p>

            <div className="mt-7 border-t border-line pt-5">
              <p className="max-w-md text-[0.875rem] leading-[1.6] text-ink-3">
                These controls are engineered into the platform. Sentrune does
                not claim independent security audits, SOC 2, ISO 27001, or
                other certifications today.
              </p>
              <Link
                href="/security/"
                className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
              >
                Read the full security model
              </Link>
            </div>
          </div>

          <ol className="min-w-0 lg:col-span-8">
            <li className="hidden grid-cols-[2.5rem_minmax(0,1fr)_15rem] gap-6 border-b border-line pb-2.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-3 lg:grid">
              <span>#</span>
              <span>Control</span>
              <span className="text-right">Implementation</span>
            </li>
            {operatingPrinciples.map((item) => (
              <li
                key={item.title}
                className="grid gap-3 border-b border-line py-7 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[2.5rem_minmax(0,1fr)_15rem] lg:py-8"
              >
                <span className="type-index text-ink-3">{item.index}</span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-[1.25rem] font-[570] leading-[1.25] tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="copy mt-2 max-w-2xl">{item.description}</p>
                </div>
                <p className="font-mono text-[0.75rem] leading-[1.55] text-ink-3 sm:col-start-2 lg:col-start-3 lg:pt-1 lg:text-right">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
