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
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeading
            eyebrow="Infrastructure architecture"
            title="Your infrastructure stays yours."
            description="Your applications and services stay on your Linux servers. Sentrune's Edge agent collects diagnostic evidence and executes supported actions only after authorization."
          />
          <Link
            href="/product/"
            className="inline-flex shrink-0 items-center gap-1.5 text-[0.9375rem] font-medium text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
          >
            Explore Sentrune&apos;s architecture
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <ArchitectureDiagram />
        </div>

        {/* Clean border-top responsibility breakdown (not cards) */}
        <dl className="mt-7 grid gap-5 border-t border-line pt-6 md:mt-10 md:grid-cols-3 md:gap-8 md:pt-8 lg:gap-10">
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
