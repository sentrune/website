import Link from "next/link";
import { ArrowUpRight, Cable, LockKeyhole, ServerCog } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfrastructureTopology } from "@/components/product/InfrastructureTopology";

const points = [
  {
    icon: ServerCog,
    title: "Customer-owned hosts",
    body: "The Edge runs on your Linux servers. Sentrune does not take custody of the machines or replace your configuration management.",
  },
  {
    icon: Cable,
    title: "Outbound-only connectivity",
    body: "Both Manager and Edge dial into Frontier's authenticated tunnel broker. No inbound host port is required.",
  },
  {
    icon: LockKeyhole,
    title: "Policy enforced at the node",
    body: "During approved execution, the Edge enforces node policy locally. Workspace isolation and audit records live in the Manager.",
  },
] as const;

export function CustomerInfrastructure() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Customer-owned infrastructure"
              title="Your servers stay yours. So does your operating model."
              description="Sentrune is a centrally managed SaaS control plane with a lightweight Go agent on the host. You keep ownership of the Linux estate; the Edge keeps the control plane at arm's length."
            />
            <ul className="mt-8 divide-line">
              {points.map((point) => (
                <li key={point.title} className="flex gap-3 py-4 first:pt-0">
                  <point.icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="text-[0.875rem] font-semibold tracking-[-0.01em]">
                      {point.title}
                    </h3>
                    <p className="copy mt-1 max-w-lg">{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/product/"
              className="mt-6 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent transition-colors hover:text-accent-strong"
            >
              See how Manager, Frontier and Edge fit together
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <InfrastructureTopology />
        </div>
      </Container>
    </Section>
  );
}
