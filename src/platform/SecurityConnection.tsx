"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, CircleX, Cpu, Fingerprint, KeyRound, LockKeyhole, RefreshCw, ShieldCheck } from "lucide-react";

const stages = [
  {
    name: "Enroll", icon: KeyRound, title: "Give one host its own identity.",
    body: "An authorized administrator creates a short-lived enrollment token for one Edge in one workspace. The host redeems it over certificate-verified HTTPS and receives its credentials.",
    facts: [["Enrollment", "Single use · time limited"], ["Identity", "One Edge · one workspace"], ["Secret delivery", "Issued to the redeeming host"]],
    success: "Enrollment accepted", successDetail: "The example token is consumed. The host receives a fresh access key and secret for its workspace-bound identity.",
    failure: "Enrollment refused", failureDetail: "An expired or previously used token cannot enroll this host. An authorized administrator must issue a new token.",
    host: "Credential received", frontier: "Tunnel not established", manager: "Enrollment recorded", condition: "Expired token", target: "identity",
    investigation: "Enrollment creates an identity, not an investigation job.", processing: "Enrollment does not select a model or send investigation evidence.",
  },
  {
    name: "Connect", icon: LockKeyhole, title: "Verify the server before sending credentials.",
    body: "Edge initiates the tunnel from your Linux host. The TLS client checks the configured certificate authority and the server name before the connection can carry its credentials.",
    facts: [["Direction", "Edge initiates outbound"], ["Transport", "Certificate-verified TLS"], ["Host networking", "No inbound management port"]],
    success: "Protected connection established", successDetail: "The example server certificate and name pass verification. The connection reaches the configured TLS ingress for Frontier.",
    failure: "Connection refused", failureDetail: "The example certificate does not match the trusted server identity. The TLS connection fails before tunnel credentials are sent.",
    host: "Checks server identity", frontier: "TLS ingress accepted", manager: "Awaiting Edge authentication", condition: "Certificate mismatch", target: "transport",
    investigation: "A protected connection alone does not admit an investigation.", processing: "Verified TLS to Sentrune does not define the model destination.",
  },
  {
    name: "Authenticate", icon: Fingerprint, title: "Bind the connection to the enrolled Edge.",
    body: "Manager validates the presented access key and secret against the stored Edge identity. Authenticated routing uses that identity and its workspace when handling requests.",
    facts: [["Credential", "Edge access key + secret"], ["Routing identity", "Authenticated Edge ID"], ["Workspace", "Checked against persisted identity"]],
    success: "Edge identity authenticated", successDetail: "The example credentials match web-01 in the Operations workspace. A different identity in a payload does not replace the authenticated connection identity.",
    failure: "Authentication refused", failureDetail: "The example secret does not match the enrolled identity. A protected transport alone does not grant access to the workspace.",
    host: "Presents Edge credentials", frontier: "Routes authenticated connection", manager: "Workspace identity checked", condition: "Wrong credential", target: "authentication",
    investigation: "The authenticated Edge and workspace scope stay attached to a job.", processing: "Provider selection is administered separately from Edge identity.",
  },
  {
    name: "Operate", icon: ShieldCheck, title: "Keep the host and workspace boundaries active.",
    body: "Operational routing checks the current credential revision and workspace. Edge collects scoped diagnostics and applies its local policy to permitted actions. A change also needs its own human authorization.",
    facts: [["Evidence", "Scoped diagnostic requests"], ["New work", "Current identity + active workspace"], ["Changes", "Human authorization + local policy"]],
    success: "Scoped request admitted", successDetail: "The example requests bounded service evidence for this host and workspace. Permission to gather evidence does not authorize a service change.",
    failure: "Workspace request refused", failureDetail: "The example workspace is inactive. The control plane refuses the operational request even though the underlying connection may still exist.",
    host: "Enforces local policy", frontier: "Carries scoped requests", manager: "Checks current authority", condition: "Inactive workspace", target: "operations",
    investigation: "Manager admits a bounded job and resolves its permitted diagnostics.", processing: "Selected evidence and service context can enter the agreed model route.",
  },
  {
    name: "Maintain", icon: RefreshCw, title: "Recheck identity as credentials change.",
    body: "Edge retries interrupted connections. Credential rotation replaces the stored secret, and current-identity checks can refuse work from an older credential revision. Reconnection needs the current credentials.",
    facts: [["Interrupted tunnel", "Retry and reconnect"], ["Credential change", "Replace the stored secret"], ["Continued access", "Current identity checked"]],
    success: "Current identity accepted", successDetail: "The example reconnects with the current credential. Confirm the new connection and a fresh observation when completing a credential change.",
    failure: "Old credential refused", failureDetail: "The example uses the previous credential revision. Its requests fail the current-identity check and cannot proceed as newly authorized work.",
    host: "Uses current credential", frontier: "Reconnects the route", manager: "Checks credential revision", condition: "Previous credential", target: "lifecycle",
    investigation: "New work must pass current identity and job-authority checks.", processing: "A reconnected tunnel does not change the agreed processing destination.",
  },
] as const;

