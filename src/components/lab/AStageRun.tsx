"use client";

import { useId, useState, type KeyboardEvent } from "react";
import {
  coordinatorRunMeta,
  criticRun,
  dispatchedSpecialists,
  specialistRoster,
  teamStages,
} from "@/content/ai-team";

const domainLabel: Record<string, string> = {
  investigator: "Causality",
  sre: "Reliability",
  ops: "Services",
  compute: "CPU & memory",
  network: "Connectivity",
  disk: "Storage",
};

const evidenceReturn: Record<string, string | undefined> = {
  investigator: "INV-1",
  sre: undefined,
  ops: "OPS-1",
  compute: undefined,
  network: "NET-1",
  disk: undefined,
};

export function AStageRun() {
  const [active, setActive] = useState(2);
  const baseId = useId();
  const stage = teamStages[active];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = teamStages.length - 1;
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next !== active) {
      event.preventDefault();
      setActive(next);
      document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }
  }

  return (
    <div className="la-run">
      <div className="la-run-bar">
        <b>Coordinator run {coordinatorRunMeta.runId}</b>
        <span>{coordinatorRunMeta.workspace}</span>
        <span className="tag">Illustrative example · synthetic data</span>
      </div>
      <div className="la-run-body">
        <div className="la-stages" role="tablist" aria-label="Coordinator run stages" onKeyDown={onKeyDown}>
          {teamStages.map((item, index) => (
            <button
              key={item.id}
              id={`${baseId}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={index === active}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={index === active ? 0 : -1}
              className="la-stage-btn"
              onClick={() => setActive(index)}
            >
              <em>
                <span>{item.index}</span>
                <span>{item.at.replace(" UTC", "Z")}</span>
              </em>
              <b>{item.label}</b>
              <span>{item.short}</span>
            </button>
          ))}
          <div className="la-stages-foot">5 recorded stages · read-only run</div>
        </div>

        <div
          className="la-run-main"
          id={`${baseId}-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
        >
          <div className="la-run-time">
            STAGE {stage.index} · {stage.at}
          </div>
          <h3>{stage.summary}</h3>
          <div className="la-delegation" aria-label="Dispatch decision for this stage">
            <b>{stage.id === "intake" ? "Not yet dispatched" : "Dispatched"}</b>
            {specialistRoster.map((agent) => {
              const dispatched =
                stage.id !== "intake" && dispatchedSpecialists.includes(agent.id);
              return (
                <span key={agent.id} className={dispatched ? "on" : "off"}>
                  {agent.name.split(" ")[0]}
                </span>
              );
            })}
          </div>
          <div className="la-log">
            <b>coordinator</b> $ {stage.log}
          </div>
          <div className="la-artifacts">
            {stage.artifacts.map((artifact) => (
              <div className="la-artifact" key={artifact.id}>
                <span>{artifact.label}</span>
                <b>{artifact.value}</b>
                <i className={artifact.tone ?? ""} aria-hidden="true" />
              </div>
            ))}
          </div>
          <div className="la-run-foot">
            <i aria-hidden="true" />
            Read-only run · no host change · approval is a separate gate
          </div>
        </div>

        <aside className="la-roster" aria-label="Specialist evidence returns">
          <h4>Evidence returned · 3 findings</h4>
          {specialistRoster.map((agent) => {
            const evidence = evidenceReturn[agent.id];
            return (
              <div key={agent.id} className={`la-agent ${evidence ? "dispatched" : "held"}`}>
                <i aria-hidden="true" />
                <div>
                  <b>{agent.name}</b>
                  <span>{domainLabel[agent.id] ?? agent.domain}</span>
                </div>
                <em>{evidence ? evidence : "Held"}</em>
              </div>
            );
          })}
          <div className="la-critic">
            <em>Critic · critical severity</em>
            <b>{criticRun.verdict.replace(" and ", ", ")}</b>
          </div>
        </aside>
      </div>
    </div>
  );
}
