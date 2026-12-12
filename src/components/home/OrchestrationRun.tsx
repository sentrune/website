import {
  coordinatorRunMeta,
  criticRun,
  dispatchedSpecialists,
  specialistRoster,
  teamStages,
} from "@/content/ai-team";

const evidence: Record<string, { id: string; finding: string }> = {
  ops: { id: "OPS-1", finding: "Unit failed · exit 1" },
  network: { id: "NET-1", finding: "No listener on :443" },
  investigator: { id: "INV-1", finding: "Reload → exit → no listener" },
};

const held = specialistRoster.filter(
  (agent) => !dispatchedSpecialists.includes(agent.id),
);

export function OrchestrationRun() {
  const stage = teamStages[2];

  return (
    <div className="hp-orch">
      <div className="hp-orch-stages" aria-label="Coordinator run stages">
        {teamStages.map((item) => (
          <div
            key={item.id}
            className={`hp-orch-stage${item.id === stage.id ? " on" : ""}`}
          >
            <em>
              <span>{item.index}</span>
              <span>{item.at.replace(" UTC", "Z")}</span>
            </em>
            <b>{item.label}</b>
            <span>{item.short}</span>
          </div>
        ))}
        <div className="hp-orch-policy">
          <div>
            <span>Tools</span>
            <b>Read-only</b>
          </div>
          <div>
            <span>Host changes</span>
            <b>None</b>
          </div>
          <div>
            <span>Approval</span>
            <b>Not requested</b>
          </div>
        </div>
      </div>

      <div className="hp-orch-main">
        <div className="hp-orch-kicker">
          Stage {stage.index} · {stage.at} · {coordinatorRunMeta.severity}
        </div>
        <h3>{stage.summary}</h3>
        <p>
          The coordinator records every routing decision. Specialists return
          cited findings; the coordinator reconciles them into one investigation.
        </p>

        <div className="hp-flow">
          <div className="hp-node coord">
            <div>
              <b>Coordinator</b>
              <span>Classifies the incident, scopes the run, routes work</span>
            </div>
            <em>{coordinatorRunMeta.runId}</em>
          </div>

          <div className="hp-flow-label">Dispatched · 3</div>
          {specialistRoster
            .filter((agent) => dispatchedSpecialists.includes(agent.id))
            .map((agent) => {
              const item = evidence[agent.id];
              return (
                <div className="hp-node" key={agent.id}>
                  <div>
                    <b>{agent.name}</b>
                    <span>{item.finding}</span>
                  </div>
                  <em>{item.id}</em>
                </div>
              );
            })}

          <div className="hp-flow-label">Held · {held.length}</div>
          <div className="hp-held-row">
            {held.map((agent) => (
              <div className="hp-node held" key={agent.id}>
                <div>
                  <b>{agent.name}</b>
                  <span>Not relevant to this failure</span>
                </div>
                <em>Held</em>
              </div>
            ))}
          </div>

          <div className="hp-flow-label">Synthesis</div>
          <div className="hp-node synth">
            <div>
              <b>One evidence-backed diagnosis</b>
              <span>Reload race → worker exit → lost listener</span>
            </div>
            <em>Confidence 0.91</em>
          </div>
        </div>

        <div className="hp-orch-next">
          Next gate → separate reviewer checks scope and blast radius → human
          authorization
        </div>
      </div>

      <aside className="hp-orch-side">
        <h4>Run record</h4>
        <div className="hp-run-kv">
          <div>
            <span>Workspace</span>
            <b>{coordinatorRunMeta.workspace}</b>
          </div>
          <div>
            <span>Host</span>
            <b>{coordinatorRunMeta.host}</b>
          </div>
          <div>
            <span>Severity</span>
            <b>{coordinatorRunMeta.severity}</b>
          </div>
          <div>
            <span>Opened</span>
            <b>{coordinatorRunMeta.openedAt}</b>
          </div>
          <div>
            <span>Dispatched</span>
            <b>{coordinatorRunMeta.dispatchAt}</b>
          </div>
          <div>
            <span>Returns</span>
            <b>3 of 6 specialists</b>
          </div>
        </div>

        <div className="hp-verdict">
          <em>Critic · critical severity</em>
          <b>{criticRun.verdict.replace(" and ", ", ")} · no severe gap</b>
        </div>

        <div className="hp-review">
          <em>Reviewer · next gate</em>
          Scope, blast radius and rollback implications are checked separately
          from the investigation.
        </div>

        <div className="hp-handoff">
          <em>Prepared for review</em>
          <b>rmd-117 · restart_systemd_service</b>
          <span>
            Awaiting a separate reviewer, then a human signature. No execution
            has been dispatched.
          </span>
        </div>

        <div className="hp-orch-foot">
          Read-only run · no host change · synthetic data
        </div>
      </aside>
    </div>
  );
}
