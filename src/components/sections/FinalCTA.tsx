import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/layout/Logo";
import { siteConfig } from "@/config/site";

type FinalCTAProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function FinalCTA({
  eyebrow = "Early access",
  title = "Give your team an engineer that keeps the thread.",
  description = "Bring one Linux host into a pilot workspace. See the evidence, review the proposal, authorize the action and verify the result yourself.",
  primaryHref = siteConfig.links.earlyAccess,
  primaryLabel = "Request early access",
  secondaryHref = "/how-it-works/",
  secondaryLabel = "Review the workflow",
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-base">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-45"
      />
      <LogoMark
        className="pointer-events-none absolute -right-16 top-1/2 hidden h-[26rem] w-[24rem] -translate-y-1/2 text-accent opacity-[0.045] lg:block"
      />
      <div className="container-x relative py-16 lg:py-22">
        <div className="max-w-3xl">
          <p className="astra-label">{eyebrow}</p>
          <h2 className="type-section mt-4">{title}</h2>
          <p className="lead mt-5 max-w-2xl">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href={secondaryHref} size="lg" variant="secondary">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
