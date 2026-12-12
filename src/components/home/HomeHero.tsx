import { Button } from "@/components/ui/Button";
import { ManagerWindow } from "@/components/home/ManagerWindow";

const values = [
  {
    label: "Where it runs",
    detail: "Your Linux hosts. Your workloads stay in your infrastructure.",
  },
  {
    label: "How it investigates",
    detail: "Read-only diagnostics and coordinated specialist investigation.",
  },
  {
    label: "Who controls changes",
    detail: "Your team authorizes every production change.",
  },
  {
    label: "How recovery is confirmed",
    detail: "Fresh health checks verify recovery after execution.",
  },
] as const;

export function HomeHero() {
  return (
    <section className="hp-hero" aria-labelledby="home-title">
      <div className="hp-wrap">
        <span className="hp-eyebrow">
          Autonomous AI infrastructure engineer · AI SRE
        </span>

        <h1 className="hp-h1" id="home-title">
          <span>Investigate failures.</span>
          <span>Approve production fixes.</span>
          <span className="dim">Verify recovery.</span>
        </h1>

        <div className="hp-hero-row">
          <p className="hp-lead">
            Sentrune monitors applications and services running on Linux,
            coordinates specialist AI agents to investigate failures and identify
            likely root causes. Your team authorizes production changes; Sentrune
            verifies recovery.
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

        <dl className="hp-values">
          {values.map((item) => (
            <div className="hp-value" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="hp-hero-instrument">
          <div className="hp-inst-label">
            <span>
              <b>Manager</b> · Incident workbench
            </span>
            <span>Illustrative example · synthetic data · state 14:32:12 UTC</span>
          </div>
          <div className="hp-instrument">
            <ManagerWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
