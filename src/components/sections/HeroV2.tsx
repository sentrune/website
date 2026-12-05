import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroInvestigationCanvas } from "@/components/product/HeroInvestigationCanvas";
import { siteConfig } from "@/config/site";

export function HeroV2() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-base">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(70%_55%_at_50%_0%,var(--accent-soft),transparent_72%)]"
      />

      <div className="container-x relative pb-12 pt-8 sm:pt-10 lg:pb-16 lg:pt-12">
        {/* Balanced asymmetric editorial header: clean 2-line display title + single-row CTA pair */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-10">
          <div className="min-w-0 animate-rise">
            <p className="eyebrow flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="live-dot inline-block size-1.5 rounded-full bg-accent"
              />
              AI infrastructure engineer for Linux
            </p>
            <h1 className="type-display mt-3.5 max-w-[16ch]">
              Your infrastructure deserves more than alerts.
            </h1>
          </div>

          <div className="min-w-0 animate-rise delay-1 lg:pb-0.5">
            <p className="lead max-w-[33rem]">
              Sentrune investigates Linux service failures using diagnostic
              evidence and AI, helps teams authorize safe remediation, and
              verifies recovery.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button href={siteConfig.links.earlyAccess} size="md">
                Request early access
                <ArrowRight
                  className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button href="#incident-experience" size="md" variant="secondary">
                Explore an investigation
                <ArrowDownRight className="size-4 text-ink-3" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        {/* Full-stage signature product experience */}
        <div className="mt-7 animate-rise delay-2 sm:mt-8 lg:mt-9">
          <HeroInvestigationCanvas />
        </div>
      </div>
    </section>
  );
}
