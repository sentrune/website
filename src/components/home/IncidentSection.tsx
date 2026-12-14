import Link from "next/link";
import { ArrowRight, Check, CircleCheck, ShieldCheck } from "lucide-react";
import { surfaceIncident, surfaceVerification } from "@/content/product-surfaces";

export function IncidentSection() {
  const result = surfaceVerification.verified;
  const auditTail = result.audit.slice(2);

  return (
    <section className="astra-home-section astra-outcome" aria-labelledby="incident-title">
      <div className="container-x">
        <div className="astra-split-head">
          <div className="astra-home-heading">
            <p className="astra-label">From evidence to outcome</p>
            <h2 className="astra-title" id="incident-title">
              See what failed. Know when it’s back.
            </h2>
          </div>
          <div className="astra-split-intro">
            <p className="astra-lead">
              The investigation cites the probes behind its diagnosis. After an
              approved fix, fresh service, listener and HTTP checks establish
              whether recovery holds across a 120-second window.
            </p>
            <Link href="/how-it-works/" className="astra-text-link">
              Follow incident INC-2481 <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="astra-outcome-record">
          <figcaption>
            <span>
              <code>{surfaceIncident.displayId}</code> · Verification{" "}
              <code>{result.id}</code> · <code>{surfaceIncident.service}</code> on{" "}
              <code>{surfaceIncident.host}</code>
            </span>
            <span>Illustrative example · synthetic data</span>
          </figcaption>

          <div className="astra-outcome-bar">
            <div className="astra-outcome-status">
              <span className="astra-badge-ok">
                <CircleCheck size={14} aria-hidden="true" />
                {result.state}
              </span>
              <span className="astra-outcome-meta">
                {result.passes.length} of 5 passes · 120-second observation window
              </span>
            </div>
            <div className="astra-outcome-meta">
              Action <code>{surfaceIncident.proposal.id}</code> · Completed{" "}
              <time>{result.completedAt}</time>
            </div>
          </div>

          <div className="astra-outcome-body">
            <div className="astra-outcome-probes">
              <div className="astra-pass-row" aria-label="Timed verification passes">
                {result.passes.map(([num, at, , http]) => {
                  const msMatch = /(\d+)\s*ms/.exec(http);
                  const ms = msMatch ? Number(msMatch[1]) : 40;
                  const pct = Math.min(100, Math.max(24, Math.round((ms / 50) * 100)));
                  return (
                    <div className="astra-pass-cell" key={num}>
                      <em>
                        <Check size={11} aria-hidden="true" /> Pass {num}
                      </em>
                      <b translate="no">{http}</b>
                      <span className="astra-pass-bar" aria-hidden="true">
                        <i style={{ width: `${pct}%` }} />
                      </span>
                      <time>{at}</time>
                    </div>
                  );
                })}
              </div>

              <table className="astra-delta">
                <caption className="sr-only">
                  Observed state before and after the approved restart
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Observed probe</th>
                    <th scope="col">Before action</th>
                    <th scope="col">After verification</th>
                  </tr>
                </thead>
                <tbody>
                  {result.checks.slice(0, 3).map(([name, value], index) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td translate="no">{["failed", "unbound", "502"][index]}</td>
                      <td translate="no">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="astra-outcome-audit">
              <div className="astra-verifier-note">
                <ShieldCheck size={16} aria-hidden="true" />
                <div>
                  <strong>{result.closure.title}</strong>
                  <p>{result.closure.detail}</p>
                </div>
              </div>

              <div className="astra-audit-mini">
                <span className="astra-chain-label">Hash-chained audit record</span>
                <ol>
                  {auditTail.map(([id, action, actor, at, hash]) => (
                    <li key={id}>
                      <code>#{id}</code>
                      <span>{action}</span>
                      <em>{actor}</em>
                      <time>{at}</time>
                      <code>{hash}</code>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
