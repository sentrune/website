import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const operatingPrinciples = [
  {
    index: "01",
    title: "Keep workspaces separate.",
    description:
      "Access to incidents, evidence and server connections follows authenticated workspace permissions.",
    detail: "Authenticated tenant claims · Isolated workspace scope",
  },
  {
    index: "02",
    title: "Limit what AI can inspect.",
    description:
      "Read-only diagnostic tools collect relevant host information with limits on access and output.",
    detail: "Bounded read-only probes · Redacted before modeling",
  },
  {
    index: "03",
    title: "Require approval for production changes.",
    description:
      "Authorized people review proposed actions, and the person proposing a change cannot approve it.",
    detail: "proposer != approver · Short-lived HMAC grants",
  },
  {
    index: "04",
    title: "Know what happened and why.",
    description:
      "A tamper-evident record links the investigation, approval, execution and recovery checks.",
    detail: "Append-only ledger · End-to-end attribution",
  },
  {
    index: "05",
    title: "Connect without opening inbound ports.",
    description:
      "The lightweight Edge agent runs on your Linux servers and establishes outbound connections to Sentrune.",
    detail: "Go-native Linux agent · No inbound port for Sentrune",
  },
] as const;

export function OperatingPrinciples() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="Security and operational control"
              title="Built for teams responsible for production."
              description="Investigations stay within defined permissions. Production changes require approval, and every important decision is recorded for review."
            />

            <div className="mt-6 border-t border-line pt-5 sm:mt-7">
              <p className="text-[0.875rem] leading-[1.6] text-ink-3">
                Controls are described as engineered and exercised in private
                preview. Sentrune does not claim independent security audits,
                SOC 2, ISO 27001, or other certifications today.
              </p>
              <Link
                href="/security/"
                className="mt-3.5 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
              >
                Read the full security model
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Open typographic ledger: numbered index rail without repetitive icon boxes */}
          <ol className="divide-y divide-line border-t border-line lg:border-t-0">
            {operatingPrinciples.map((item) => (
              <li
                key={item.index}
                className="grid gap-1.5 py-5 first:pt-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-5 sm:py-6 sm:first:pt-6 lg:py-7 lg:first:pt-0"
              >
                <span className="font-mono text-[0.8125rem] font-medium text-accent numeric sm:pt-1">
                  {item.index}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.25rem] font-[560] leading-[1.25] tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="copy mt-2 max-w-2xl">{item.description}</p>
                  <p className="mt-2.5 font-mono text-[0.75rem] text-ink-3">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
