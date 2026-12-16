"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, CircleHelp, FileClock, GitBranch, Layers2, LockKeyhole, MessagesSquare, RotateCcw, ScanSearch, ShieldCheck, Terminal, UserRound, X } from "lucide-react";
import { conversations, personas, scenarios, type Scenario } from "./product-data";
import { EngineerConversation, EngineerSessionContext } from "./EngineerConversation";

const workspaceViews = [
  { id: "chat", name: "Conversation", icon: MessagesSquare },
  { id: "investigate", name: "Investigation", icon: ScanSearch },
  { id: "approval", name: "Approval example", icon: ShieldCheck },
  { id: "audit", name: "Audit trail", icon: FileClock },
] as const;
type WorkspaceView = (typeof workspaceViews)[number]["id"];

function subscribeView(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("sentrune-product-view", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("sentrune-product-view", callback);
  };
}
function readView(): WorkspaceView {
  const view = new URLSearchParams(window.location.search).get("view");
  return workspaceViews.some((item) => item.id === view) ? view as WorkspaceView : "chat";
}
function changeView(view: WorkspaceView) {
  const url = new URL(window.location.href);
  url.searchParams.set("view", view);
  window.history.pushState({}, "", url);
  window.dispatchEvent(new Event("sentrune-product-view"));
}
function readScenario() {
  const id = new URLSearchParams(window.location.search).get("scenario");
  const index = scenarios.findIndex((scenario) => scenario.id === id);
  return index < 0 ? 0 : index;
}
function changeScenario(index: number) {
  const url = new URL(window.location.href);
  url.searchParams.set("scenario", scenarios[index].id);
  url.searchParams.delete("persona");
  window.history.pushState({}, "", url);
  window.dispatchEvent(new Event("sentrune-product-view"));
}
function readPersona() { return new URLSearchParams(window.location.search).get("persona") || ""; }
function revealPersona(id: string, scenario?: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("persona", id);
  if (scenario) url.searchParams.set("scenario", scenario);
  url.hash = "product-persona-panel";
  window.history.pushState({}, "", url);
  window.dispatchEvent(new Event("sentrune-product-view"));
  requestAnimationFrame(() => {
    const detail = document.getElementById("product-persona-panel");
    detail?.focus();
    detail?.scrollIntoView({ block: "center" });
  });
}
function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number, total: number, select: (index: number) => void, prefix: string) {
  let next: number | undefined;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % total;
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + total - 1) % total;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = total - 1;
  if (next === undefined) return;
  event.preventDefault();
  select(next);
  document.getElementById(prefix + next)?.focus();
}

function EvidenceInspector({ scenario, selected, select, returnToSource, dismiss }: { scenario: Pick<Scenario, "evidence">; selected: number | null; select: (value: number | null) => void; returnToSource: () => void; dismiss?: () => void }) {
  return (
    <section className="product-evidence" aria-label="Conceptual measurement inspector">
      <div className="product-console-label"><strong>Conceptual measurement inspector</strong>{dismiss && <button type="button" aria-label="Close measurement explanation" onClick={dismiss}><X size={16} aria-hidden="true" /></button>}</div>
      <p className="product-evidence-intro">An explanation of the synthetic observations. This teaching panel is separate from Console Session context and the tool output in the conversation.</p>
      {scenario.evidence.map((item, index) => (
        <div className="product-evidence-record" key={item.label} data-open={selected === index}>
          <button type="button" id={`product-evidence-label-${index}`} aria-expanded={selected === index} aria-controls={`product-evidence-${index}`} onClick={() => select(selected === index ? null : index)}>
            <span><span className="product-state-dot" data-state={item.state} />{item.label}</span>
            <code data-state={item.state}>{item.value}</code><ChevronDown size={14} aria-hidden="true" />
          </button>
          {selected === index && <div id={`product-evidence-${index}`} className="product-evidence-detail" role="region" tabIndex={-1} aria-labelledby={`product-evidence-label-${index}`}><small>{item.source}</small><p>{item.detail}</p><button type="button" className="product-return" onClick={returnToSource}>Return to the question <ArrowRight size={14} aria-hidden="true" /></button></div>}
        </div>
      ))}
      <div className="product-unknown-note"><CircleHelp size={17} aria-hidden="true" /><div><strong>Unknown stays unknown</strong><p>A missing measurement is not a healthy result. More evidence may change the diagnosis.</p></div></div>
    </section>
  );
}

