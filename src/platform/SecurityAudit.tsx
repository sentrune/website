"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleHelp, Link2, ShieldAlert } from "lucide-react";

const records = [
  { title: "Proposal", time: "13:04:10", question: "What was proposed?", actor: "AI Engineer", outcome: "Awaiting human decision", detail: "Restart orders.service on web-01. The proposal identifies its exact target and supporting service-state evidence. It grants no authority to act.", fields: [["Target", "web-01 / orders.service"], ["Scope", "One service restart"], ["Authority", "None from model output"]] },
  { title: "Authorization", time: "13:06:03", question: "Who authorized this scope?", actor: "Workspace Admins A + B", outcome: "Required human approvals recorded", detail: "Two distinct human Workspace Admins approve the example remediation. The proposer is separate. Their authenticated decisions cover the scope and validity window; Manager authenticates the bound grant dispatched to Edge.", fields: [["Signers", "Admin A + Admin B"], ["Proposal", "Exact target and proposal hash"], ["Window", "13:06–13:11 UTC"]] },
  { title: "Dispatch", time: "13:06:08", question: "Was this request permitted?", actor: "Manager", outcome: "Authorization validated", detail: "Manager validates the approval before dispatch. Edge also applies the host-side authorization and policy checks. A valid ledger entry never substitutes for valid authorization.", fields: [["Target match", "Confirmed for this proposal"], ["Validity window", "Active at dispatch"], ["Host policy", "Checked by Edge"]] },
  { title: "Receipt", time: "13:06:11", question: "What did execution establish?", actor: "Edge / web-01", outcome: "Command completed · exit 0", detail: "The host reports completion of the authorized action. This receipt records command execution; it does not establish that the application is healthy.", fields: [["Action", "Restart orders.service"], ["Receipt", "Exit 0"], ["Recovery", "Not established by receipt"]] },
  { title: "Recovery", time: "13:06:19", question: "Did the application recover?", actor: "Fresh recovery checks", outcome: "Recovery failed · HTTP 503", detail: "The service is active and its port is listening, but a fresh HTTP check returns 503. Successful execution and an intact audit chain cannot turn this failed check into verified recovery.", fields: [["Service", "Active"], ["Local port", "8080 listening"], ["HTTP check", "503 Service Unavailable"]] },
];
const conditions = ["Original records", "A record changed", "Chaining not configured"];

export function SecurityAudit() {
  const [selected, select] = useState(3);
  const [condition, setCondition] = useState(0);
  const [checked, check] = useState(false);
  const record = records[selected];
  const state = !checked || condition === 2 ? "unknown" : condition === 1 ? "failed" : "healthy";
  const Icon = state === "unknown" ? CircleHelp : state === "failed" ? ShieldAlert : Check;
  const verdict = !checked ? "Integrity not checked" : condition === 2 ? "Integrity cannot be established" : condition === 1 ? "Chain mismatch at record 243" : "Retained chain verified";
  return (
    <figure className="security-ledger" aria-label="Interactive audit evidence example">
      <figcaption><strong>Inspect the operational record</strong><span>Illustrative example · synthetic data</span></figcaption>
      <ol className="security-ledger-sequence" aria-label="Recorded events">
        {records.map((item, index) => <li key={item.title}><button type="button" aria-pressed={selected === index} aria-controls="security-ledger-record" onClick={() => select(index)}><span><code>{241 + index}</code><time>{item.time} UTC</time></span><strong>{item.title}</strong><ArrowRight size={17} aria-hidden="true" /></button></li>)}
      </ol>
      <div id="security-ledger-record" className="security-ledger-record" aria-live="polite" aria-atomic="true">
        <div key={`info-${selected}`} className="security-ledger-swap"><div className="security-ledger-actor"><Link2 size={17} aria-hidden="true" /><span>Recorded by {record.actor}</span></div><h3>{record.question}</h3><p>{record.detail}</p></div>
        <dl key={`fields-${selected}`} className="security-ledger-swap">{record.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}<div data-outcome={selected === 4 ? "failed" : undefined}><dt>Recorded outcome</dt><dd>{record.outcome}</dd></div></dl>
      </div>
      <div className="security-ledger-integrity">
        <div className="security-ledger-test"><strong>A record can be readable without being trustworthy.</strong><p>Change the sample, then inspect its retained chain.</p><div role="group" aria-label="Audit integrity condition">{conditions.map((label, index) => <button type="button" aria-pressed={condition === index} key={label} onClick={() => { setCondition(index); check(false); }}>{label}</button>)}</div><button className="security-ledger-check" type="button" onClick={() => check(true)}>Inspect retained chain <ArrowRight size={16} aria-hidden="true" /></button></div>
        <div className="security-ledger-verdict" data-state={state} aria-live="polite" aria-atomic="true"><Icon size={23} aria-hidden="true" /><div><strong>{verdict}</strong><p>{!checked ? "Choose an example condition and run the check. Record integrity and service recovery are separate assessments." : condition === 2 ? "No chain key is configured in this example. Records may exist, but they carry no chain digest. Unchecked integrity is not a clean result." : condition === 1 ? "The sample dispatch record no longer matches its chain digest. Investigate the discrepancy; do not present this history as verified." : "This sample verifies from retained record 241 through 245. It makes no claim about records outside that range, and it does not establish recovery."}</p></div></div>
      </div>
      <p className="security-ledger-note">Local simulation only. These controls do not query an audit service, alter records or perform cryptographic verification. A valid retained chain does not prove every action emitted a record or that storage is universally durable. Review event coverage, missing records and retention separately.</p>
    </figure>
  );
}
