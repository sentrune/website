import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/layout/Logo";
import { siteConfig } from "@/config/site";

export function HomeFinalCTA() {
  return (
    <section className="section relative overflow-hidden border-t border-line bg-base-sunken">
      <LogoMark className="pointer-events-none absolute -right-16 top-1/2 hidden h-[26rem] w-[24rem] -translate-y-1/2 opacity-[0.04] lg:block" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="min-w-0 lg:col-span-9">
            <p className="eyebrow">Evaluate Sentrune</p>
            <h2 className="type-display mt-5 max-w-[18ch]">
              Start with one Linux host.
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Point Sentrune at a host you control and walk through a service
              incident: the evidence it collects, the cause it proposes, the
              approval your team gives, and the recovery it verifies.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={siteConfig.links.earlyAccess} size="lg">
                Request early access
              </Button>
              <a
                href="/how-it-works/"
                className="inline-flex items-center font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-accent transition-colors duration-[var(--dur-fast)] hover:text-accent-strong"
              >
                See how Sentrune works
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-3">
          <span>Sentrune · autonomous AI infrastructure engineer</span>
          <span>AI SRE for Linux applications and services</span>
        </div>
      </Container>
    </section>
  );
}
