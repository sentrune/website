"use client";

import { useState } from "react";
import { ArrowRight, Check, LockKeyhole, ShieldCheck } from "lucide-react";
import Link from "next/link";

const conditions = [
  ["First admin only", "A second, distinct Workspace Admin must independently sign the same proposal. The proposer cannot be either signer."],
  ["Both admins", "The signatures, target, proposal hash and time window match. Manager can dispatch the request; Edge still applies local policy before the action can run."],
  ["Target changed", "The signed proposal covers web-01. Changing the target to web-02 invalidates this authorization. Create a new proposal and collect new approvals."],
  ["Window expired", "The approvals match, but the approved window has closed. Dispatch is refused. The governed approval flow records this decision for review."],
] as const;

export function Authorization() {
  const [state, choose] = useState(0);
  const valid = state === 1;
  const target = state === 2 ? "web-02" : "web-01";
  return (
    <section id="authorization" className="security-authorization" aria-labelledby="authorization-title">
      <div className="wrap security-section security-authorization-layout">
        <div className="security-authorization-copy"><h2 id="authorization-title">What makes an approval valid?</h2><p>A remediation, restore, deploy or runbook action requires at least two distinct human Workspace Admins. Other approval-inbox actions follow their configured policy, with at least one eligible human approver. The proposer cannot sign.</p><p>Signing records an authenticated human decision on a specific proposal, target and time window. Manager authenticates the bound authorization sent to Edge. Change a condition in this restart example to see the dispatch decision.</p><Link className="inline" href="/docs/operations/authorization/">Read the authorization rules <ArrowRight size={18} aria-hidden="true" /></Link><div className="security-additional-refusals"><strong>Also refused before dispatch</strong><ul><li>Proposal-hash mismatch</li><li>Invalid or ineligible signers</li><li>Rejected or unapproved proposal</li></ul><span>The governed approval flow records decisions for review. Check the recorded outcome and any audit gaps.</span></div></div>
        <div className="security-approval-demo">
          <div className="security-demo-title"><strong>Restart proposal</strong><code>orders.service</code></div>
          <div role="group" aria-label="Choose an approval condition" className="security-conditions">{conditions.map(([label], index) => (<button key={label} type="button" onClick={() => choose(index)} aria-pressed={index === state}>{label}{index === state && <Check size={15} aria-hidden="true" />}</button>))}</div>
          <div aria-live="polite" aria-atomic="true" className="security-decision">
            <dl className="security-approval-ledger"><div><dt>Action</dt><dd>Restart orders.service</dd></div><div><dt>Approved target</dt><dd><code>web-01</code></dd></div><div data-mismatch={state === 2}><dt>Requested target</dt><dd><code>{target}</code>{state === 2 && <span>Mismatch</span>}</dd></div><div><dt>Proposal hash</dt><dd>Matches signed proposal</dd></div><div data-pending={state === 0}><dt>Distinct admin signers</dt><dd>{state === 0 ? "1 of 2" : "2 of 2"}</dd></div><div data-mismatch={state === 3}><dt>Approved window</dt><dd>{state === 3 ? "Expired" : "Open"}</dd></div></dl>
            <div className="security-verdict" data-allowed={valid}>{valid ? <ShieldCheck size={22} aria-hidden="true" /> : <LockKeyhole size={22} aria-hidden="true" />}<strong>{valid ? "Ready for Edge policy checks" : "Dispatch blocked"}</strong></div>
            <p className="security-verdict-reason">{conditions[state][1]}</p>
          </div>
          <div className="security-demo-caption">Illustrative example · synthetic data · local decisions only</div>
        </div>
      </div>
    </section>
  );
}