function SoftwarePlane({ id }: { id: string }) {
  return (
    <svg className="security-connection-plane" viewBox="0 0 360 210" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <title>{id}</title>
      <path d="M28 18H332V180H28Z" fill="var(--surface-raised)" />
      {Array.from({ length: 8 }, (_, index) => (
        <path
          key={index}
          d={`M${46 - index * 2.1} ${18 + index * 2.4} H${28 - index * 2.1} V${180 + index * 2.4} H${46 - index * 2.1} M${314 + index * 2.1} ${18 + index * 2.4} H${332 + index * 2.1} V${180 + index * 2.4} H${314 + index * 2.1}`}
          stroke="currentColor"
          strokeWidth={index === 0 ? "1.8" : "1"}
          opacity={index === 0 ? 0.92 : 0.54 - index * 0.064}
        />
      ))}
    </svg>
  );
}

const verifiedProperties = [
  {
    id: "outbound",
    icon: ArrowRight,
    label: "Outbound initiation",
    detail: "Edge initiates from your Linux host. No inbound management port.",
    stages: ["transport", "lifecycle"],
  },
  {
    id: "tls",
    icon: LockKeyhole,
    label: "Verified TLS",
    detail: "CA and server-name checks pass before tunnel credentials are sent.",
    stages: ["transport"],
  },
  {
    id: "identity",
    icon: Fingerprint,
    label: "Bound identity",
    detail: "Single-use enrollment token and workspace-bound Edge credentials.",
    stages: ["identity", "authentication", "lifecycle"],
  },
  {
    id: "enforcement",
    icon: ShieldCheck,
    label: "Local enforcement",
    detail: "Edge validates human authorization and local policy on your host.",
    stages: ["operations"],
  },
] as const;

