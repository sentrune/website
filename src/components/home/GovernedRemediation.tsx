import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { surfaceIncident } from "@/content/product-surfaces";

export function GovernedRemediation() {
  const { proposal } = surfaceIncident;
  return (
    <section className="astra-home-section astra-governance" aria-labelledby="governance-title">
      <div className="container-x astra-gov-grid">
        <figure className="astra-gate">
          <figcaption><code>{proposal.id}</code><span>Illustrative example · synthetic data</span></figcaption>
          <div className="astra-record-head">
            <strong>Restart {surfaceIncident.service}</strong>
            <span>{proposal.state}</span>
          </div>
          <dl className="astra-record-fields">
            <div><dt>Host</dt><dd><code>{surfaceIncident.host}</code></dd></div>
            <div><dt>Action</dt><dd><code>{proposal.action}</code></dd></div>
            <div><dt>Reviewer</dt><dd>Scope and risk checked</dd></div>
            <div><dt>Expires</dt><dd><time>{proposal.expires}</time></dd></div>
            <div><dt>Signed grant</dt><dd>Not issued</dd></div>
          </dl>
          <div className="astra-record-footer">
            <span><LockKeyhole size={14} aria-hidden="true" /> Edge execution blocked</span>
          </div>
        </figure>
        <div className="astra-home-heading">
          <p className="astra-label">Governed remediation</p>
          <h2 className="astra-title" id="governance-title">Production changes require your approval.</h2>
          <p className="astra-lead">A separate reviewer checks each proposed action. Your team authorizes the exact target, scope and time window before Edge can execute.</p>
          <Link href="/how-it-works/#stage-approve" className="astra-text-link">See the approval boundary <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
