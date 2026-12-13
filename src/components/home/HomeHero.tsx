import { Button } from "@/components/ui/Button";
import { IncidentSurface } from "@/components/surfaces/IncidentSurface";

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
        <div className="hp-hero-grid">
          <div className="hp-hero-copy">
            <span className="hp-eyebrow">
              Autonomous AI infrastructure engineer · AI SRE
            </span>

            <h1 className="hp-h1" id="home-title">
              <span>Investigate failures.</span>{" "}
              <span>Approve production fixes.</span>{" "}
              <span className="dim">Verify recovery.</span>
            </h1>

            <p className="hp-lead">
              Sentrune monitors applications and services running on Linux,
              coordinates specialist AI agents to investigate failures and
              identify likely root causes. Your team authorizes production
              changes; Sentrune verifies recovery.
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

          <div className="hp-hero-console">
            <div className="hp-console-label">
              <span>
                <b>Manager</b> · incident INC-2481
              </span>
              <span>Synthetic</span>
            </div>
            <div className="hp-console-window">
              <h2 className="sr-only">Incident workbench</h2>
              <IncidentSurface />
            </div>
          </div>
        </div>

        <dl className="hp-values">
          {values.map((item, index) => (
            <div className="hp-value" key={item.label}>
              <em aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </em>
              <dt>{item.label}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
