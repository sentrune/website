import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/layout/Logo";
import { publicAvailability } from "@/config/capabilities";
import { siteConfig } from "@/config/site";

const pilotFacts = [
  ["Access", publicAvailability.pilotAccess],
  ["Evaluation", publicAvailability.pilotEvaluation],
  ["Setup", publicAvailability.onboarding],
  ["Initial scope", publicAvailability.pilotScope],
] as const;

export function HomeFinalCTA() {
  return (
    <section className="section relative border-t border-line bg-base-sunken">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 sm:mb-10 sm:pb-5">
          <div className="flex items-center gap-2">
            <LogoMark className="size-5" />
            <span className="text-[0.9375rem] font-[580] tracking-[-0.02em] text-ink">
              Sentrune
            </span>
          </div>
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.09em] text-ink-3">
            Autonomous AI Infrastructure Engineer
          </p>
        </div>

        <div className="grid gap-9 sm:gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-ink-3">
              Evaluate Sentrune
            </p>
            <h2 className="type-section mt-4 max-w-3xl">
              Explore Sentrune with one Linux host.
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Start with a guided, non-production pilot. Review a Linux service
              incident, explore the AI investigation and see how proposed
              changes and recovery checks are handled.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={siteConfig.links.earlyAccess} size="lg">
                Request pilot access
                <ArrowRight
                  className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button href="/how-it-works/" size="lg" variant="secondary">
                See how Sentrune works
              </Button>
            </div>
          </div>

          <aside
            aria-label="Pilot summary"
            className="min-w-0 border-t border-line pt-5"
          >
            <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink-3">
              Pilot summary
            </p>
            <dl className="mt-4 space-y-3 text-[0.9375rem]">
              {pilotFacts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-line pb-2.5 last:border-b-0 last:pb-0"
                >
                  <dt className="text-ink-3">{label}</dt>
                  <dd className="font-mono text-[0.8125rem] font-medium text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
