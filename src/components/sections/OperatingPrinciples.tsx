import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const operatingPrinciples = [
  {
    index: "01",
    title: "Tenant and workspace isolation",
    description:
      "Workspace identity is derived strictly from authenticated claims, never from client parameters. Cross-workspace access is refused across APIs, evidence storage, and tunnel routing.",
    detail: "Authenticated tenant claims · Isolated workspace scope",
  },
  {
    index: "02",
    title: "Scoped read-only diagnostic access",
    description:
      "Fixed probes inspect systemd units, journald excerpts, listening sockets, process state, and HTTP health endpoints. Output is size-capped, redacted, and treated as untrusted input.",
    detail: "Bounded read-only probes · Redacted before modeling",
  },
  {
    index: "03",
    title: "Human authorization and separation of duties",
    description:
      "Role-based permissions separate observers, proposers, approvers, and workspace administrators. Proposers cannot approve their own remediation proposals.",
    detail: "proposer != approver · Short-lived HMAC grants",
  },
  {
    index: "04",
    title: "Tamper-evident auditability",
    description:
      "An append-only, hash-chained record links incident detection, diagnostic snapshots, AI hypotheses, human approval decisions, execution output, and verification checks.",
    detail: "Append-only ledger · End-to-end attribution",
  },
  {
    index: "05",
    title: "Lightweight Linux host integration",
    description:
      "Edge installs as a compact Go-native systemd service that dials outbound TLS to Frontier. Sentrune requires no inbound host ports and never takes custody of your servers.",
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
              eyebrow="Enterprise operating principles"
              title="Built for teams accountable for uptime."
              description="The governance model that protects production changes shapes every layer of tenancy, diagnostics, authorization, and audit."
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