function Investigation({ scenario, inspect }: { scenario: Scenario; inspect: (index: number) => void }) {
  const [followup, setFollowup] = useState<number | null>(null);
  const answer = useRef<HTMLDivElement>(null);
  function ask(index: number) {
    setFollowup(index);
    inspect(scenario.followups[index].evidence);
  }
  return (
    <div className="product-investigation">
      <div className="product-thread-question"><UserRound size={18} aria-hidden="true" /><p>{scenario.prompt}</p></div>
      <div className="product-answer">
        <div className="product-answer-byline"><span className="product-engineer-mark"><GitBranch size={18} aria-hidden="true" /></span><strong>AI Engineer</strong><small>Evidence-led investigation</small></div>
        <h2>{scenario.title}</h2>
        <div className="product-finding"><strong>Observed</strong><p>{scenario.observation}</p><button type="button" onClick={() => inspect(1)}>Inspect source <ArrowUpRight size={13} aria-hidden="true" /></button></div>
        <div className="product-finding"><strong>Possible explanation</strong><p>{scenario.hypothesis}</p></div>
        <div className="product-open-question"><CircleHelp size={16} aria-hidden="true" /><p>{scenario.unknown}</p></div>
        <div className="product-next-check"><strong>Next useful check</strong><p>{scenario.recommendation}</p></div>
        <div className="product-assigned"><GitBranch size={14} aria-hidden="true" /><span>Relevant expertise</span>{scenario.selected.map((id) => <a href={`?view=investigate&scenario=${scenario.id}&persona=${id}#product-persona-panel`} onClick={(event) => { event.preventDefault(); revealPersona(id, scenario.id); }} key={id}>{personas.find((person) => person.id === id)?.name}</a>)}</div>
      </div>
      {followup !== null && <div className="product-followup-result" ref={answer} tabIndex={-1} aria-live="polite" aria-atomic="true"><div className="product-thread-question"><UserRound size={18} aria-hidden="true" /><p>{scenario.followups[followup].question}</p></div><div className="product-followup-answer"><strong>AI Engineer</strong><p>{scenario.followups[followup].answer}</p><button type="button" onClick={() => inspect(scenario.followups[followup].evidence)}>Inspect the supporting evidence <ArrowUpRight size={13} aria-hidden="true" /></button></div></div>}
      <div className="product-followups"><div><strong>Ask a follow-up</strong>{followup !== null && <button type="button" onClick={() => setFollowup(null)}><RotateCcw size={13} aria-hidden="true" />Reset</button>}</div><div role="group" aria-label="Example follow-up questions">{scenario.followups.map((item, index) => <button type="button" key={item.question} aria-pressed={followup === index} onClick={() => ask(index)}>{item.question}<ArrowUpRight size={14} aria-hidden="true" /></button>)}</div></div>
    </div>
  );
}

