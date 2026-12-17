"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCheck, CircleX, FileCheck2, GitBranch, LockKeyhole, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";

const stages = [
  { id: "detect", phase: "Observe", title: "Detect", owner: "Declared checks", time: "12:42:00", heading: "A failure with a precise target.", description: "The host still responds. The Orders API does not. A failed check opens an incident around the affected service, rather than turning every host signal into a cause." },
  { id: "evidence", phase: "Observe", title: "Collect evidence", owner: "Edge diagnostics", time: "12:42:03", heading: "Bound the evidence to the incident.", description: "Collect a timestamped snapshot of the host, service, port and HTTP target. These readings describe this moment; they are not a promise of complete logs, metrics or traces." },
  { id: "delegate", phase: "Investigate", title: "Delegate", owner: "AI coordinator", time: "12:42:05", heading: "Select specialists for the symptom.", description: "The connection failure calls for network checks. The inactive unit calls for service lifecycle investigation. The coordinator assigns these two questions to different specialists." },
  { id: "investigate", phase: "Investigate", title: "Investigate", owner: "Incident investigator", time: "12:42:12", heading: "Connect findings without inventing a cause.", description: "The investigator combines the specialist results. An inactive service is consistent with the missing listener and refused connection. Why the service stopped is still uncertain." },
  { id: "critique", phase: "Investigate", title: "Critique", owner: "AI critic · example path", time: "12:42:16", heading: "Challenge the leap from symptom to cause.", description: "In this example, a critic inspects the supplied evidence and asks whether the causal claim is supported. It can challenge a conclusion; it cannot supply missing observations or approve a change." },
  { id: "propose", phase: "Investigate", title: "Propose", owner: "Scoped recommendation", time: "12:42:20", heading: "One action. One named target.", description: "The proposal is a restart of one service on one host, with an explicit recovery check. It is a recommendation for your team to consider, not permission to run a command." },
  { id: "review", phase: "Authorize", title: "Review", owner: "AI reviewer · example path", time: "12:42:24", heading: "Review the action, then hand over.", description: "This example’s reviewer checks target, risk and safeguards. A positive AI review advances the proposal to people. It does not produce an authorization grant." },
  { id: "approve", phase: "Authorize", title: "Human approval", owner: "Your workspace administrators", time: "12:43:00", heading: "The decision belongs to people.", description: "For this governed example, two different Workspace Admins must approve the same scoped proposal. Try approving or declining it. This signer count illustrates this policy, not every Sentrune action." },
  { id: "execute", phase: "Act & Verify", title: "Execute", owner: "Authorization checks → Edge", time: "12:44:00", heading: "Permission is checked before action.", description: "Inspect this stage at any time. The simulated restart stays locked until both example approvals exist and a valid, matching grant passes the check. Expired or mismatched permission is refused." },
  { id: "verify", phase: "Act & Verify", title: "Verify", owner: "Fresh recovery checks", time: "12:44:06", heading: "A receipt is not a recovery result.", description: "After an authorized action, fresh service and HTTP observations are checked separately. Choose an illustrative outcome to see why execution success can still end in failed or inconclusive recovery." },
] as const;

type GrantCondition = "valid" | "expired" | "mismatch";
type GrantCheck = GrantCondition | "missing" | "declined" | null;
type Outcome = "recovered" | "failed" | "inconclusive";

const outcomeNext: Record<Outcome, { href: string; label: string; secondaryHref: string; secondaryLabel: string }> = {
  recovered: { href: "/docs/start/pilot/#prepare-host", label: "Plan your own guided evaluation", secondaryHref: "/docs/operations/audit/#review-decision-chain", secondaryLabel: "Keep the decision and recovery evidence" },
  failed: { href: "/docs/operations/recovery/#next-decision", label: "Review the next governed decision", secondaryHref: "/docs/operations/incidents/#read-investigation", secondaryLabel: "Return to the investigation evidence" },
  inconclusive: { href: "/docs/operations/troubleshooting/#missing-evidence", label: "Resolve the missing evidence", secondaryHref: "/docs/operations/recovery/#classify-outcome", secondaryLabel: "Read the inconclusive recovery boundary" },
};

function subscribeLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("sentrune-journey-step", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("sentrune-journey-step", callback);
  };
}
function getLocation() { return window.location.search; }
function getServerLocation() { return ""; }

function Record({ label, children, tone }: { label: string; children: ReactNode; tone?: string }) {
  return <div className="journey-record" data-tone={tone}><strong>{label}</strong><div>{children}</div></div>;
}

function ScopeRows() {
  return <dl className="journey-scope-rows">
    <div><dt>Host</dt><dd><code>web-01</code><span data-state="healthy">Edge online</span></dd></div>
    <div><dt>Service</dt><dd><code>orders.service</code><span data-state="failed">inactive</span></dd></div>
    <div><dt>Port</dt><dd><code>TCP 8080</code><span data-state="failed">no listener</span></dd></div>
    <div><dt>HTTP</dt><dd><code>GET :8080/health</code><span data-state="failed">connection refused</span></dd></div>
  </dl>;
}

