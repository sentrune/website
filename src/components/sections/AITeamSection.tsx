import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { OrchestrationConsole } from "@/components/product/OrchestrationConsole";
import { aiTeamPrinciples } from "@/content/ai-team";

export function AITeamSection() {
  return (
    <Section id="ai-team" className="border-b border-line">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow">Coordinated AI engineering team</p>
            <h2 className="type-section mt-5 max-w-[24ch]">
              One AI engineer. A team of infrastructure specialists.
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="lead max-w-xl border-t border-line pt-4 lg:border-t-0 lg:pt-0">
              The coordinator reads each incident, decides which operational
              domains are involved and dispatches only the specialists it needs.
              Their evidence returns to one investigation, where a critic can
              challenge the diagnosis before a finding is published.
            </p>
            <Link
              href="/how-it-works/"
              className="mt-4 inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
            >
              See the full workflow
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <dl className="mt-9 grid gap-x-8 border-t border-line sm:grid-cols-3">
          {aiTeamPrinciples.map((principle, index) => (
            <div
              key={principle.label}
              className="min-w-0 border-b border-line py-4 sm:border-b-0 sm:py-5"
            >
              <dt className="flex items-baseline gap-2.5">
                <span className="font-mono text-[0.6875rem] tabular-nums text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
                  {principle.label}
                </span>
              </dt>
              <dd className="copy mt-1.5 max-w-sm text-[0.875rem] leading-[1.55]">
                {principle.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 sm:mt-10">
          <OrchestrationConsole />
        </div>
      </Container>
    </Section>
  );
}
