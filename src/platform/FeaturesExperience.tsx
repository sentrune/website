"use client";

import { ArrowRight, Check, CircleHelp, MoveHorizontal, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";

type Reading = { label: string; target: string; before: string; value: string; state: "healthy" | "failed" | "warning" | "unknown"; detail: string };
const problems: { title: string; service: string; host: string; time: string; previousTime: string; previous: { observation: string; interpretation: string; next: string }; observation: string; hypothesis: string; next: string; specialists: string[]; held: string; readings: Reading[] }[] = [
  {
    title: "A service stopped", service: "Orders API", host: "web-01", time: "12:42", previousTime: "12:41",
    previous: {
      observation: "The host responded, orders.service was active, TCP 8080 was listening and /health returned HTTP 200.",
      interpretation: "These checks support a healthy baseline at 12:41 UTC. They cannot establish the service’s condition at a later time.",
      next: "No incident investigation is indicated by this baseline. Compare the 12:42 UTC detection to see the changed readings.",
    },
    observation: "The host responds. The service is inactive, port 8080 has no listener, and its HTTP check is refused.",
    hypothesis: "An inactive service explains the missing listener. These checks alone do not establish why the process stopped.",
    next: "Inspect the unit state and recent journal entries before proposing a targeted action.",
    specialists: ["Operations", "Network"], held: "Compute and Storage stay out of this example until the evidence calls for them.",
    readings: [
      { label: "Linux host", target: "web-01", before: "Reachable", value: "Reachable", state: "healthy", detail: "Host connectivity remains available. A reachable host does not prove its applications are healthy." },
      { label: "Service", target: "orders.service", before: "Active", value: "Inactive", state: "failed", detail: "The configured systemd unit is inactive. Inspect its state and journal before assigning a cause." },
      { label: "Port", target: "TCP 8080", before: "Listening", value: "No listener", state: "failed", detail: "Nothing is listening at this configured port. This is consistent with the inactive unit." },
      { label: "Endpoint", target: "GET /health", before: "HTTP 200", value: "Refused", state: "failed", detail: "The endpoint cannot accept the check. It is not a successful application response." },
    ],
  },
  {
    title: "An endpoint slowed", service: "Payments API", host: "app-02", time: "09:18", previousTime: "09:17",
    previous: {
      observation: "The host responded, payments.service was active, TCP 8443 was listening and /ready responded in 82 ms.",
      interpretation: "The endpoint met this example’s baseline at 09:17 UTC. This sample contains no evidence of the later latency increase.",
      next: "Retain this measured baseline. Compare the 09:18 UTC detection before asking what could explain a slowdown.",
    },
    observation: "The unit is active and the port listens, but the configured endpoint takes 1,240 ms to respond.",
    hypothesis: "Resource contention or an application dependency could explain the delay. An HTTP reading cannot choose between them.",
    next: "Compare process and host load with relevant application evidence. Leave the cause open if signals are missing.",
    specialists: ["Reliability", "Compute"], held: "A slow response alone does not establish a network or storage fault.",
    readings: [
      { label: "Linux host", target: "app-02", before: "Reachable", value: "Reachable", state: "healthy", detail: "Edge can reach the host. The connectivity result is separate from endpoint latency." },
      { label: "Service", target: "payments.service", before: "Active", value: "Active", state: "healthy", detail: "An active unit establishes process state, not request performance or business correctness." },
      { label: "Port", target: "TCP 8443", before: "Listening", value: "Listening", state: "healthy", detail: "The socket accepts connections. A listening port can still front a slow application." },
      { label: "Endpoint", target: "GET /ready", before: "82 ms", value: "1,240 ms", state: "warning", detail: "A synthetic latency increase at the configured endpoint. Compare with the service’s own expected behavior." },
    ],
  },
  {
    title: "A disk is filling", service: "Events service", host: "data-01", time: "16:06", previousTime: "16:01",
    previous: {
      observation: "The host responded, /var/lib/events was 71% used, events.service was active and /health returned HTTP 200.",
      interpretation: "This 16:01 UTC baseline shows neither the later 96% disk reading nor an absent HTTP sample. It does not predict later capacity or application health.",
      next: "Keep the filesystem and endpoint baselines separate. Compare the 16:06 UTC detection to inspect disk pressure and the new collection gap.",
    },
    observation: "The configured filesystem is 96% used. The application is active, but its endpoint check has no sample.",
    hypothesis: "Disk pressure may threaten writes. Without application evidence, it does not establish an outage or its cause.",
    next: "Inspect filesystem and inode usage, then review bounded directory evidence. Cleanup requires its own human authorization.",
    specialists: ["Storage", "Operations"], held: "Network stays out of this example. The missing HTTP sample remains unknown.",
    readings: [
      { label: "Linux host", target: "data-01", before: "Reachable", value: "Reachable", state: "healthy", detail: "The host remains reachable while its configured filesystem approaches capacity." },
      { label: "Filesystem", target: "/var/lib/events", before: "71% used", value: "96% used", state: "warning", detail: "A bounded disk-space probe describes this mount. It is not a complete filesystem crawl." },
      { label: "Service", target: "events.service", before: "Active", value: "Active", state: "healthy", detail: "The process remains active. That does not rule out failed writes or degraded application behavior." },
      { label: "Endpoint", target: "GET /health", before: "HTTP 200", value: "No sample", state: "unknown", detail: "No current endpoint measurement is available. A missing signal cannot be reported as healthy." },
    ],
  },
];

function selectTab(event: KeyboardEvent<HTMLButtonElement>, index: number, count: number, set: (index: number) => void, prefix: string) {
  let next = index;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % count;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + count - 1) % count;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = count - 1;
  else return;
  event.preventDefault();
  set(next);
  document.getElementById(`${prefix}${next}`)?.focus();
}

