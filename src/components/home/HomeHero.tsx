import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ManagerWindow } from "@/components/home/ManagerWindow";

export function HomeHero() {
  return (
    <section className="astra-home-hero astra-hero-stage" aria-labelledby="home-title">
      <div className="container-x">
        <div className="astra-hero-copy animate-rise">
          <p className="astra-label">Autonomous AI infrastructure engineer</p>
          <h1 id="home-title" className="astra-display">
            <span>AI investigates. You approve.</span>{" "}
            <span>Sentrune verifies.</span>
          </h1>
          <p className="astra-lead">
            Sentrune monitors Linux services, runs interactive or autonomous AI
            investigations and verifies recovery after two-person approval.
          </p>
          <div className="hp-actions">
            <Button href="/product/#workbench" size="lg">
              Walk the incident demo <ArrowRight aria-hidden="true" size={16} />
            </Button>
            <Button href="/how-it-works/" size="lg" variant="secondary">
              How it works
            </Button>
          </div>
        </div>
        <figure
          className="astra-hero-figure animate-rise delay-2"
          aria-labelledby="hero-record-caption"
        >
          <div className="astra-manager">
            <ManagerWindow />
          </div>
          <figcaption className="astra-frame-foot">
            <span id="hero-record-caption">
              Illustrative example · synthetic data · Record <code>INC-2481</code>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
