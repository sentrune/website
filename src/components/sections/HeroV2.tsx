import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroInvestigationCanvas } from "@/components/product/HeroInvestigationCanvas";
import { siteConfig } from "@/config/site";

export function HeroV2() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-base">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(68%_55%_at_50%_0%,var(--accent-soft),transparent_72%)]"
      />

      <div className="container-x relative pb-10 pt-7 sm:pb-12 sm:pt-11 lg:pb-16 lg:pt-14">
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:items-end lg:gap-10">
          <div className="min-w-0 animate-rise">
            <p className="eyebrow flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="live-dot inline-block size-1.5 rounded-full bg-accent"
              />
              AI infrastructure engineer for Linux
            </p>
            <h1 className="type-display mt-3 max-w-[16ch] sm:mt-3.5">
              Your infrastructure deserves more than alerts.
            </h1>
          </div>

          <div className="min-w-0 animate-rise lg:pb-0.5">
            <p className="lead max-w-[34rem]">
              Sentrune investigates Linux service failures with bounded
              diagnostic evidence, separates AI inference from observed facts,
              and keeps production changes behind human approval.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
              <Button href={siteConfig.links.earlyAccess} size="md">
                Request early access
                <ArrowRight
                  className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href="#incident-experience"
                size="md"
                variant="secondary"
              >
                Explore an investigation
                <ArrowDownRight
                  className="size-4 text-ink-3"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-7 animate-rise sm:mt-10 lg:mt-11">
          <HeroInvestigationCanvas />
        </div>
      </div>
    </section>
  );
}
