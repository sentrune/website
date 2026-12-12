import { IncidentExplorer } from "@/components/home/IncidentExplorer";

export function IncidentSection() {
  return (
    <section className="hp-section" aria-labelledby="incident-title">
      <div className="hp-wrap">
        <div className="hp-sec-grid">
          <div className="hp-index">
            <b>03</b>
            Investigation
          </div>
          <div>
            <div className="hp-head">
              <h2 className="hp-h2" id="incident-title">
                From a failing service to a verified recovery.
              </h2>
              <p className="hp-lead">
                Follow one application incident as Edge collects diagnostic
                evidence, specialist agents investigate the cause, your team
                authorizes a scoped fix and fresh checks confirm recovery.
              </p>
            </div>

            <div className="hp-inst-label" style={{ marginTop: 28 }}>
              <span>
                <b>INC-2481</b> · 14:31:52 → 14:36:14 UTC
              </span>
              <span>Illustrative case · synthetic data</span>
            </div>
            <IncidentExplorer />
          </div>
        </div>
      </div>
    </section>
  );
}
