import { Button } from "@/components/ui/Button";

export function HomeCTA() {
  return (
    <section className="hp-cta hp-on-dark" aria-labelledby="home-cta-title">
      <div className="hp-wrap">
        <span className="hp-eyebrow">AI infrastructure engineering</span>
        <h2 id="home-cta-title">
          Give your infrastructure an AI engineering team.
        </h2>
        <p>
          Investigate service failures with specialist AI agents, keep production
          changes under your control and verify recovery with fresh evidence.
        </p>
        <div className="hp-actions">
          <Button href="/product/" size="lg">
            Explore the platform
          </Button>
          <Button href="/how-it-works/" size="lg" variant="secondary">
            See how it works
          </Button>
        </div>
      </div>
    </section>
  );
}
