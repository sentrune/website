import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkflowStepper } from "@/components/product/WorkflowStepper";

const legend = [
  { label: "Observed", tone: "bg-info" },
  { label: "Inferred", tone: "bg-warn" },
  { label: "Authorized", tone: "bg-accent" },
  { label: "Verified", tone: "bg-ok" },
];

export function WorkflowStory() {
  return (
    <Section id="workflow" className="border-b border-line">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            eyebrow="The loop"
            title="From a failing check to verified recovery."
            description="Seven stages, each with a clear trust boundary. Walk through a synthetic incident and see exactly what is observed, what is inferred, and what a human authorizes."
          />
          <ul className="flex flex-wrap gap-x-4 gap-y-2 lg:pb-1">
            {legend.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink-3"
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${item.tone}`}
                />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <WorkflowStepper />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.75rem] text-ink-3">
            Illustrative walkthrough with synthetic data. The stage names mirror the
            incident record in the product.
          </p>
          <Link
            href="/how-it-works/"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent transition-colors hover:text-accent-strong"
          >
            Read the technical walkthrough
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
