import { OrchestrationRun } from "@/components/home/OrchestrationRun";
import { coordinatorRunMeta } from "@/content/ai-team";

export function SpecialistSection() {
  return (
    <section
      className="hp-section hp-section--graphite hp-on-dark"
      aria-labelledby="specialists-title"
    >
      <div className="hp-wrap">
        <div className="hp-sec-grid">
          <div className="hp-index">
            <b>02</b>
            Coordination
          </div>
          <div>
            <div className="hp-head">
              <h2 className="hp-h2" id="specialists-title">
                One coordinator. The right specialists for every incident.
              </h2>
              <p className="hp-lead">
                Sentrune routes each incident to the operational specialists it
                needs. They investigate with read-only diagnostic tools and return
                evidence to one coordinator, which synthesizes their findings into
                an evidence-backed diagnosis. Critical-severity diagnoses receive
                an additional critic review.
              </p>
            </div>

            <div className="hp-hero-instrument">
              <div className="hp-inst-label">
                <span>
                  <b>Coordinator run {coordinatorRunMeta.runId}</b> ·{" "}
                  {coordinatorRunMeta.incidentId}
                </span>
                <span>Illustrative example · synthetic data</span>
              </div>
              <div className="hp-instrument">
                <OrchestrationRun />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