export function ProblemExplorer() {
  const [problem, setProblem] = useState(0);
  const [reading, setReading] = useState(1);
  const [before, setBefore] = useState(false);
  const selected = problems[problem];
  const record = selected.readings[reading];
  const observationTime = before ? selected.previousTime : selected.time;
  function changeProblem(index: number) { setProblem(index); setBefore(false); setReading(index === 2 ? 1 : 3); }
  return (
    <section className="feature-explorer wrap" aria-label="Explore operational problems">
      <div className="feature-problems" role="tablist" aria-label="Choose an operational problem">
        {problems.map((item, index) => <button key={item.title} id={`feature-problem-${index}`} type="button" role="tab" aria-controls="feature-problem-panel" aria-selected={problem === index} tabIndex={problem === index ? 0 : -1} onClick={() => changeProblem(index)} onKeyDown={(event) => selectTab(event, index, problems.length, changeProblem, "feature-problem-")}>{item.title}<ArrowRight size={17} aria-hidden="true" /></button>)}
      </div>
      <div id="feature-problem-panel" role="tabpanel" aria-labelledby={`feature-problem-${problem}`} tabIndex={0}>
        <div className="feature-example-caption"><strong>{selected.service} <code>{selected.host}</code></strong><span>Illustrative example · synthetic data · <time>{observationTime} UTC</time></span></div>
        <div className="feature-anatomy">
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" fill="none" aria-hidden="true">{Array.from({ length: 11 }, (_, index) => <path key={index} d={`M0 ${164 + index * 3} C300 ${164 + index * 3} 260 ${114 + index * 3} 560 ${114 + index * 3} S930 ${44 + index * 3} 1200 ${44 + index * 3}`} stroke="var(--diagram-rest)" strokeWidth="1" opacity={0.23 + index * 0.035} />)}</svg>
          {selected.readings.map((item, index) => <button key={item.label} className="feature-record" type="button" data-layer={index} aria-pressed={reading === index} data-state={before ? "healthy" : item.state} onClick={() => setReading(index)}>
            <svg className="feature-record-depth" viewBox="0 0 280 170" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d="M22 14H258V146H22Z" fill="var(--feature-plane-face)" />
              {Array.from({ length: 7 }, (_, j) => <path key={j} d={`M${38 - j * 2} ${14 + j * 2.2} H${22 - j * 2} V${146 + j * 2.2} H${38 - j * 2} M${242 + j * 2} ${14 + j * 2.2} H${258 + j * 2} V${146 + j * 2.2} H${242 + j * 2}`} stroke="currentColor" strokeWidth={j === 0 ? "1.8" : "1"} opacity={j === 0 ? 0.92 : 0.52 - j * 0.068} />)}
            </svg>
            <span className="feature-record-label">{item.label}</span><code>{item.target}</code><strong>{before ? item.before : item.value}</strong>
          </button>)}
        </div>
        <div className="feature-time-study">
          <div><MoveHorizontal size={17} aria-hidden="true" /><span>Compare the checks</span></div>
          <div className="feature-time-choices" role="group" aria-label="Observation time"><button type="button" aria-pressed={before} onClick={() => setBefore(true)}>Previous healthy check <time>{selected.previousTime} UTC</time></button><button type="button" aria-pressed={!before} onClick={() => setBefore(false)}>At detection <time>{selected.time} UTC</time></button></div>
          <div className="feature-samples" aria-hidden="true">{Array.from({ length: 42 }, (_, index) => <span key={index} data-period={index < 27 ? "before" : "detection"} data-current={before ? index === 26 : index === 34} style={{ height: `${index < 27 ? 14 + (index % 5) * 2 : 7 + (index % 3) * 2}px` }} />)}</div>
        </div>
        <div className="feature-reading-detail" aria-live="polite" aria-atomic="true"><strong>{record.label}: {before ? record.before : record.value}<time>{observationTime} UTC</time></strong><p>{before ? `The ${selected.previousTime} UTC synthetic baseline recorded ${record.before.toLowerCase()} for ${record.target}. This historical sample does not establish its condition at ${selected.time} UTC.` : record.detail}</p></div>
        <div className="feature-reasoning" role="group" aria-label={`Reasoning for ${observationTime} UTC`}>
          <div><span>Observed at {observationTime} UTC</span><p>{before ? selected.previous.observation : selected.observation}</p></div>
          <div><span>{before ? "Baseline interpretation" : "Possible explanation"}</span><p>{before ? selected.previous.interpretation : selected.hypothesis}</p></div>
          <div><span>{before ? "Next comparison" : "Next investigation"}</span><p>{before ? selected.previous.next : selected.next}</p></div>
        </div>
        <div className="feature-delegation"><div><strong>{before ? `At the ${observationTime} UTC baseline` : `Relevant at ${observationTime} UTC detection`}</strong><p>{before ? "No specialists assigned" : selected.specialists.join(" + ")}</p></div><p>{before ? "These baseline checks do not call for an incident investigation. Specialist guidance belongs to the later detection; select it to inspect that reasoning." : `${selected.held} The coordinator selects specialists when their expertise helps; a role is not a separate model or worker.`}</p><Link href="/docs/platform/specialists/">How specialist routing works <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </div>
      <div className="feature-explorer-footer"><p><ShieldCheck size={17} aria-hidden="true" />An investigation can start automatically. A host change still needs human approval.</p><Link href="/docs/operations/monitoring/">Configure the checks <ArrowRight size={16} aria-hidden="true" /></Link></div>
    </section>
  );
}