const approvalStages = ["Awaiting human approval", "First approval recorded", "Approved for this target", "Execution receipt recorded", "Recovery verified"];
type ApprovalRun = { stage: number; refused: boolean; verification: "passed" | "failed" | "inconclusive" };
const newApprovalRun = (): ApprovalRun => ({ stage: 0, refused: false, verification: "passed" });
function ApprovalExample({ run, update }: { run: ApprovalRun; update: (run: ApprovalRun) => void }) {
  const { stage, refused, verification } = run;
  const recoveryTones = { passed: "authorized", failed: "refused", inconclusive: "unknown" } as const;
  const gateState = refused ? "refused" : stage === 4 ? recoveryTones[verification] : stage >= 2 ? "authorized" : "pending";
  return (
    <div className="product-approval-example">
      <div className="product-console-label"><strong>Scoped service restart</strong><code>restart-example-01</code></div>
      <p className="product-run-context">A separate worked restart example. It shares this local run with the Audit chapter; it is not the selected conversation or investigation.</p>
      <h2>A recommendation stops at the human gate.</h2>
      <p>Explore an illustrative restart that requires two different workspace admins. This is the policy of this example; the required approval path depends on the action and policy.</p>
      <dl className="product-proposal"><div><dt>Action</dt><dd><code>restart service</code></dd></div><div><dt>Target</dt><dd><code>web-01 / orders.service</code></dd></div><div><dt>Scope</dt><dd>This service on this host only</dd></div><div><dt>Risk</dt><dd>In-flight requests may be interrupted</dd></div><div><dt>Safeguard</dt><dd>Time-limited grant and host policy check</dd></div></dl>
      <div className="product-human-gate" data-state={gateState} aria-live="polite"><LockKeyhole size={22} aria-hidden="true" /><div><strong>{refused ? "Proposal refused" : stage === 4 && verification === "inconclusive" ? "Recovery is inconclusive" : stage === 4 && verification === "failed" ? "Recovery failed" : approvalStages[stage]}</strong><p>{refused ? "No execution is authorized. The proposal must be revised before a new decision." : stage === 0 ? "Execution is blocked. The proposer cannot supply either approval in this example." : stage === 1 ? "Execution remains blocked until a second eligible admin approves the same scoped action." : stage === 2 ? "Two distinct admins approved. Edge must still validate the signed grant, target, expiry and local policy." : stage === 3 ? "The example command succeeded. Fresh service checks are still needed to determine recovery." : verification === "failed" ? "The command completed, but the fresh HTTP check still returns 503. Recovery failed; the incident stays open for investigation. No further change is authorized." : verification === "inconclusive" ? "The service state is available, but the HTTP check is missing. Keep the incident open; do not infer recovery." : "Fresh checks show the service active, TCP 8080 listening and /health returning HTTP 200."}</p></div></div>
      <div className="product-approval-people"><div><UserRound size={16} aria-hidden="true" /><span>Admin A</span><strong>{stage > 0 ? "Approved" : "Pending"}</strong></div><div><UserRound size={16} aria-hidden="true" /><span>Admin B</span><strong>{stage > 1 ? "Approved" : "Pending"}</strong></div></div>
      {stage === 3 && !refused && <label className="product-verification-choice">Simulate verification result<select value={verification} onChange={(event) => update({ ...run, verification: event.target.value as ApprovalRun["verification"] })}><option value="passed">Complete fresh checks</option><option value="failed">HTTP check still fails</option><option value="inconclusive">Missing HTTP measurement</option></select></label>}
      <div className="product-console-actions">{!refused && stage < 4 && <button type="button" className="product-console-primary" onClick={() => update({ ...run, stage: stage + 1 })}>{["Simulate approval as admin A", "Simulate approval as admin B", "Simulate authorized execution", "Check recovery"][stage]}<ArrowRight size={16} aria-hidden="true" /></button>}{!refused && stage < 2 && <button type="button" onClick={() => update({ ...run, refused: true })}><X size={15} aria-hidden="true" />Refuse proposal</button>}{(stage > 0 || refused) && <button type="button" onClick={() => update(newApprovalRun())}><RotateCcw size={14} aria-hidden="true" />Reset this run</button>}<button type="button" onClick={() => changeView("audit")}>Inspect this run’s audit <ArrowRight size={15} aria-hidden="true" /></button></div>
      <p className="product-simulation-note">Synthetic interaction. Progress is kept while switching chapters in this page session. Reset clears it; reload starts over. These controls do not execute a command.</p>
    </div>
  );
}

