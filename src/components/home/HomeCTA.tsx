import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";

export function HomeCTA() {
  return (
    <section className="astra-home-cta astra-hero-stage" aria-labelledby="home-cta-title">
      <div className="container-x">
        <div className="astra-home-cta-inner">
          <LogoMark />
          <h2 className="astra-title" id="home-cta-title">
            Explore Sentrune through an incident.
          </h2>
          <p className="astra-lead">
            Inspect the synthetic incident, authorization envelope and verification
            outcomes in the interactive workbench, or request guided pilot access.
          </p>
          <div className="astra-cta-actions">
            <Button href="/early-access/" size="lg">
              Request pilot access <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href="/product/#workbench" size="lg" variant="secondary">
              Walk the incident demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
