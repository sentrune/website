import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  FileSearch,
  Fingerprint,
  LockKeyhole,
  ScrollText,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const operatingPrinciples = [
  {
    icon: LockKeyhole,
    title: "Tenant and workspace isolation",
    description:
      "Workspace identity is derived strictly from authenticated claims, never from client parameters. Cross-workspace access is refused across APIs, evidence storage, and tunnel routing.",
    detail: "Authenticated tenant claims · Isolated workspace boundaries",
  },
  {
    icon: FileSearch,
    title: "Scoped diagnostic access",
    description:
      "Fixed, read-only probes inspect systemd units, journald excerpts, listening sockets, process state, and HTTP health endpoints. Output is size-capped, redacted, and treated as untrusted data.",
    detail: "Bounded read-only probes · Redacted before analysis",
  },
  {
    icon: Fingerprint,
    title: "Human authorization and separation of duties",
    description:
      "Role-based permissions separate observers, proposers, approvers, and workspace administrators. Proposers cannot approve their own remediation proposals.",
    detail: "proposer ≠ approver · Time-bounded HMAC grants",
  },
  {
    icon: ScrollText,
    title: "Tamper-evident auditability",
    description:
      "An append-only, hash-chained record links incident detection, diagnostic snapshots, AI hypotheses, human approval decisions, execution output, and verification checks.",
    detail: "Append-only ledger · End-to-end attribution",
  },
  {
    icon: Cpu,
    title: "Resource-conscious infrastructure integration",
    description:
      "Edge installs as a compact Go-native systemd service with outbound TLS only. It integrates alongside existing configuration management without taking custody of your hosts.",
    detail: "Go-native Linux agent · No inbound host ports",
  },
] as const;

export function OperatingPrinciples() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="Enterprise operating principles"
              title="Built for teams accountable for uptime."
              description="The governance model that protects production changes shapes every layer of tenancy, diagnostics, authorization, and audit."
            />

            <div className="mt-7 border-t border-line pt-5">
              <p className="text-[0.875rem] leading-[1.6] text-ink-3">
                Controls are described as engineered and validated. Sentrune does
                not claim SOC 2, ISO 27001, or other third-party compliance
                certifications today.
              </p>
              <Link
                href="/security/"
                className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
              >
                Read the full security model
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <ul className="divide-y divide-line border-t border-line lg:border-t-0">
            {operatingPrinciples.map((item) => (
              <li
                key={item.title}
                className="grid gap-4 py-5 first:pt-5 lg:grid-cols-[2.5rem_minmax(0,1fr)] lg:first:pt-0"
              >
                <span className="grid size-10 place-items-center rounded-[9px] border border-line bg-panel text-accent">
                  <item.icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.1875rem] font-semibold tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="copy mt-2 max-w-2xl">{item.description}</p>
                  <p className="mt-2.5 font-mono text-[0.75rem] text-ink-3">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