function AuditExample({ run }: { run: ApprovalRun }) {
  const { stage, refused, verification } = run;
  const events = [
    ["13:01:08", "Observation", "The restart example starts with orders.service inactive and no local listener.", "web-01 · Orders API"],
    ["13:02:10", "Proposal", "An exact service restart target is submitted for human review.", "web-01 / orders.service"],
  ];
  if (stage >= 1) events.push(["13:03:10", "Human decision", "Admin A approved this scoped proposal.", "One approval; execution still blocked"]);
  if (stage >= 2) events.push(["13:03:22", "Human decision", "Admin B approved the same scoped proposal.", "Two distinct admins; host checks still required"]);
  if (refused) events.push(["13:03:23", "Proposal refused", "The proposal was refused. No execution was authorized or attempted in this run.", "Revise and seek a new human decision"]);
  if (stage >= 3) events.push(["13:03:25", "Execution receipt", "The synthetic Edge receipt records successful command completion after grant and policy checks.", "Command completed; recovery not yet established"]);
  if (stage === 4) events.push(["13:03:38", verification === "passed" ? "Recovery verified" : verification === "failed" ? "Recovery failed" : "Recovery inconclusive", verification === "passed" ? "Fresh service, port and HTTP checks passed. The endpoint returned HTTP 200." : verification === "failed" ? "The command completed, but the fresh endpoint check returned HTTP 503. The incident remains open." : "The service sample is available, but the HTTP measurement is missing. Recovery remains unknown.", verification === "passed" ? "Recovered · synthetic result" : "No further change authorized"]);
  return <div className="product-audit-example"><div className="product-console-label"><strong>This run’s operational record</strong><code>restart-example-01</code></div><p className="product-run-context">Same local run as the Approval chapter. Separate from the selected conversation or investigation. Only events reached in this run appear below.</p><h2>A decision you can trace back.</h2><p>{refused ? "The human gate refused this proposal. There is no execution or recovery result." : stage < 2 ? "Human approval is incomplete. Execution is blocked." : stage === 2 ? "Human approvals are recorded. Execution has not been attempted." : stage === 3 ? "A command receipt is recorded. Recovery has not been checked." : verification === "passed" ? "Fresh checks verified recovery in this synthetic run." : verification === "failed" ? "Fresh checks failed. The incident stays open." : "Fresh evidence is incomplete. Recovery stays unknown."}</p><ol>{events.map(([time, label, detail, scope]) => <li key={time}><time>{time}</time><div><strong>{label}</strong><p>{detail}</p><small>{scope}</small></div></li>)}</ol><button type="button" className="product-return" onClick={() => changeView("approval")}>Return to this run’s approval <ArrowRight size={15} aria-hidden="true" /></button><p className="product-simulation-note">Illustrative sequence · synthetic data. Local chapter navigation preserves this run; an explicit reset in Approval clears it. These records are not a live audit system.</p></div>;
}

