import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/layout/Logo";
import { publicAvailability } from "@/config/capabilities";
import { siteConfig } from "@/config/site";

const pilotFacts = [
  ["Pilot access", publicAvailability.pilotAccess],
  ["Onboarding", publicAvailability.onboarding],
  ["Investigations", publicAvailability.managedInvestigations],
  ["Commercial billing", publicAvailability.billing],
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
            <p className="eyebrow">Early access pilot</p>
            <h2 className="type-section mt-4 max-w-3xl">
              Your infrastructure. Your decisions. Better evidence.
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Bring one Linux host into an invitation-only pilot workspace with
              the Sentrune team. Review the diagnostic evidence, inspect the
              approval boundary, and verify recovery yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={siteConfig.links.earlyAccess} size="lg">
                Request early access
                <ArrowRight
                  className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button href="/how-it-works/" size="lg" variant="secondary">
                Review the full workflow
              </Button>
            </div>
          </div>

          <aside
            aria-label="Current pilot availability"
            className="min-w-0 border-l-2 border-line-accent pl-6"
          >
            <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-accent">
              Current availability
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
