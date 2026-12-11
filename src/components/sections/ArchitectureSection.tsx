import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ArchitectureDiagram } from "@/components/product/ArchitectureDiagram";

const responsibilities = [
  {
    index: "01",
    name: "Manager",
    role: "Control plane",
    description:
      "Manages workspaces, investigations, policies, approvals and audit records without direct shell access to your servers.",
  },
  {
    index: "02",
    name: "Frontier",
    role: "Tunnel broker",
    description:
      "Connects Sentrune and your Linux agents through secure outbound connections. No inbound agent port is required.",
  },
  {
    index: "03",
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
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow">Infrastructure architecture</p>
            <h2 className="type-section mt-5 max-w-[18ch]">
              Customer-owned hosts, outbound-only control.
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="lead max-w-xl border-t border-line pt-4 lg:border-t-0 lg:pt-0">
              Your applications and services stay on your Linux servers.
              Sentrune&apos;s Edge agent collects diagnostic evidence and executes
              supported actions only after authorization.
            </p>
            <Link
              href="/product/"
              className="mt-4 inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
            >
              Explore the architecture
            </Link>
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <ArchitectureDiagram />
        </div>

        <div className="mt-10 grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
          <p className="mono-label lg:col-span-3 lg:pt-4">
            Component responsibilities
          </p>
          <dl className="min-w-0 lg:col-span-9">
            {responsibilities.map((item) => (
              <div
                key={item.name}
                className="grid gap-1.5 border-b border-line py-5 md:grid-cols-[8rem_9rem_minmax(0,1fr)] md:items-baseline md:gap-5 md:py-6"
              >
                <dt className="text-[1.125rem] font-semibold tracking-[-0.018em] text-ink">
                  <span
                    aria-hidden="true"
                    className="mr-3 hidden font-mono text-[0.75rem] font-normal tabular-nums text-ink-3 md:inline"
                  >
                    {item.index}
                  </span>
                  {item.name}
                </dt>
                <dd className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-3 md:pt-0.5">
                  {item.role}
                </dd>
                <dd className="copy mt-1 max-w-2xl md:mt-0">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