export function ProductWorkspace() {
  const scenario = useSyncExternalStore(subscribeView, readScenario, () => 0);
  const [run, updateRun] = useState<ApprovalRun>(newApprovalRun);
  const evidenceSource = useRef<HTMLElement | null>(null);
  const [conversation, setConversation] = useState(2);
  const [selected, selectEvidence] = useState<number | null>(null);
  const view = useSyncExternalStore(subscribeView, readView, () => "chat" as WorkspaceView);
  const current = scenarios[scenario];
  function inspect(index: number) {
    evidenceSource.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    selectEvidence(index);
    requestAnimationFrame(() => {
      const result = document.getElementById(`product-evidence-${index}`);
      result?.focus();
      result?.scrollIntoView({ block: "center" });
    });
  }
  function returnToSource() {
    if (view === "chat") selectEvidence(null);
    requestAnimationFrame(() => (evidenceSource.current?.isConnected ? evidenceSource.current : document.getElementById("product-workspace-panel"))?.focus({ preventScroll: false }));
  }
  function selectScenario(index: number) { changeScenario(index); selectEvidence(1); }
  return (
    <figure id="product-workspace" className="wrap product-workspace" aria-label="Interactive AI Engineer workspace example">
      <div className="product-workspace-caption"><strong>Explore the AI Engineer workspace</strong><small>Illustrative example · synthetic data</small></div>
      <div className="product-console" data-color-context="console">
        <div className="product-console-top"><div><Layers2 size={18} aria-hidden="true" /><strong>Sentrune</strong><span>/</span><span>Operations workspace</span></div><span className="product-console-scope"><LockKeyhole size={13} aria-hidden="true" />Workspace-scoped</span></div>
        <div className="product-console-layout" data-view={view}>
          <div className="product-console-sidebar"><div className="product-console-identity"><span className="product-engineer-mark"><GitBranch size={21} aria-hidden="true" /></span><strong>AI Engineer</strong></div><div className="product-console-nav" role="tablist" aria-label="Example chapter">{workspaceViews.map(({ id, name, icon: Icon }, index) => <button type="button" role="tab" id={`product-workspace-tab-${index}`} key={id} aria-selected={view === id} tabIndex={view === id ? 0 : -1} aria-controls="product-workspace-panel" onClick={() => changeView(id)} onKeyDown={(event) => moveTab(event, index, workspaceViews.length, (next) => changeView(workspaceViews[next].id), "product-workspace-tab-")}><Icon size={16} aria-hidden="true" />{name}</button>)}</div><div className="product-sidebar-context"><small>In this example</small><code>{view === "chat" ? conversations[conversation].resource === "workspace" ? "Operations workspace" : conversations[conversation].resource : "web-01"}</code><span>{view === "chat" ? "Everyday assistance" : view === "investigate" && current.id === "errors" ? "Checkout application" : "Orders API"}</span><span>Linux · systemd</span></div><div className="product-sidebar-boundary"><ShieldCheck size={16} aria-hidden="true" /><span>Human approval<br />before changes</span></div></div>
          <div className="product-console-body" role="tabpanel" id="product-workspace-panel" aria-labelledby={`product-workspace-tab-${workspaceViews.findIndex((item) => item.id === view)}`} tabIndex={0}>
            {view === "chat" && <EngineerConversation activeIndex={conversation} onSend={(index) => { setConversation(index); selectEvidence(null); }} inspect={inspect} />}
            {view === "investigate" && <><div className="product-event-context"><strong><Activity size={16} aria-hidden="true" />A configured check opens an incident</strong><p>Event-driven investigation follows the service scope and investigation budget. Inspect the evidence, question the findings and review any proposed action with your team.</p></div><div className="product-scenario-bar"><span>Choose a question</span><div role="group" aria-label="Investigation scenario">{scenarios.map((item, index) => <button type="button" key={item.id} aria-pressed={scenario === index} onClick={() => selectScenario(index)}>{item.label}</button>)}</div></div><Investigation key={current.id} scenario={current} inspect={inspect} /></>}
            {view === "approval" && <ApprovalExample run={run} update={updateRun} />}
            {view === "audit" && <AuditExample run={run} />}
          </div>
          {view === "chat" ? <div className="product-conversation-rail" data-inspecting={selected !== null}>{selected !== null ? <EvidenceInspector scenario={conversations[conversation]} selected={selected} select={selectEvidence} returnToSource={returnToSource} dismiss={returnToSource} /> : <EngineerSessionContext activeIndex={conversation} />}</div> : view === "investigate" ? <EvidenceInspector scenario={current} selected={selected} select={selectEvidence} returnToSource={returnToSource} /> : <section className="product-evidence product-workspace-boundaries" aria-label="Execution boundaries"><div className="product-console-label"><strong>The boundary holds</strong><LockKeyhole size={16} aria-hidden="true" /></div><dl><div><dt>AI recommendation</dt><dd>Offers a supported next step. Does not authorize a change.</dd></div><div><dt>Human approval</dt><dd>Authorizes the exact proposal through the required policy.</dd></div><div><dt>Edge enforcement</dt><dd>Checks the approved scope and local host policy.</dd></div><div><dt>Recovery verification</dt><dd>Measures what happened after execution. May pass, fail or remain inconclusive.</dd></div></dl><Link href="/how-it-works/">Follow the complete incident journey <ArrowRight size={15} aria-hidden="true" /></Link></section>}
        </div>
        <p className="product-chapter-note">Four illustrative experiences, not Console navigation or a product screenshot. All interactions use local, synthetic data.</p>
        <div className="product-console-bottom"><span><Terminal size={13} aria-hidden="true" />Bounded diagnostics · explicit context</span><span>Human approval required for changes</span></div>
      </div>
    </figure>
  );
}

