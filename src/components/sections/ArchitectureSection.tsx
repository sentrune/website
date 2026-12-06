import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ArchitectureDiagram } from "@/components/product/ArchitectureDiagram";

const responsibilities = [
  {
    name: "Manager",
    role: "Control plane",
    description:
      "Manages workspaces, investigations, policies, approvals and audit records without direct shell access to your servers.",
  },
  {
    name: "Frontier",
    role: "Tunnel broker",
    description:
      "Connects Sentrune and your Linux agents through secure outbound connections. No inbound agent port is required.",
  },
  {
    name: "Edge",
    role: "Linux agent",
    description:
      "Runs on your Linux server, collects diagnostic evidence and checks authorization before executing an approved action.",
  },
] as const;

export function ArchitectureSection() {
  return (
    <Section tone="surface" className="border-b border-line">
      <Container>
        <div className="grid gap-6 border-b border-line pb-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12 lg:pb-8">
          <div className="min-w-0">
            <h2 className="type-section max-w-[18ch]">
              Your infrastructure stays yours.
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Your applications and services stay on your Linux servers.
              Sentrune&apos;s Edge agent collects diagnostic evidence and executes
              supported actions only after authorization.
            </p>
          </div>
          <div className="lg:justify-self-end lg:pb-1">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-ink-3">
              Infrastructure architecture
            </p>
            <Link
              href="/product/"
              className="mt-3 inline-flex shrink-0 items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
            >
              Explore Sentrune&apos;s architecture
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <ArchitectureDiagram />
        </div>

        <dl className="mt-8 border-t border-line md:mt-10">
          {responsibilities.map((item) => (
            <div
              key={item.name}
              className="grid gap-1.5 border-b border-line py-5 md:grid-cols-[8rem_9rem_minmax(0,1fr)] md:items-baseline md:gap-6 md:py-6"
            >
              <dt className="text-[1.125rem] font-semibold tracking-[-0.015em] text-ink">
                {item.name}
              </dt>
              <dd className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3 md:pt-0.5">
                {item.role}
              </dd>
              <dd className="copy mt-1 max-w-2xl md:mt-0">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
