import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureDiagram } from "@/components/product/ArchitectureDiagram";

const responsibilities = [
  {
    name: "Manager",
    role: "Control plane",
    description:
      "Owns identity, workspace isolation, policy evaluation, human approval workflows, and the tamper-evident audit chain. Decides what is authorized, never touches hosts directly.",
  },
  {
    name: "Frontier",
    role: "Authenticated tunnel broker",
    description:
      "Brokers authenticated outbound TLS tunnels between Manager and Edge so customer Linux hosts never open inbound ports or expose SSH to the control plane.",
  },
  {
    name: "Edge",
    role: "Customer-hosted Go agent",
    description:
      "Runs as a lightweight systemd service on your Linux servers. Collects bounded read-only diagnostics and revalidates signed authorizations locally before executing approved actions.",
  },
] as const;

export function ArchitectureSection() {
  return (
    <Section tone="surface" className="border-b border-line">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Infrastructure architecture"
            title={
              <>
                Control plane clarity.{" "}
                <span className="whitespace-nowrap">Customer-owned</span> servers.
              </>
            }
            description="A clear boundary separates Sentrune's shared control plane from your Linux infrastructure. Workloads stay on your machines; the Edge keeps privileged execution local and policy-bound."
          />
          <Link
            href="/product/"
            className="inline-flex shrink-0 items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
          >
            Explore product architecture
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 lg:mt-12">
          <ArchitectureDiagram />
        </div>

        {/* Clean border-top responsibility breakdown (not cards) */}
        <dl className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3 lg:gap-10">
          {responsibilities.map((item) => (
            <div key={item.name} className="min-w-0">
              <dt className="flex items-baseline justify-between gap-3">
                <span className="text-[1.125rem] font-semibold tracking-[-0.015em] text-ink">
                  {item.name}
                </span>
                <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-accent">
                  {item.role}
                </span>
              </dt>
              <dd className="copy mt-2.5">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
