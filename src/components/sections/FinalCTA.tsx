import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/layout/Logo";
import { siteConfig } from "@/config/site";

type FinalCTAProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function FinalCTA({
  eyebrow = "Early access",
  title = "Give your team an engineer that keeps the thread.",
  description = "Bring one Linux host into a pilot workspace. See the evidence, review the proposal, authorize the action and verify the result yourself.",
  secondaryHref = "/how-it-works/",
  secondaryLabel = "Review the workflow",
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50"
      />
      <LogoMark
        className="pointer-events-none absolute -right-16 top-1/2 hidden h-[26rem] w-[24rem] -translate-y-1/2 text-accent opacity-[0.045] lg:block"
      />
      <div className="container-x relative py-20 lg:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="type-section mt-4">{title}</h2>
          <p className="lead mt-5 max-w-2xl">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={siteConfig.links.earlyAccess} size="lg">
              Request early access
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href={secondaryHref} size="lg" variant="secondary">
              {secondaryLabel}
            </Button>
          </div>
          <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3">
            Pilot access is opening in stages. This site does not accept public signups.
          </p>
        </div>
      </div>
    </section>
  );
}