const routingStages = [
  {
    finding: "Failed HTTP check",
    specialist: "Not yet assigned",
    proposal: "No action proposed",
    focus: "The endpoint failure identifies the service to investigate. Service and port diagnostics have not been collected yet.",
    widePath: "M117 119l69 29 258-24",
    compactPath: "M38 120l24 11 292-7",
  },
  {
    finding: "Snapshot collected",
    specialist: "Evidence available",
    proposal: "No action proposed",
    focus: "Timestamped service and port observations join the original HTTP failure. The host connection remains a separate reading.",
    widePath: "M280 150v23h-30m30 0h30",
    compactPath: "M190 146v30h-30m30 0h30",
  },
  {
    finding: "Questions delegated",
    specialist: "Assigned this question",
    proposal: "No action proposed",
    focus: "Operations receives the service-lifecycle question. Network receives listener and local HTTP checks. Other specialists remain unassigned.",
    widePath: "M280 150C280 176 167 155 167 201M301 150C301 176 444 155 444 201",
    compactPath: "M190 147C190 176 90 160 90 191M211 147C211 176 270 160 270 191",
  },
  {
    finding: "Findings correlated",
    specialist: "Findings returned",
    proposal: "No action proposed",
    focus: "The inactive unit, missing listener and refused connection form one supported explanation for the symptom. The original stop event remains unknown.",
    widePath: "M167 254v30q0 24 24 24h93m160-54v30q0 24-24 24H338",
    compactPath: "M101 242v22h79m112-22v22h-79",
  },
  {
    finding: "Stop origin unproven",
    specialist: "Supplied findings",
    proposal: "Claim narrowed",
    focus: "The critic challenges the causal claim against the supplied findings. Missing history remains an explicit gap in the investigation.",
    widePath: "M343 290a38 38 0 1 0 0 37",
    compactPath: "M211 265a23 23 0 1 0 0 26",
  },
  {
    finding: "Findings support review",
    specialist: "Evidence retained",
    proposal: "restart orders.service",
    focus: "A bounded proposal names the host, service, interruption risk and recovery check. Its route ends at the human decision boundary.",
    widePath: "M310 336v33m-145 13h7m-7 7h7m-7 7h7",
    compactPath: "M193 291v35m-126 16h9m-9 10h9",
  },
  {
    finding: "Evidence retained",
    specialist: "Evidence retained",
    proposal: "Target and risk reviewed",
    focus: "The reviewer examines the scoped action and safeguards. The reviewed proposal still needs the eligible humans’ decision.",
    widePath: "M164 381h292v29H164z",
    compactPath: "M60 337h266v24H60z",
  },
  {
    finding: "Evidence retained",
    specialist: "Evidence retained",
    proposal: "Awaiting human decision",
    focus: "The required people decide on this proposal. Their decisions change the gate, while execution remains a separate action.",
    widePath: "M150 474h105m110 0h105",
    compactPath: "M105 417h69m38 0h69",
  },
  {
    finding: "Evidence retained",
    specialist: "Evidence retained",
    proposal: "Scoped action request",
    focus: "Authorization, target and validity are checked before the action can reach Edge. A refusal stops this route before dispatch.",
    widePath: "M310 498v29",
    compactPath: "M193 435v42",
  },
  {
    finding: "Compare fresh evidence",
    specialist: "Prior evidence retained",
    proposal: "Execution recorded separately",
    focus: "Fresh observations return independently from the command receipt. A failing response or missing sample keeps recovery unresolved.",
    widePath: "M452 551h84V70h-32",
    compactPath: "M315 500h63V28h-16",
  },
] as const;