function SpecialistRibbons({ scenario, active }: { scenario: Scenario; active: string }) {
  const drawing = useRef<SVGSVGElement>(null);
  const [layout, setLayout] = useState<{ width: number; height: number; routes: { id: string; paths: string[] }[] }>({ width: 1100, height: 360, routes: [] });
  useEffect(() => {
    const root = drawing.current?.parentElement;
    if (!root) return;
    const origin = root.querySelector<HTMLElement>(".product-routing-origin");
    const synthesis = root.querySelector<HTMLElement>(".product-routing-reason");
    const specialists = [...root.querySelectorAll<HTMLButtonElement>(".product-routing-specialists button")];
    if (!origin || !synthesis) return;
    function measure() {
      const bounds = root!.getBoundingClientRect();
      const start = origin!.getBoundingClientRect();
      const finish = synthesis!.getBoundingClientRect();
      const horizontal = finish.left > start.right && finish.top < start.bottom;
      const routes = specialists.map((specialist, index) => {
        const target = specialist.getBoundingClientRect();
        const startX = start.right - bounds.left + 4;
        const startY = start.top + start.height / 2 - bounds.top;
        const targetX = target.left - bounds.left - 3;
        const targetY = target.top + target.height / 2 - bounds.top;
        const bendX = (startX + targetX) / 2;
        const paths = Array.from({ length: 9 }, (_, strand) => {
          const offset = (strand - 4) * 1.7;
          const incoming = `M${startX} ${startY + offset} C${bendX} ${startY + offset} ${bendX} ${targetY + offset} ${targetX} ${targetY + offset}`;
          const exitX = target.right - bounds.left + 3;
          if (horizontal) {
            const endX = finish.left - bounds.left - 8;
            const endY = finish.top + finish.height / 2 - bounds.top;
            const mergeX = (exitX + endX) / 2;
            return `${incoming} M${exitX} ${targetY + offset} C${mergeX} ${targetY + offset} ${mergeX} ${endY + offset} ${endX} ${endY + offset}`;
          }
          const outsideX = bounds.width - 3 + offset / 3;
          const endY = finish.top - bounds.top - 9 + offset / 3;
          const endX = bounds.width / 2;
          return `${incoming} M${exitX} ${targetY + offset / 3} C${outsideX} ${targetY + offset / 3} ${outsideX} ${endY} ${endX} ${endY}`;
        });
        return { id: scenario.selected[index], paths };
      });
      setLayout({ width: bounds.width, height: bounds.height, routes });
    }
    const observer = new ResizeObserver(measure);
    [root, origin, synthesis, ...specialists].forEach((element) => observer.observe(element));
    measure();
    return () => observer.disconnect();
  }, [scenario]);
  return <svg ref={drawing} className="product-specialist-ribbons" viewBox={`0 0 ${layout.width} ${layout.height}`} fill="none" aria-hidden="true" preserveAspectRatio="none">{layout.routes.map(({ id, paths }) => <g key={`${scenario.id}-${id}-${active}`} stroke={id === active ? "var(--diagram-selected)" : "var(--diagram-rest)"} opacity={id === active || active === "default" ? 0.85 : 0.35}>{paths.map((path, index) => <path key={index} d={path} strokeWidth="1" strokeOpacity={0.6 + index * 0.04} vectorEffect="non-scaling-stroke" />)}</g>)}</svg>;
}