const recoveryOutcomes = [
  { label: "Checks pass", state: "healthy", result: "Recovery verified", description: "Fresh service, port and endpoint checks pass across the example observation window.", service: "Active", port: "Listening", http: "HTTP 200", next: "Record the recovery evidence separately from the execution receipt." },
  { label: "A check fails", state: "failed", result: "Recovery failed", description: "The restart receipt exists, but the endpoint still fails. Completion of an action does not prove recovery.", service: "Active", port: "Listening", http: "HTTP 503", next: "Keep the incident open and return it for review. Another action needs its own authorization." },
  { label: "A sample is missing", state: "unknown", result: "Recovery inconclusive", description: "No fresh host sample arrives. The previous result cannot fill the gap or establish recovery.", service: "No sample", port: "No sample", http: "No sample", next: "Escalate for manual inspection. Unknown stays unknown." },
] as const;

export function RecoveryExplorer() {
  const [outcome, setOutcome] = useState(0);
  const current = recoveryOutcomes[outcome];
  return (
    <section className="feature-recovery ink-field" aria-labelledby="feature-recovery-title"><div className="wrap">
      <div className="feature-section-heading"><h2 id="feature-recovery-title">A completed action.<br />An open question.</h2><div><p>A successful execution receipt answers “did it run?” Fresh evidence answers “did the service recover?” Try three outcomes from the same restart.</p><Link href="/docs/operations/recovery/" className="inline">Understand recovery checks <ArrowRight size={17} aria-hidden="true" /></Link></div></div>
      <figure className="feature-recovery-example"><figcaption><span>Illustrative example · synthetic data</span><span><code>orders.service</code> on <code>web-01</code></span></figcaption>
        <div className="feature-recovery-layout"><div className="feature-receipt"><ShieldCheck size={24} aria-hidden="true" /><h3>Approved restart</h3><p>Two distinct Workspace Admins approved this example’s exact target and action.</p><dl><div><dt>Execution</dt><dd><Check size={14} aria-hidden="true" />Receipt recorded</dd></div><div><dt>Recovery</dt><dd>Evaluated separately</dd></div></dl><Link href="/docs/operations/authorization/">Read the authorization boundary <ArrowRight size={15} aria-hidden="true" /></Link></div>
        <div className="feature-recovery-result"><div className="feature-recovery-choices" role="group" aria-label="Choose an illustrative recovery outcome">{recoveryOutcomes.map((item, index) => <button key={item.label} type="button" aria-pressed={outcome === index} onClick={() => setOutcome(index)}>{item.label}</button>)}</div>
          <div className="feature-outcome" data-state={current.state} aria-live="polite" aria-atomic="true"><h3>{current.result}</h3><p>{current.description}</p><dl>{[["Service", current.service], ["Port", current.port], ["Endpoint", current.http]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="feature-recovery-next"><CircleHelp size={17} aria-hidden="true" /><p>{current.next}</p></div></div>
        </div></div>
        <p className="feature-recovery-note">This is a local demonstration, not an operational request. Signer counts and verification criteria depend on the action and policy. No automatic rollback is implied.</p>
      </figure>
    </div></section>
  );
}
