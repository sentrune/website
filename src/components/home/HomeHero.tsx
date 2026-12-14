import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/layout/Logo";
import { ManagerWindow } from "@/components/home/ManagerWindow";

export function HomeHero() {
  return (
    <section className="astra-home-hero astra-hero-stage" aria-labelledby="home-title">
      <div className="container-x">
        <div className="astra-hero-watermark" aria-hidden="true">
          <LogoMark />
        </div>
        <div className="astra-hero-copy animate-rise">
          <p className="astra-label">Autonomous AI infrastructure engineer</p>
          <h1 id="home-title" className="astra-display">
            <span>AI investigates. You approve.</span>{" "}
            <span>Sentrune verifies.</span>
          </h1>
          <p className="astra-lead">
            Sentrune monitors Linux services, runs interactive or autonomous AI
            investigations and verifies recovery after dual-approved changes.
          </p>
          <div className="hp-actions">
            <Button href="/product/" size="lg">
              Explore platform <ArrowRight aria-hidden="true" size={16} />
            </Button>
            <Button href="/how-it-works/" size="lg" variant="secondary">
              How it works
            </Button>
          </div>
        </div>
        <figure className="astra-hero-figure animate-rise delay-2">
          <div className="astra-instrument">
            <div className="astra-manager">
              <ManagerWindow />
            </div>
          </div>
          <figcaption className="astra-frame-foot">
            <span className="astra-frame-meta">
              <i aria-hidden="true" />
              Illustrative example · synthetic data · Record <code>INC-2481</code>
            </span>
            <Link href="/product/#workbench">
              Open the product workbench <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
