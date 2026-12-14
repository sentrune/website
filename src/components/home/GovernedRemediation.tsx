import Link from "next/link";
import { ArrowRight, Check, Clock, LockKeyhole } from "lucide-react";
import { surfaceApproval, surfaceIncident } from "@/content/product-surfaces";

export function GovernedRemediation() {
  const { proposal } = surfaceIncident;
  const chain = surfaceApproval.chain.slice(0, 4);

  return (
    <section className="astra-home-section astra-governance" aria-labelledby="governance-title">
      <div className="container-x">
        <div className="astra-gov-intro">
          <p className="astra-label">Governed remediation</p>
          <h2 className="astra-title astra-gov-title" id="governance-title">
            Production changes require your approval.
          </h2>
          <p className="astra-lead">
            A separate reviewer checks each proposed action. Two-person approval
            binds the exact target, scope and time window before Edge can execute.
          </p>
          <Link href="/how-it-works/#stage-approve" className="astra-text-link">
            See the approval boundary <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <figure className="astra-gate astra-gate-climax">
          <figcaption>
            <span>
              <code>{proposal.id}</code> · Approval <code>#{surfaceApproval.id}</code>{" "}
              · as of <time>{proposal.snapshotAt}</time>
            </span>
            <span>Illustrative example · synthetic data</span>
          </figcaption>

          <div className="astra-record-head">
            <strong>Restart {surfaceIncident.service}</strong>
            <span className="astra-badge-warn">
              <Clock size={13} aria-hidden="true" />
              {proposal.state}
            </span>
          </div>

          <dl className="astra-gate-facts">
            <div>
              <dt>Target</dt>
              <dd translate="no">
                <code>{proposal.target}</code>
              </dd>
            </div>
            <div>
              <dt>Action</dt>
              <dd translate="no">
                <code>{proposal.action}</code>
              </dd>
            </div>
            <div>
              <dt>Risk · blast</dt>
              <dd>
                {proposal.risk} · {proposal.blast}
              </dd>
            </div>
            <div>
              <dt>Expires</dt>
              <dd>
                <time>{proposal.expires}</time>
              </dd>
            </div>
            <div>
              <dt>Action hash</dt>
              <dd translate="no">
                <code>sha256:8f3c…a91d</code>
              </dd>
            </div>
            <div>
              <dt>Signed grant</dt>
              <dd>{proposal.grant}</dd>
            </div>
          </dl>

          <div className="astra-chain">
            <span className="astra-chain-label">Separation of duties</span>
            <ol>
              {chain.map((step, index) => (
                <li key={step.actor} data-tone={step.tone}>
                  <span className="astra-chain-step">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <b>{step.actor}</b>
                    <span>{step.detail}</span>
                  </div>
                  <em>
                    {step.tone === "ok" ? <Check size={12} aria-hidden="true" /> : null}
                    {step.state}
                  </em>
                </li>
              ))}
            </ol>
          </div>

          <div className="astra-record-footer astra-gate-footer">
            <span>
              <LockKeyhole size={14} aria-hidden="true" />
              Edge execution blocked until two-person approval is signed for this exact action
            </span>
          </div>
        </figure>
      </div>
    </section>
  );
}
