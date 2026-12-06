import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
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
    <section className="relative overflow-hidden bg-base">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[22rem] bg-[radial-gradient(65%_65%_at_18%_100%,var(--accent-soft),transparent_72%)]"
      />
      <LogoMark className="pointer-events-none absolute -right-12 top-1/2 hidden h-[24rem] w-[22rem] -translate-y-1/2 opacity-[0.05] lg:block" />

      <div className="container-x relative py-12 sm:py-16 lg:py-22">
        <div className="grid gap-9 sm:gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">Evaluate Sentrune</p>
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
            className="min-w-0 border-l-2 border-line-accent pl-6"
          >
            <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-accent">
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
      </div>
    </section>
  );
}