function IncidentRouting({ stage, executed, outcome, granted, approvalCount, declined, grantCheck }: { stage: number; executed: boolean; outcome: Outcome | null; granted: boolean; approvalCount: number; declined: boolean; grantCheck: GrantCheck }) {
  const visual = routingStages[stage];
  const reasoning = stage === 2 || stage === 3;
  const fresh = stage === 9;
  const freshState = outcome === "recovered" ? "healthy" : outcome === "failed" ? "failed" : "unknown";
  const sourceLabels = fresh
    ? [outcome && outcome !== "inconclusive" ? "web-01 · fresh observation" : "web-01 · unverified", outcome === "inconclusive" || !outcome ? "orders.service · unverified" : "orders.service · active", outcome === "inconclusive" || !outcome ? "TCP 8080 · unverified" : "TCP 8080 · listening", !outcome ? "GET /health · awaiting check" : outcome === "recovered" ? "GET /health · HTTP 200" : outcome === "failed" ? "GET /health · HTTP 503" : "GET /health · unreachable"]
    : ["web-01 · online", stage === 0 ? "orders.service · not sampled" : "orders.service · inactive", stage === 0 ? "TCP 8080 · not sampled" : "TCP 8080 · no listener", "GET /health · refused"];
  const compactLabels = fresh
    ? [outcome && outcome !== "inconclusive" ? "Host · fresh observation" : "Host · not yet verified", outcome === "inconclusive" || !outcome ? "Unit · not yet verified" : "Unit · orders.service active", outcome === "inconclusive" || !outcome ? "Port · not yet verified" : "Port · 8080 listening", !outcome ? "HTTP · awaiting fresh check" : outcome === "recovered" ? "HTTP · /health 200" : outcome === "failed" ? "HTTP · /health 503" : "HTTP · check unavailable"]
    : ["Host · web-01 online", stage === 0 ? "Unit · awaiting collection" : "Unit · orders.service inactive", stage === 0 ? "Port · awaiting collection" : "Port · 8080 no listener", "HTTP · /health refused"];
  const gateLabel = declined ? "proposal declined" : granted ? "matching grant checked" : stage === 7 ? `${approvalCount} of 2 approvals recorded` : grantCheck === "expired" ? "expired grant refused" : grantCheck === "mismatch" ? "target mismatch refused" : "valid authorization required";
  const proposalLabel = fresh && !executed ? "Awaiting authorized execution" : visual.proposal;
  const dispatchBlocked = stage === 8 && !granted;
  return <figure className="journey-routing" data-stage={stages[stage].id} data-dispatch-blocked={dispatchBlocked} data-recovery={freshState}>
    <svg className="journey-routing-wide" viewBox="0 0 620 620" role="img" aria-labelledby="journey-routing-title journey-routing-desc">
      <title id="journey-routing-title">{`${stages[stage].title} in the incident workflow`}</title>
      <desc id="journey-routing-desc">{visual.focus}</desc>
      <defs><marker id="journey-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="m1 1 7 4-7 4" fill="none" stroke="context-stroke" strokeWidth="1.5" /></marker></defs>
      <g className="journey-scope-planes" data-lit={stage < 2 || fresh}>
        {[0, 1, 2, 3].map((i) => <g key={i} data-observation={i} data-current={stage === 0 ? i === 3 : stage === 1 || fresh} transform={`translate(${30 + i * 23} ${15 + i * 29})`}>
          <path d="m0 15 258-24 112 32-258 24z" fill="var(--surface-raised)" stroke="var(--border-control)" />
          <path d="m0 15 112 32 258-24v11L112 58 0 26z" fill="var(--surface-band)" stroke="var(--border-control)" />
          <path d="m21 18 66 19m130-34 57-5" stroke="var(--diagram-rest)" strokeWidth="2" />
          <text x="119" y="22" transform="rotate(-5.3 119 22)">{sourceLabels[i]}</text>
          <circle cx="323" cy="18" r="3" fill={fresh ? `var(--status-${i === 3 ? freshState : outcome && outcome !== "inconclusive" ? "healthy" : "unknown"})` : i === 0 ? "var(--status-healthy)" : stage === 0 && i !== 3 ? "var(--status-unknown)" : "var(--status-failed)"} />
        </g>)}
      </g>
      <path className="journey-active-route" d={visual.widePath} fill="none" />
      <g className="journey-vector-routes" fill="none" stroke="var(--diagram-rest)">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${260 + i * 3} 150 C${260 + i * 3} 176 ${153 + i * 3} 155 ${153 + i * 3} 201 M${281 + i * 3} 150 C${281 + i * 3} 176 ${416 + i * 3} 155 ${416 + i * 3} 201`} opacity=".65" />)}
        <path d="M167 254v30q0 24 24 24h93m160-54v30q0 24-24 24H338" markerEnd="url(#journey-arrow)" />
        <path d="M310 336v33m0 53v26m0 49v30" markerEnd="url(#journey-arrow)" />
        <path d="M452 551h84V70h-32" strokeDasharray="3 5" markerEnd="url(#journey-arrow)" opacity={executed ? 1 : .35} />
      </g>
      <text className="journey-svg-note" x="43" y="180">{stage === 1 ? "Snapshot · 12:42:03 UTC" : fresh ? "Independent recovery evidence" : "Bounded observations"}</text>
      <g className="journey-specialist-node" data-lit={reasoning}>
        <path d="m44 208 223-19 23 12v49l-223 19-23-12z" /><path d="m44 208 23 12 223-19M67 220v49" />
        <text x="82" y="235">Operations AI</text><text className="journey-svg-small" x="82" y="254">{stage === 3 ? "unit inactive · stop unknown" : visual.specialist}</text>
        <path d="m329 208 223-19 23 12v49l-223 19-23-12z" /><path d="m329 208 23 12 223-19M352 220v49" />
        <text x="367" y="235">Network AI</text><text className="journey-svg-small" x="367" y="254">{stage === 3 ? "no listener · local refusal" : visual.specialist}</text>
      </g>
      <g className="journey-conclusion-node" data-lit={stage === 3 || stage === 4}>
        <circle cx="310" cy="308" r="28" /><path d="m297 308 9 8 17-18" />
        <text x="27" y="316">{visual.finding}</text><text x="374" y="307">Cause still uncertain</text><text className="journey-svg-small" x="374" y="325">{stage === 4 ? "critic challenges the claim" : "uncertainty stays visible"}</text>
      </g>
      <g className="journey-proposal-node" data-lit={stage >= 5 && stage <= 6}>
        <path d="M150 370h320v52H150z" /><path d="M165 382h7m-7 7h7m-7 7h7" />
        <text x="188" y="392">{proposalLabel}</text><text className="journey-svg-small" x="188" y="410">{stage === 6 ? "scope + interruption risk + checks" : "web-01 · human decision required"}</text>
      </g>
      <g className="journey-human-gate" data-lit={stage === 7 || stage === 8} data-granted={granted}>
        <path d="M25 474h230m110 0h230" strokeDasharray="3 4" /><rect x="255" y="448" width="110" height="49" rx="3" />
        <path d={granted ? "m295 472 10 9 19-20" : "M301 471v-7a9 9 0 0 1 18 0v7m-21 0h24v17h-24z"} />
        <text x="25" y="461">Human authorization</text><text className="journey-svg-small" x="394" y="465">Scoped human decision</text><text className="journey-svg-small" x="394" y="483">{gateLabel}</text>
      </g>
      <g className="journey-edge-node" data-lit={stage === 8 || fresh}>
        <path d="m177 533 250-19 25 13v42l-250 19-25-13z" /><path d="m177 533 25 13 250-19m-250 19v42" />
        <text x="222" y="556">Edge · web-01</text><text className="journey-svg-small" x="222" y="575">{executed ? "action receipt · exit 0" : "no action dispatched"}</text>
      </g>
      <g className="journey-fresh-label" data-state={outcome === "recovered" ? "healthy" : outcome === "failed" ? "failed" : "unknown"}>
        <circle cx="536" cy="400" r="6" /><text className="journey-svg-small" transform="translate(559 401) rotate(-90)">{fresh && outcome ? `fresh check · ${outcome}` : "fresh verification · separate evidence"}</text>
      </g>
    </svg>
    <svg className="journey-routing-compact" viewBox="0 0 400 570" role="img" aria-labelledby="journey-compact-title journey-compact-desc">
      <title id="journey-compact-title">{`${stages[stage].title} in the incident workflow`}</title>
      <desc id="journey-compact-desc">{visual.focus}</desc>
      <g className="journey-scope-planes" data-lit={stage < 2 || fresh}>
        {compactLabels.map((label, index) => <g key={index} data-observation={index} data-current={stage === 0 ? index === 3 : stage === 1 || fresh} transform={`translate(${20 + index * 6} ${20 + index * 30})`}><path d="m0 5 292-7 24 8-292 7z" fill="var(--surface-band)" stroke="var(--diagram-rest)" /><path d="m0 5 24 8 292-7v22l-292 7L0 27z" fill="var(--surface-raised)" stroke="var(--diagram-rest)" /><text x="35" y="28">{label}</text></g>)}
      </g>
      <path className="journey-active-route" d={visual.compactPath} fill="none" />
      <g fill="none" stroke="var(--diagram-rest)">
        {Array.from({ length: 7 }, (_, index) => <path key={index} d={`M${174 + index * 3} 147C${174 + index * 3} 176 ${76 + index * 3} 160 ${76 + index * 3} 191 M${193 + index * 3} 147C${193 + index * 3} 176 ${256 + index * 3} 160 ${256 + index * 3} 191`} opacity=".7" />)}
        <path d="M101 242v22h92m99-22v22h-92m-7 24v30m0 47v31m0 46v35" />
        <path d="M315 500h63V28h-16" strokeDasharray="3 5" opacity={executed ? 1 : .4} />
      </g>
      <g className="journey-specialist-node" data-lit={reasoning}>
        <path d="m15 195 151-5 13 9v42l-151 5-13-9z" /><path d="m15 195 13 9 151-5m-151 5v42" /><text x="39" y="222">Operations AI</text>
        <path d="m207 195 151-5 13 9v42l-151 5-13-9z" /><path d="m207 195 13 9 151-5m-151 5v42" /><text x="232" y="222">Network AI</text>
      </g>
      <g className="journey-conclusion-node" data-lit={stage === 3 || stage === 4}><circle cx="193" cy="278" r="13" /><path d="m186 278 5 5 9-11" /><text x="48" y="311">{visual.finding}</text></g>
      <g className="journey-proposal-node" data-lit={stage >= 5 && stage <= 6}><path d="M49 326h288v47H49z" /><text x="65" y="345">{proposalLabel}</text><text x="65" y="363">{stage === 6 ? "scope · risk · recovery check" : "web-01 · human decision required"}</text></g>
      <g className="journey-human-gate" data-lit={stage === 7 || stage === 8} data-granted={granted}><path d="M14 417h179m0 0h179" strokeDasharray="3 5" /><rect x="174" y="400" width="38" height="34" rx="3" /><path d={granted ? "m183 417 6 6 13-15" : "M185 415v-6a7 7 0 0 1 14 0v6m-17 0h20v13h-20z"} /><text x="20" y="400">Human decision</text><text className="journey-svg-small" x="83" y="457">{gateLabel}</text></g>
      <g className="journey-edge-node" data-lit={stage === 8 || fresh}><path d="m61 480 241-8 14 10v45l-241 8-14-10z" /><path d="m61 480 14 10 241-8m-241 8v45" /><text x="90" y="508">Edge · web-01</text><text x="90" y="526">{executed ? "receipt · exit 0" : "no action dispatched"}</text></g>
      <g className="journey-fresh-label" data-state={outcome === "recovered" ? "healthy" : outcome === "failed" ? "failed" : "unknown"}><circle cx="378" cy="279" r="5" /><text transform="translate(363 326) rotate(-90)">{fresh && outcome ? `fresh · ${outcome}` : "fresh checks · separate"}</text></g>
    </svg>
    <figcaption><span className="journey-diagram-key"><i />Evidence and reasoning</span><span className="journey-diagram-key" data-gate><i />Human authority</span></figcaption>
    <div className="journey-routing-focus" aria-live="polite" aria-atomic="true"><strong>{stages[stage].title}</strong><p>{visual.focus}</p></div>
  </figure>;
}

export default function JourneyExperience() {
  const search = useSyncExternalStore(subscribeLocation, getLocation, getServerLocation);
  const found = stages.findIndex((item) => item.id === new URLSearchParams(search).get("step"));
  const selected = found < 0 ? 0 : found;
  const stage = stages[selected];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [approvals, setApprovals] = useState<[boolean, boolean]>([false, false]);
  const [declined, setDeclined] = useState(false);
  const [condition, setCondition] = useState<GrantCondition>("valid");
  const [grantCheck, setGrantCheck] = useState<GrantCheck>(null);
  const [executed, setExecuted] = useState(false);
  const [outcomeChoice, setOutcomeChoice] = useState<Outcome>("recovered");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const bothApproved = approvals.every(Boolean) && !declined;
  const authorized = bothApproved && condition === "valid" && grantCheck === "valid";

  useEffect(() => {
    const tab = tabs.current[selected];
    const list = tab?.parentElement;
    if (!tab || !list || list.scrollWidth <= list.clientWidth) return;
    const targetLeft = tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2;
    const clamped = Math.max(0, Math.min(list.scrollWidth - list.clientWidth, targetLeft));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof list.scrollTo === "function") {
      list.scrollTo({ left: clamped, behavior: reduced ? "instant" : "smooth" });
    } else {
      list.scrollLeft = clamped;
    }
  }, [selected]);

  function choose(index: number, focus = false, reveal = true) {
    const target = Math.max(0, Math.min(stages.length - 1, index));
    const url = new URL(window.location.href);
    url.searchParams.set("step", stages[target].id);
    window.history.pushState({}, "", url);
    window.dispatchEvent(new Event("sentrune-journey-step"));
    if (focus) tabs.current[target]?.focus({ preventScroll: true });
    if (reveal && window.matchMedia("(max-width: 600px)").matches) {
      window.requestAnimationFrame(() => {
        const panel = document.getElementById(`journey-panel-${stages[target].id}`);
        panel?.focus({ preventScroll: true });
        panel?.scrollIntoView({ block: "start", behavior: "instant" });
      });
    }
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const columns = window.matchMedia("(max-width: 600px)").matches ? 2 : 5;
    const target = event.key === "ArrowRight" ? (index + 1) % stages.length : event.key === "ArrowLeft" ? (index + stages.length - 1) % stages.length : event.key === "ArrowDown" ? (index + columns) % stages.length : event.key === "ArrowUp" ? (index + stages.length - columns) % stages.length : event.key === "Home" ? 0 : event.key === "End" ? stages.length - 1 : null;
    if (target !== null) { event.preventDefault(); choose(target, true, false); }
  }
  function clearAction() { setGrantCheck(null); setExecuted(false); setOutcome(null); }
  function approve(index: 0 | 1) {
    setDeclined(false);
    setApprovals((current) => index === 0 ? [!current[0], current[1]] : [current[0], !current[1]]);
    clearAction(); setAnnouncement(`Example administrator ${index === 0 ? "A" : "B"} decision updated. No action has run.`);
  }
  function decline() {
    setDeclined(true); setApprovals([false, false]); clearAction();
    setAnnouncement("Proposal declined in the example. No action dispatched. The incident remains open.");
  }
  function checkGrant() {
    const result: GrantCheck = declined ? "declined" : !bothApproved ? "missing" : condition;
    setGrantCheck(result);
    setAnnouncement(result === "valid" ? "Matching grant validated in the example. Execution still requires its separate action." : "Authorization refused in the example. No command dispatched.");
  }
  function execute() {
    if (!authorized || executed) return;
    setExecuted(true); setOutcome(null);
    setAnnouncement("Simulated restart completed with exit code zero. Recovery has not been verified. Inspect Verify for fresh checks.");
  }
  function verify() {
    if (!executed) return;
    setOutcome(outcomeChoice);
    setAnnouncement(`Fresh example verification is ${outcomeChoice}. ${outcomeChoice === "recovered" ? "New checks support recovery." : "The incident remains open."}`);
  }
  function reset() {
    setApprovals([false, false]); setDeclined(false); setCondition("valid"); clearAction(); setOutcomeChoice("recovered");
    setAnnouncement("Example reset. No approvals, execution or recovery result."); choose(0);
  }

  let content: ReactNode;
  switch (stage.id) {
    case "detect": content = <>
      <div className="journey-observation" data-state="failed"><CircleX size={21} aria-hidden="true" /><div><strong>Orders API is unreachable</strong><code>web-01:8080/health · connection refused</code></div></div>
      <div className="journey-observation-history"><span><code>12:41:00</code><strong data-state="healthy">HTTP 200 · 52 ms</strong></span><ArrowRight size={18} aria-hidden="true" /><span><code>12:42:00</code><strong data-state="failed">Connection refused</strong></span></div>
      <Record label="Incident scope"><p>One declared service on one Linux host. The host is reachable; application recovery is not established.</p></Record>
      <Record label="Next question"><p>Is the service running, and is anything listening on its expected port?</p></Record>
    </>; break;
    case "evidence": content = <><ScopeRows /><div className="journey-record-stamp"><FileCheck2 size={16} aria-hidden="true" /><code>snapshot observed 12:42:03 UTC</code></div><Record label="Collection boundary"><p>Systemd state, a local TCP check and a scoped HTTP probe. Historical journal evidence explaining the stop is unavailable in this snapshot.</p></Record></>; break;
    case "delegate": content = <>
      <div className="journey-assignments"><div><GitBranch size={19} aria-hidden="true" /><span><strong>Operations AI</strong><p>Inspect <code>orders.service</code> state and lifecycle evidence.</p></span><small>Selected</small></div><div><GitBranch size={19} aria-hidden="true" /><span><strong>Network AI</strong><p>Test the expected listener and <code>/health</code> reachability.</p></span><small>Selected</small></div></div>
      <Record label="Held out of this investigation"><p>Compute and disk specialists are not selected: this snapshot contains no CPU, memory or disk-pressure finding that calls for their investigation.</p></Record>
      <Record label="An assignment is not authority"><p>Neither specialist is authorized by this assignment to restart the service.</p></Record>
    </>; break;
    case "investigate": content = <>
      <Record label="Observed" tone="info"><p><code>orders.service</code> is inactive. Nothing is listening on TCP 8080. The HTTP connection is refused.</p></Record>
      <Record label="Possible explanation" tone="unknown"><p>The inactive service explains the immediate connection failure. An earlier process exit or stop may have removed the listener.</p></Record>
      <Record label="Still missing" tone="warning"><p>No historical journal or change evidence establishes why the unit stopped. A root cause cannot be confirmed from these readings.</p></Record>
    </>; break;
    case "critique": content = <>
      <blockquote className="journey-critique">“The observations support a stopped service. They do not establish the event that stopped it.”</blockquote>
      <Record label="Claim narrowed"><p>Investigate the stopped service as the immediate failure, without presenting a deployment, crash or resource issue as proven.</p></Record>
      <Record label="Review limitation"><p>The critic sees the supplied evidence. It cannot recreate missing history, grant permission, or turn a plausible explanation into a fact.</p></Record>
    </>; break;
    case "propose": content = <>
      <div className="journey-proposal"><code>proposal ex-042</code><pre><code>systemctl restart orders.service</code></pre><dl><div><dt>Target</dt><dd>web-01 · orders.service</dd></div><div><dt>Blast radius</dt><dd>One service on one host</dd></div><div><dt>Risk</dt><dd>Interrupted connections and in-flight work</dd></div><div><dt>Recovery check</dt><dd>Active unit + HTTP 200 on :8080/health</dd></div><div><dt>Grant expiry</dt><dd>12:47:00 UTC in this example</dd></div></dl></div>
      <p className="journey-caveat">Illustrative action, not a runbook. No automatic rollback is assumed. Recovery remains unverified until fresh checks run.</p>
    </>; break;
    case "review": content = <>
      <ul className="journey-review-list"><li><Check size={17} aria-hidden="true" /><span>Named host, exact unit and bounded action</span></li><li><Check size={17} aria-hidden="true" /><span>Service interruption risk disclosed</span></li><li><Check size={17} aria-hidden="true" /><span>Fresh HTTP recovery check specified</span></li><li><LockKeyhole size={17} aria-hidden="true" /><span>Human authorization still outstanding</span></li></ul>
      <Record label="Example review result" tone="pending"><p>Forward to the authorized people for a decision. This AI review cannot sign the grant or authorize Edge execution.</p></Record>
      <p className="journey-caveat">This sequence illustrates one review path. It does not imply a universal reviewer order.</p>
    </>; break;
    case "approve": content = <>
      <div className="journey-approval-scope"><LockKeyhole size={20} aria-hidden="true" /><span><strong>Proposal ex-042</strong><code>web-01 / orders.service / restart</code></span></div>
      <div className="journey-admins">{([0, 1] as const).map((index) => <button type="button" key={index} aria-pressed={approvals[index]} onClick={() => approve(index)}><span className="journey-admin-avatar">{index === 0 ? "A" : "B"}</span><span><strong>Example Admin {index === 0 ? "A" : "B"}</strong><small>{approvals[index] ? "Approved this proposal" : "Workspace Admin · not yet approved"}</small></span>{approvals[index] ? <CheckCheck size={21} aria-hidden="true" /> : <span className="journey-admin-action">Approve</span>}</button>)}</div>
      <div className="journey-decision-result" data-state={declined ? "failed" : bothApproved ? "healthy" : "pending"} role="status"><strong>{declined ? "Declined · no dispatch" : bothApproved ? "Two distinct example approvals recorded" : `${approvals.filter(Boolean).length} of 2 example approvals recorded`}</strong><p>{declined ? "Audit reason: the administrator declined the proposed restart. The service is unchanged and the incident remains open." : bothApproved ? "The grant is scoped to this proposal. Execution remains a separate step with a fresh authorization check." : "Both example administrators must approve the same target. No command has run."}</p></div>
      <div className="journey-decision-actions"><button type="button" className="journey-text-button" onClick={decline}>Decline in example</button><button type="button" className="journey-text-button" onClick={() => choose(8)}>Inspect execution <ArrowRight size={16} aria-hidden="true" /></button></div>
    </>; break;
    case "execute": content = <>
      <fieldset className="journey-options"><legend>Inspect a grant condition</legend>{([{ value: "valid", label: "Matching grant" }, { value: "expired", label: "Expired grant" }, { value: "mismatch", label: "Wrong target" }] as const).map((item) => <label key={item.value}><input type="radio" name="journey-grant" value={item.value} checked={condition === item.value} onChange={() => { setCondition(item.value); clearAction(); }} />{item.label}</label>)}</fieldset>
      <dl className="journey-grant-fields"><div><dt>Example signers</dt><dd>{declined ? "Declined" : `${approvals.filter(Boolean).length} / 2 distinct admins`}</dd></div><div><dt>Requested target</dt><dd><code>{condition === "mismatch" ? "web-02 / orders.service" : "web-01 / orders.service"}</code></dd></div><div><dt>Grant expires</dt><dd><code>12:47:00 UTC</code></dd></div><div><dt>Execution check</dt><dd><code>{condition === "expired" ? "12:48:00 UTC" : "12:44:00 UTC"}</code></dd></div></dl>
      <button type="button" className="journey-check-button" onClick={checkGrant}><ShieldCheck size={17} aria-hidden="true" />Check authorization in example</button>
      {grantCheck && <div className="journey-decision-result" data-state={grantCheck === "valid" ? "healthy" : "failed"} role="status"><strong>{grantCheck === "valid" ? executed ? "Grant accepted · action recorded" : "Grant accepted · action still waiting" : "Authorization refused · no dispatch"}</strong><p>{grantCheck === "missing" ? "The required human approvals are missing. Return to Human approval to record both example decisions." : grantCheck === "declined" ? "A person declined this proposal. A model recommendation cannot override that decision." : grantCheck === "expired" ? "The grant expired before the execution check. A new human authorization is needed." : grantCheck === "mismatch" ? "web-02 is outside the grant for web-01. The requested target does not match the authorized target." : executed ? "The authorized action has a receipt. Fresh recovery verification remains separate." : "Identity, target, approvals and expiry match this example. This check has not run the restart."}</p></div>}
      <button type="button" className="journey-run-button" disabled={!authorized || executed} onClick={execute}><LockKeyhole size={17} aria-hidden="true" />{executed ? "Example restart completed" : "Simulate approved restart"}</button>
      {executed ? <div className="journey-receipt"><code>12:44:01 · receipt ex-042</code><strong>orders.service restarted · exit 0</strong><p>Action completed. Recovery is not yet verified.</p><button type="button" className="journey-text-button" onClick={() => choose(9)}>Inspect fresh checks <ArrowRight size={16} aria-hidden="true" /></button></div> : <p className="journey-caveat">All controls change synthetic local records only. No operational request is made.</p>}
    </>; break;
    case "verify": content = <>
      <div className="journey-receipt-summary"><FileCheck2 size={18} aria-hidden="true" /><span>{executed ? "Execution receipt: exit 0 at 12:44:01" : "No execution receipt in this example"}</span></div>
      <fieldset className="journey-options journey-result-options"><legend>Choose a fresh-check outcome</legend>{([{ value: "recovered", label: "HTTP 200" }, { value: "failed", label: "HTTP 503" }, { value: "inconclusive", label: "Check unavailable" }] as const).map((item) => <label key={item.value}><input type="radio" name="journey-outcome" value={item.value} checked={outcomeChoice === item.value} onChange={() => { setOutcomeChoice(item.value); setOutcome(null); }} />{item.label}</label>)}</fieldset>
      <button type="button" className="journey-check-button" disabled={!executed} onClick={verify}><ShieldCheck size={17} aria-hidden="true" />Run fresh checks in example</button>
      {!executed && <div className="journey-decision-result" data-state="pending"><strong>Waiting for an authorized action</strong><p>Inspecting Verify does not execute anything. Complete Human approval and the separate execution step to continue.</p><button type="button" className="journey-text-button" onClick={() => choose(7)}>Go to human decision <ArrowRight size={16} aria-hidden="true" /></button></div>}
      {outcome && <><div className="journey-verification" data-state={outcome === "recovered" ? "healthy" : outcome === "failed" ? "failed" : "unknown"} role="status"><div><ShieldCheck size={23} aria-hidden="true" /><strong>{outcome === "recovered" ? "Recovery supported by fresh checks" : outcome === "failed" ? "Verification failed · incident open" : "Inconclusive · incident open"}</strong></div><dl><div><dt>Service</dt><dd>{outcome === "inconclusive" ? "Fresh observation unavailable" : "Active"}</dd></div><div><dt>HTTP /health</dt><dd>{outcome === "recovered" ? "200 · 12:44:06 and 12:44:11" : outcome === "failed" ? "503 · 12:44:06" : "Target unreachable · 12:44:06"}</dd></div></dl><p>{outcome === "recovered" ? "Two fresh observations pass in this example. The earlier causal uncertainty is not erased by recovery." : outcome === "failed" ? "The command succeeded; the application check failed. Investigate the new evidence. Another change requires another human decision." : "The receipt establishes the action, not service health. Restore visibility or collect new evidence before claiming recovery."}</p></div><nav className="journey-outcome-next" aria-label="Next task for this recovery result"><Link href={outcomeNext[outcome].href}>{outcomeNext[outcome].label}<ArrowRight size={17} aria-hidden="true" /></Link><Link href={outcomeNext[outcome].secondaryHref}>{outcomeNext[outcome].secondaryLabel}<ArrowRight size={15} aria-hidden="true" /></Link></nav></>}
      <p className="journey-caveat">The observation count and timestamps belong to this synthetic scenario, not a universal recovery policy.</p>
    </>; break;
  }

  const phases = [
    { name: "Observe", range: "01–02", active: selected <= 1, passed: selected > 1, gate: false },
    { name: "Investigate", range: "03–06", active: selected >= 2 && selected <= 5, passed: selected > 5, gate: false },
    { name: "Authorize", range: "07–08", active: selected >= 6 && selected <= 7, passed: selected > 7, gate: true },
    { name: "Act & Verify", range: "09–10", active: selected >= 8, passed: false, gate: false },
  ];

  const remaining = stages.length - 1 - selected;
  const nextStage = selected < stages.length - 1 ? stages[selected + 1] : null;

  return <section id="incident" className="journey-experience ink-field" aria-label="Interactive synthetic incident journey">
    <div className="wrap">
      <div className="journey-incident-heading"><div><strong>Orders API</strong><code>web-01 · orders.service · TCP 8080</code></div><span>Illustrative example · synthetic data</span><button type="button" onClick={reset}><RotateCcw size={15} aria-hidden="true" />Reset example</button></div>
      <div className="journey-phase-rail" aria-hidden="true">{phases.map((item) => <div key={item.name} data-active={item.active} data-passed={item.passed} data-gate={item.gate ? "human" : undefined}><span>{item.name}</span><code>{item.range}</code></div>)}</div>
      <div className="journey-stage-list" role="tablist" aria-label="Incident stages">{stages.map((item, index) => <button type="button" key={item.id} id={`journey-tab-${item.id}`} ref={(element) => { tabs.current[index] = element; }} role="tab" aria-selected={selected === index} aria-controls={`journey-panel-${item.id}`} tabIndex={selected === index ? 0 : -1} data-gate={item.id === "approve" ? "human" : undefined} data-passed={index < selected ? "true" : undefined} onKeyDown={(event) => navigate(event, index)} onClick={() => choose(index, false, true)}><span className="journey-stage-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="journey-stage-label">{item.title}</span></button>)}</div>
      <div className="journey-mobile-progress" aria-label={`Stage ${selected + 1} of ${stages.length}, ${remaining === 0 ? "final stage" : `${remaining} remaining`}`}>
        <div className="journey-mobile-progress-text">
          <strong>Stage {selected + 1} of {stages.length} · {stage.title}</strong>
          <span>{remaining === 0 ? "Final stage" : `${remaining} remaining`}</span>
        </div>
        <div className="journey-mobile-progress-bar" aria-hidden="true">
          {stages.map((item, index) => (
            <span key={item.id} data-state={index === selected ? "current" : index < selected ? "passed" : "upcoming"} data-gate={item.id === "approve" ? "human" : undefined} />
          ))}
        </div>
      </div>
      <div className="journey-main-scene">
        <div className="journey-visual"><IncidentRouting stage={selected} executed={executed} outcome={outcome} granted={authorized} approvalCount={approvals.filter(Boolean).length} declined={declined} grantCheck={grantCheck} /><p>Investigation can continue autonomously.<br /><strong>Every change stays human-authorized.</strong></p></div>
        <div key={stage.id} className="journey-stage-record" role="tabpanel" id={`journey-panel-${stage.id}`} aria-labelledby={`journey-tab-${stage.id}`} tabIndex={0}>
          <button className="journey-back-to-stages" type="button" onClick={() => { tabs.current[selected]?.focus(); document.querySelector(".journey-stage-list")?.scrollIntoView({ block: "start", behavior: "instant" }); }}><ArrowLeft size={15} aria-hidden="true" />Browse all 10 stages</button>
          <div className="journey-record-meta"><span><strong className="journey-phase-pill" data-gate={stage.id === "approve" ? "human" : undefined}>{stage.phase}</strong> · {stage.owner}</span><code>{String(selected + 1).padStart(2, "0")}/10 · {stage.time} UTC</code></div>
          <h2>{stage.heading}</h2><p className="journey-stage-description">{stage.description}</p>
          <div className="journey-stage-content">{content}</div>
          <div className="journey-mobile-next">
            <button type="button" disabled={selected === 0} onClick={() => choose(selected - 1, false, true)}><ArrowLeft size={15} aria-hidden="true" />Previous</button>
            {nextStage ? (
              <button type="button" className="journey-mobile-next-primary" onClick={() => choose(selected + 1, false, true)}>Next: {nextStage.title} <ArrowRight size={15} aria-hidden="true" /></button>
            ) : outcome ? (
              <Link href={outcomeNext[outcome].href} className="journey-mobile-next-primary">{outcomeNext[outcome].label} <ArrowRight size={15} aria-hidden="true" /></Link>
            ) : (
              <button type="button" className="journey-mobile-next-primary" onClick={() => choose(executed ? 9 : 7, false, true)}>{executed ? "Inspect fresh checks" : "Go to human decision"} <ArrowRight size={15} aria-hidden="true" /></button>
            )}
          </div>
        </div>
      </div>
      {stages.filter((item) => item.id !== stage.id).map((item) => <div key={item.id} role="tabpanel" id={`journey-panel-${item.id}`} aria-labelledby={`journey-tab-${item.id}`} hidden />)}
      <div className="journey-navigation"><button type="button" disabled={selected === 0} onClick={() => choose(selected - 1, false, true)}><ArrowLeft size={17} aria-hidden="true" />Previous stage</button><small>Inspect any stage. Execution requires its own authorization.</small>{selected < stages.length - 1 ? <button type="button" onClick={() => choose(selected + 1, false, true)}>Next stage<ArrowRight size={17} aria-hidden="true" /></button> : outcome ? <Link href={outcomeNext[outcome].href}>{outcomeNext[outcome].label}<ArrowRight size={17} aria-hidden="true" /></Link> : <button type="button" onClick={() => choose(executed ? 9 : 7, false, true)}>{executed ? "Inspect fresh checks" : "Go to human decision"}<ArrowRight size={17} aria-hidden="true" /></button>}</div>
      <p className="journey-sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  </section>;
}
