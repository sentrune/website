import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { surfaceIncident, surfaceVerification } from "@/content/product-surfaces";

export function IncidentSection() {
  const result = surfaceVerification.verified;
  return (
    <section className="astra-home-section astra-outcome" aria-labelledby="incident-title">
      <div className="container-x astra-outcome-grid">
        <div className="astra-home-heading">
          <p className="astra-label">From evidence to outcome</p>
          <h2 className="astra-title" id="incident-title">See what failed. Know when it’s back.</h2>
          <p className="astra-lead">The investigation cites the probes behind its diagnosis. After an approved fix, fresh service, listener and HTTP checks establish whether recovery holds.</p>
          <Link href="/how-it-works/" className="astra-text-link">Follow incident INC-2481 <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure className="astra-outcome-record">
          <figcaption><code>{surfaceIncident.displayId}</code><span>Illustrative example · synthetic data</span></figcaption>
          <div className="astra-record-head">
            <strong>{surfaceIncident.service}</strong>
            <span><CircleCheck size={15} aria-hidden="true" /> Recovery verified</span>
          </div>
          <dl className="astra-record-fields">
            <div><dt>Host</dt><dd><code>{surfaceIncident.host}</code></dd></div>
            <div><dt>AI hypothesis</dt><dd>{surfaceIncident.diagnosis.title}</dd></div>
            <div><dt>Action</dt><dd>Approved restart · <code>{surfaceIncident.proposal.id}</code></dd></div>
          </dl>
          <table className="astra-delta">
            <caption className="sr-only">Observed state before and after the approved restart</caption>
            <thead><tr><th>Probe</th><th>Before</th><th>Verified</th></tr></thead>
            <tbody>
              {result.checks.slice(0, 3).map(([name, value], index) => (
                <tr key={name}><th scope="row">{name}</th><td>{["failed", "unbound", "502"][index]}</td><td>{value}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="astra-record-footer">
            <span>{result.passes.length} of 5 passes · 120 s</span>
            <time>{result.completedAt}</time>
          </div>
        </figure>
      </div>
    </section>
  );
}
