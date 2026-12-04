import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IncidentConsole } from "@/components/product/IncidentConsole";
import { siteConfig } from "@/config/site";

const principles = [
  "Read-only evidence",
  "Human authorization",
  "Verified recovery",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(75%_55%_at_28%_0%,var(--accent-soft),transparent_72%)]"
      />
      <div className="container-x relative pb-14 pt-14 sm:pt-18 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10 xl:gap-16">
          <div className="min-w-0 animate-rise">
            <p className="eyebrow flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="live-dot inline-block size-1.5 rounded-full bg-accent"
              />
              AI infrastructure for Linux
            </p>
            <h1 className="type-display mt-6">
              Your infrastructure deserves more than alerts.
            </h1>
            <p className="lead mt-6 max-w-[36rem]">
              Sentrune detects Linux service failures, investigates probable root
              causes using AI, and helps teams safely execute approved remediation
              with verified recovery.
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
                Explore how it works
              </Button>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-line pt-5">
              {principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3"
                >
                  <Check className="size-3 text-accent" aria-hidden="true" />
                  {principle}
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-3">
              Pilot by invitation · No public signup on this site
            </p>
          </div>

          <div className="min-w-0 animate-rise delay-2">
            <IncidentConsole />
          </div>
        </div>
      </div>
    </section>
  );
}
