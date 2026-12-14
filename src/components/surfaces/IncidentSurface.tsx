import { useId } from "react";
import { ShieldCheck, Terminal } from "lucide-react";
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
        {incident.journey.map(([number, label, status, state]) => {
          const stepState = state || "todo";
          const showStatus = stepState === "current" || status.startsWith("blocked");
          return (
            <li
              key={label}
              data-state={stepState}
              title={`${number} ${label} — ${status}`}
            >
              <span className="sf-journey-node">
                <b>{label}</b>
                {showStatus ? (
                  <span className="sf-journey-status">{status}</span>
                ) : (
                  <em className="sr-only">
                    {number}, {status}
                  </em>
                )}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="sf-inc-grid">
        <div className="sf-inc-main">
          <section className="sf-panel sf-diagnosis" aria-labelledby={`${id}-sf-diagnosis-title`}>
            <div className="sf-panel-head">
              <span className="sf-kicker">
                {incident.diagnosis.label}
              </span>
              <span className="sf-confidence">
                Confidence {Math.round(incident.diagnosis.confidence * 100)}%
              </span>
            </div>
            <h4 id={`${id}-sf-diagnosis-title`}>{incident.diagnosis.title}</h4>
            <p>{incident.diagnosis.summary}</p>
            <div className="sf-cite-row">
              <span className="sf-cite">{incident.diagnosis.citation}</span>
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
              {incident.evidence.filter((row) => row.tone !== "ok").map(renderProbe)}
            </ol>
            <details>
              <summary>Configuration, certificate and disk checks</summary>
              <ol className="sf-evidence">
                {incident.evidence.filter((row) => row.tone === "ok").map(renderProbe)}
              </ol>
            </details>
          </section>

          <details className="sf-panel">
            <summary>Recorded timeline · {incident.timeline.length} events</summary>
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
          </details>
        </div>

        <div className="sf-inc-aside">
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
                <dt>Proposal expires</dt>
                <dd>{incident.proposal.expires}</dd>
              </div>
            </dl>
            <div className="sf-await">
              <ShieldCheck aria-hidden="true" />
              <span>
                <b>{incident.proposal.state}</b>
                <em>Reviewer checked scope and risk. Edge is blocked until two distinct Workspace Admins sign this action.</em>
              </span>
            </div>
          </section>

          <details className="sf-panel">
            <summary>Incident facts</summary>
            <dl className="sf-facts">
              {incident.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </SurfaceShell>
  );
}

function renderProbe(row: typeof surfaceIncident.evidence[number]) {
  return (
    <li key={row.id} data-tone={row.tone}>
      <span className="sf-ev-id">{row.id}</span>
      <span className="sf-ev-body">
        <code>{row.probe}</code>
        <span>{row.output}</span>
      </span>
      <time>{row.at}</time>
    </li>
  );
}
