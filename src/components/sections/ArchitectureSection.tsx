import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ArchitectureDiagram } from "@/components/product/ArchitectureDiagram";

const layers = [
  {
    index: "01",
    name: "Manager",
    role: "Control plane",
    line: "Identity, workspace policy, approvals and audit. Never opens a shell on your hosts.",
  },
  {
    index: "02",
    name: "Frontier",
    role: "Tunnel broker",
    line: "Authenticated outbound TLS sessions. No inbound agent port is required.",
  },
  {
    index: "03",
    name: "Edge",
    role: "Linux agent",
    line: "Bounded read-only probes on your host; executes only an approved action.",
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

        <div className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-3">
          {layers.map((layer) => (
            <div
              key={layer.name}
              className="min-w-0 border-b border-line py-4 last:border-b-0 sm:border-b-0"
            >
              <p className="mono-label">
                {layer.index} · {layer.role}
              </p>
              <p className="mt-1 text-[1.0625rem] font-semibold tracking-[-0.014em] text-ink">
                {layer.name}
              </p>
              <p className="mt-1 max-w-xs text-[0.875rem] leading-[1.5] text-ink-2">
                {layer.line}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