export function SpecialistExplorer() {
  const scenario = useSyncExternalStore(subscribeView, readScenario, () => 0);
  const requestedPersona = useSyncExternalStore(subscribeView, readPersona, () => "");
  const current = scenarios[scenario];
  const selected = Math.max(0, personas.findIndex((item) => item.id === requestedPersona));
  const person = personas[selected];
  const groups = [
    { id: "understand", label: "Understand the problem", ids: ["default", ...current.selected] },
    { id: "review", label: "Review a decision", ids: ["critic", "reviewer"] },
    { id: "verify", label: "Verify and report", ids: ["verifier", "reporter"] },
  ];
  const group = groups.find((item) => item.ids.includes(person.id)) || groups[0];
  const visibleIds = group.ids.includes(person.id) ? group.ids : [...group.ids, person.id];
  const visible = visibleIds.map((id) => personas.find((item) => item.id === id)!);
  const trigger = useRef<HTMLElement | null>(null);
  function selectPersona(id: string, focusDetail = false) {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (focusDetail || window.matchMedia("(max-width: 650px)").matches) revealPersona(id);
    else {
      const url = new URL(window.location.href);
      url.searchParams.set("persona", id);
      window.history.pushState({}, "", url);
      window.dispatchEvent(new Event("sentrune-product-view"));
    }
  }
  function selectProblem(index: number) {
    changeScenario(index);
  }
  return (
    <section id="ai-collaboration" className="product-specialists product-section" aria-labelledby="product-specialist-title">
      <div className="wrap">
        <div className="product-section-heading"><h2 id="product-specialist-title">Specialist thinking.<br />One coherent investigation.</h2><p>Ask for a host reading, or follow a deeper investigation. The coordinator brings in relevant expertise, combines findings and makes the supporting evidence available for review.</p></div>
        <div className="product-routing-control"><strong>Change the problem. See the routing.</strong><div role="group" aria-label="Specialist routing scenario">{scenarios.map((item, index) => <button type="button" aria-pressed={scenario === index} key={item.id} onClick={() => selectProblem(index)}>{item.label}</button>)}</div></div>
        <div className="product-specialist-routing">
          <SpecialistRibbons scenario={current} active={person.id} />
          <div className="product-routing-origin"><GitBranch size={22} aria-hidden="true" /><strong>Coordinator</strong><p>{current.title}</p><span>Scope → select → synthesize</span></div>
          <div className="product-routing-specialists">{current.selected.map((id, index) => {
            const item = personas.find((entry) => entry.id === id)!;
            const evidenceIndex = ({ offline: [4, 1], memory: [2, 1, 3], disk: [4, 1, 2], errors: [4, 1, 4] } as const)[current.id as "offline" | "memory" | "disk" | "errors"][index];
            const evidence = current.evidence[evidenceIndex];
            return <button type="button" key={id} aria-label={item.name} aria-pressed={person.id === id} data-included="true" onClick={() => selectPersona(id, true)}><span><strong>{item.name}</strong><small><span>{evidence.label}</span><span>{evidence.value}</span></small></span><ArrowUpRight size={15} aria-hidden="true" /></button>;
          })}</div>
          <div className="product-routing-reason" aria-live="polite" aria-atomic="true"><strong>Evidence into understanding.</strong><p>{current.observation}</p><details><summary>Why these specialists?<ChevronDown size={14} aria-hidden="true" /></summary><p>{current.routing}</p><p>{current.held}</p></details><Link href={`?view=investigate&scenario=${current.id}#product-workspace`} className="product-routing-next">Explore this investigation<ArrowRight size={15} aria-hidden="true" /></Link></div>
        </div>
        <p className="product-routing-disclaimer">Illustrative routing · synthetic data. These are relevant roles for this question, not a required sequence or evidence that every persona is qualified for every task.</p>
        <div className="product-persona-jobs" role="group" aria-label="Explore specialists by customer job">{groups.map((item) => <button type="button" key={item.id} aria-pressed={group.id === item.id} onClick={() => selectPersona(item.ids[0])}>{item.label}</button>)}</div>
        <div className="product-persona-explorer">
          <div className="product-persona-list" role="tablist" aria-label={`${group.label} roles`} aria-orientation="vertical">{visible.map((item, index) => <button type="button" key={item.id} id={`product-persona-${item.id}`} role="tab" aria-selected={person.id === item.id} aria-controls="product-persona-panel" tabIndex={person.id === item.id ? 0 : -1} onClick={() => selectPersona(item.id)} onKeyDown={(event) => {
            let next = index;
            if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % visible.length;
            else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + visible.length - 1) % visible.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = visible.length - 1;
            else return;
            event.preventDefault();
            selectPersona(visible[next].id);
            requestAnimationFrame(() => document.getElementById(`product-persona-${visible[next].id}`)?.focus());
          }}><span><strong>{item.name}</strong><small>{item.stage}</small></span><ArrowRight size={15} aria-hidden="true" /></button>)}</div>
          <div className="product-persona-detail" id="product-persona-panel" role="tabpanel" tabIndex={-1} aria-labelledby={`product-persona-${person.id}`}><div className="product-persona-id"><code>{person.id}</code><span>{person.stage}</span></div><h3>{person.task}</h3><p>{person.body}</p><dl><div><dt>Works with</dt><dd>{person.evidence}</dd></div><div><dt>Authority boundary</dt><dd>{person.boundary}</dd></div></dl><p className="product-persona-boundary">Findings inform a human decision. Execution and fresh recovery verification remain separate; no universal persona sequence is implied.</p><button type="button" className="product-return" onClick={() => (trigger.current?.isConnected ? trigger.current : document.getElementById(`product-persona-${person.id}`))?.focus()}>Return to specialist choices <ArrowRight size={15} aria-hidden="true" /></button><Link className="inline" href="/docs/platform/specialists/">Read the persona and access reference <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
        <details className="product-persona-catalogue"><summary>All eleven role profiles <ChevronDown size={16} aria-hidden="true" /></summary><div>{personas.map((item) => <button type="button" key={item.id} onClick={() => selectPersona(item.id, true)}>{item.name}<ArrowRight size={15} aria-hidden="true" /></button>)}</div></details>
        <div className="product-specialists-footer"><p>Effective tools depend on the role, registration, context and policy. A persona name alone is never an access guarantee.</p><Link href="/docs/platform/ai-engineer/" className="inline">How the AI Engineer works <ArrowDown size={16} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