export function SecurityConnection() {
  const [selected, select] = useState(1);
  const [refused, setRefused] = useState(false);
  const stage = stages[selected];
  const Icon = stage.icon;
  function selectStage(index: number) {
    select(index);
    setRefused(false);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % stages.length;
    else if (event.key === "ArrowLeft") next = (index + stages.length - 1) % stages.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stages.length - 1;
    else return;
    event.preventDefault();
    selectStage(next);
    document.getElementById(`security-connection-tab-${next}`)?.focus();
  }
  return (
    <figure className="security-connection" aria-label="Interactive Edge connection and evidence-processing example">
      <figcaption><strong>Follow the connection and the evidence</strong><span>Illustrative example · synthetic data</span></figcaption>
      <dl className="security-verified-strip" aria-label="Verified connection-security properties">
        {verifiedProperties.map(({ id, icon: PropIcon, label, detail, stages: matched }) => (
          <div key={id} data-active={(matched as readonly string[]).includes(stage.target) ? "true" : undefined}>
            <dt><PropIcon size={15} aria-hidden="true" /><span>{label}</span></dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="security-connection-tabs" role="tablist" aria-label="Connection lifecycle">
        {stages.map(({ name, icon: StageIcon }, index) => <button type="button" role="tab" id={`security-connection-tab-${index}`} key={name} aria-selected={selected === index} aria-controls="security-connection-panel" tabIndex={selected === index ? 0 : -1} onClick={() => selectStage(index)} onKeyDown={(event) => navigate(event, index)}><span className="security-tab-step" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><StageIcon size={16} aria-hidden="true" /><span>{name}</span></button>)}
      </div>
      <div className="security-connection-diagram" data-stage={stage.target} data-refused={refused}>
        <div className="security-connection-customer">
          <div className="security-connection-ownership"><strong>Your infrastructure</strong><span>Customer-owned Linux host</span></div>
          <div className="security-connection-edge"><SoftwarePlane id="Customer host software boundary" /><div><span>Applications · services · local evidence</span><strong>Edge</strong><code>web-01</code><p>{refused ? "Request held at the relevant check" : stage.host}</p></div></div>
          <p className="security-connection-host-note">Host permissions and diagnostic scope are agreed during onboarding. <Link href="/docs/platform/connection-security/#host-privileges">Review effective host privileges <ArrowRight size={13} aria-hidden="true" /></Link></p>
        </div>
        <div className="security-connection-transport"><span>{selected === 0 ? "After enrollment" : "Outbound connection"}</span><svg viewBox="0 0 210 70" fill="none" aria-hidden="true">{[0, 1, 2, 3, 4].map((line) => <path key={line} d={`M0 ${25 + line * 4} C75 ${25 + line * 4} 90 ${15 + line * 4} 195 ${15 + line * 4}`} stroke="currentColor" opacity={0.3 + line * 0.14} />)}<path d="m184 22 14 9-14 9" stroke="currentColor" strokeWidth="2" /></svg><strong>{selected === 0 ? "Tunnel waits" : refused && selected === 1 ? "TLS refused" : "Verified TLS"}</strong><small>{selected === 0 ? "Enrollment uses Manager HTTPS" : "CA + server-name checks"}</small></div>
        <div className="security-connection-control">
          <div className="security-connection-ownership"><strong>Sentrune control plane</strong><span>Identity, routing and policy</span></div>
          <div className="security-connection-ingress"><LockKeyhole size={16} aria-hidden="true" /><strong>TLS ingress</strong><span>Tunnel encryption terminates here</span></div>
          <div className="security-connection-services">
            <div data-node="frontier"><span>Tunnel broker</span><strong>Frontier</strong><p>{refused ? "No accepted request in this example" : stage.frontier}</p></div>
            <ArrowRight size={22} aria-hidden="true" />
            <div data-node="manager"><span>Control and identity</span><strong>Manager</strong><p>{refused ? "Required check not satisfied" : stage.manager}</p></div>
          </div>
          <p className="security-connection-private">Private internal transport depends on the deployment configuration. Host-to-ingress TLS does not establish encryption beyond this termination point.</p>
        </div>
        <div className="security-connection-dataflow" aria-label="Configured investigation and model-processing boundaries">
          <div className="security-connection-evidence-route"><ArrowDown size={19} aria-hidden="true" /><div><strong>Manager keeps the job, target and workspace together.</strong><span>Permitted diagnostic requests go through the brokered Edge connection; bounded results return through Manager.</span></div></div>
          <div className="security-connection-processing">
            <div className="security-connection-capacity">
              <div className="security-processing-title"><Cpu size={21} aria-hidden="true" /><strong>Configured investigation capacity</strong></div>
              <span>Team-managed compute · assigned job</span>
              <p className="security-processing-stage">{refused ? "This failed check admits no new investigation in the example." : stage.investigation}</p>
              <ul><li>Job lease, deadline, allowed calls and output limits</li><li>No Edge tunnel credentials or direct transport target</li></ul>
            </div>
            <div className="security-connection-inference-route"><span>Model requests<br />through Manager</span><ArrowRight size={27} aria-hidden="true" /><small>Configured provider route</small></div>
            <div className="security-connection-provider">
              <div className="security-processing-title"><LockKeyhole size={21} aria-hidden="true" /><strong>Agreed model provider</strong></div>
              <span>Processing may be outside your host</span>
              <p className="security-processing-stage">{refused ? "No model request is admitted by this failed condition in the example." : stage.processing}</p>
              <p>Manager resolves the configured destination. The worker does not choose the provider or receive its provider key.</p>
            </div>
          </div>
          <div className="security-processing-limits"><p>Service context and evidence can contain host identifiers and endpoint URLs. Bounded collection and pattern-based redaction do not guarantee that every secret is removed.</p><Link href="/docs/platform/architecture/#evidence-and-model-processing">Review evidence and model processing <ArrowRight size={15} aria-hidden="true" /></Link></div>
        </div>
      </div>
      <div className="security-connection-panel" role="tabpanel" id="security-connection-panel" aria-labelledby={`security-connection-tab-${selected}`} tabIndex={0}>
        <div className="security-connection-explanation"><Icon size={24} aria-hidden="true" /><h3>{stage.title}</h3><p>{stage.body}</p><dl>{stage.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
        <div className="security-connection-test"><div role="group" aria-label="Connection example condition"><button type="button" aria-pressed={!refused} onClick={() => setRefused(false)}>Expected checks pass</button><button type="button" aria-pressed={refused} onClick={() => setRefused(true)}>{stage.condition}</button></div><div className="security-connection-result" data-state={refused ? "failed" : "healthy"} aria-live="polite" aria-atomic="true">{refused ? <CircleX size={24} aria-hidden="true" /> : <Check size={24} aria-hidden="true" />}<div><strong>{refused ? stage.failure : stage.success}</strong><p>{refused ? stage.failureDetail : stage.successDetail}</p></div></div></div>
      </div>
      <div className="security-connection-worker">
        <strong>A scoped worker protocol is one boundary. It is not a general network-isolation guarantee.</strong>
        <p>Manager resolves permitted diagnostics for the assigned job. Conversational specialists have their own tool contracts; host-side enforcement stays with Edge. <Link href="/docs/platform/ai-engineer/">Read the role and tool boundaries <ArrowRight size={14} aria-hidden="true" /></Link></p>
      </div>
      <p className="security-connection-note">Local simulation only. No host, worker or model provider is contacted. This is a boundary map, not a deployment topology. Review effective TLS, internal transport, host privileges, evidence sources, redaction, processing destinations and retention with the pilot team before enrollment.</p>
    </figure>
  );
}
