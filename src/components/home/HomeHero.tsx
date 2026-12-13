import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ManagerWindow } from "@/components/home/ManagerWindow";

export function HomeHero() {
  return (
    <section className="astra-home-hero" aria-labelledby="home-title">
      <div className="container-x">
        <div className="astra-hero-copy">
          <p className="astra-label">Autonomous AI infrastructure engineer</p>
          <h1 id="home-title" className="astra-display">
            <span>AI investigates. You approve.</span>{" "}
            <span>Sentrune verifies.</span>
          </h1>
          <div className="astra-hero-intro">
            <p className="astra-lead">
              Sentrune monitors applications and services on your Linux servers.
              It investigates failures, recommends evidence-backed fixes
              and verifies recovery after approved changes.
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
        </div>
        <figure className="astra-hero-figure">
          <div className="astra-manager">
            <ManagerWindow />
          </div>
          <figcaption className="astra-frame-foot">
            <span>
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
