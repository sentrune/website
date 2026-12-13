import Link from "next/link";
import { ArrowRight, PanelsTopLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ManagerWindow } from "@/components/home/ManagerWindow";

export function HomeHero() {
  return (
    <section className="astra-home-hero" aria-labelledby="home-title">
      <div className="container-x">
        <div className="astra-hero-copy">
          <p className="astra-label">Autonomous AI infrastructure engineer · AI SRE</p>
          <h1 id="home-title" className="astra-display">
            <span>Investigate failures.</span> <span>Approve production fixes.</span> <span>Verify recovery.</span>
          </h1>
          <div className="astra-hero-intro">
            <p className="astra-lead">
              Sentrune monitors applications and services running on Linux,
              coordinates specialist AI agents to investigate failures and
              identify likely root causes. Your team authorizes production
              changes. Sentrune verifies recovery.
            </p>
            <div className="hp-actions">
              <Button href="/product/" size="lg">
                Explore the platform <ArrowRight aria-hidden="true" size={16} />
              </Button>
              <Button href="/how-it-works/" size="lg" variant="secondary">
                See how it works
              </Button>
            </div>
          </div>
        </div>
        <figure className="astra-hero-frame">
          <figcaption>
            <span><PanelsTopLeft size={15} aria-hidden="true" /> Manager incident workspace</span>
            <span>Illustrative example · synthetic data</span>
          </figcaption>
          <div className="astra-manager"><ManagerWindow /></div>
        </figure>
        <div className="astra-frame-foot">
          <span>Investigation record <code>INC-2481</code></span>
          <Link href="/product/#workbench">Open the product workbench <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
