import { useId } from "react";
import { ArrowRight, ShieldCheck, Terminal } from "lucide-react";
import { SurfaceShell } from "./SurfaceShell";
import { surfaceIncident } from "@/content/product-surfaces";

export function IncidentSurface({ className }: { className?: string }) {
  const id = useId();
  const incident = surfaceIncident;

  return (
    <SurfaceShell
      active="incidents"
      crumbs={["Operations", "Incidents", `#${incident.id}`]}
      className={className}
      caption="Illustrative Manager incident view. Evidence, proposal and approval state are synthetic; no live customer telemetry."
    >
      <div className="sf-inc-head">
        <div className="sf-inc-meta">
          <span className="sf-status crit">{incident.severity}</span>
          <span className="sf-status">{incident.status}</span>
          <span className="sf-id">
            #{incident.id} · {incident.service}
          </span>
        </div>
        <h3>{incident.title}</h3>
        <div className="sf-inc-sub">
          <span>
            Server <b>{incident.host}</b>
          </span>
          <span>
            Fired <b>{incident.firedAt}</b>
          </span>
          <span>
            Occurrences <b>{incident.occurrences}</b>
          </span>
          <span>
            Workspace <b>{incident.workspace}</b>
          </span>
          <span>
            Edge <b>outbound TLS</b>
          </span>
        </div>
      </div>

      <ol className="sf-journey" aria-label="Incident stages">
        {incident.journey.map(([number, label, status, state]) => (
          <li key={label} data-state={state || "todo"}>
            <em>{number}</em>
            <b>{label}</b>
            <span>{status}</span>
          </li>
        ))}
      </ol>

      <div className="sf-inc-grid">
        <div className="sf-inc-main">
          <section className="sf-panel sf-diagnosis" aria-labelledby={`${id}-sf-diagnosis-title`}>
            <div className="sf-panel-head">
              <span className="sf-kicker">
                <SparkMark /> {incident.diagnosis.label}
              </span>
              <span className="sf-confidence">
                confidence {incident.diagnosis.confidence}
              </span>
            </div>
            <h4 id={`${id}-sf-diagnosis-title`}>{incident.diagnosis.title}</h4>
            <p>{incident.diagnosis.summary}</p>
            <div className="sf-cite-row">
              <span className="sf-cite">{incident.diagnosis.citation}</span>
              <span className="sf-caution">{incident.diagnosis.caution}</span>
            </div>
          </section>

          <section className="sf-panel" aria-labelledby={`${id}-sf-evidence-title`}>
            <div className="sf-panel-head">
              <h4 id={`${id}-sf-evidence-title`}>
                <Terminal className="sf-ico" aria-hidden="true" />
                Evidence bundle
              </h4>
              <span className="sf-mono-note">6 read-only probes · capped output</span>
            </div>
            <ol className="sf-evidence">
              {incident.evidence.map((row) => (
                <li key={row.id} data-tone={row.tone}>
                  <span className="sf-ev-id">{row.id}</span>
                  <span className="sf-ev-body">
                    <code>{row.probe}</code>
                    <span>{row.output}</span>
                  </span>
                  <time>{row.at}</time>
                </li>
              ))}
            </ol>
          </section>

          <section className="sf-panel" aria-labelledby={`${id}-sf-timeline-title`}>
            <div className="sf-panel-head">
              <h4 id={`${id}-sf-timeline-title`}>Recorded timeline</h4>
              <span className="sf-mono-note">14:31:52 → 14:32:12 UTC</span>
            </div>
            <ol className="sf-timeline">
              {incident.timeline.map(([at, label, detail, tone]) => (
                <li key={at} data-tone={tone}>
                  <time>{at}</time>
                  <span className="sf-tl-dot" aria-hidden="true" />
                  <b>{label}</b>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="sf-inc-aside" aria-label="Incident facts and proposal">
          <section className="sf-panel" aria-labelledby={`${id}-sf-facts-title`}>
            <h4 id={`${id}-sf-facts-title`} className="sf-aside-title">
              Incident facts
            </h4>
            <dl className="sf-facts">
              {incident.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="sf-panel sf-proposal" aria-labelledby={`${id}-sf-proposal-title`}>
            <div className="sf-panel-head">
              <h4 id={`${id}-sf-proposal-title`}>Proposal {incident.proposal.id}</h4>
              <span className="sf-status warn">Pending</span>
            </div>
            <dl className="sf-facts">
              <div>
                <dt>Action</dt>
                <dd className="sf-code">{incident.proposal.action}</dd>
              </div>
              <div>
                <dt>Target</dt>
                <dd>{incident.proposal.target}</dd>
              </div>
              <div>
                <dt>Risk · blast radius</dt>
                <dd>
                  {incident.proposal.risk} · {incident.proposal.blast}
                </dd>
              </div>
              <div>
                <dt>Grant expires</dt>
                <dd>{incident.proposal.expires}</dd>
              </div>
            </dl>
            <div className="sf-await">
              <ShieldCheck aria-hidden="true" />
              <span>
                <b>{incident.proposal.state}</b>
                <em>{incident.proposal.grant}. Execution is not dispatched.</em>
              </span>
            </div>
            <p className="sf-panel-foot">
              <ArrowRight aria-hidden="true" />
              A model recommendation is never authorization to act.
            </p>
          </section>

          <div className="sf-human-note">
            <span>Human gate</span>
            <b>The proposer cannot approve this change.</b>
            <p>
              A separate reviewer checked scope and blast radius. A Workspace
              Admin must still sign one action and one window.
            </p>
          </div>
        </aside>
      </div>
    </SurfaceShell>
  );
}

function SparkMark() {
  return <span className="sf-spark" aria-hidden="true" />;
}
