"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  authorizeChecks,
  detectTimeline,
  investigateProbes,
  rejectedCauses,
  syntheticIncidentMeta,
  verificationDeltas,
} from "@/content/incident-v2";
import { governedRemediation } from "@/content/hero-incident";

const phases = [
  {
    id: "detect",
    index: "01",
    label: "Detect & collect",
    at: "14:32:08 UTC",
    title: "Four host signals become one scoped incident.",
    summary:
      "Edge records unit state, listener loss and failed health checks on one host. Sentrune correlates them into a single incident instead of three unrelated pages.",
  },
  {
    id: "investigate",
    index: "02",
    label: "Investigate",
    at: "14:32:09–55 UTC",
    title: "Read-only probes establish a likely cause.",
    summary:
      "Allowlisted diagnostics inspect the unit, journal, sockets, configuration, certificate and disk. Hypotheses cite exact probe IDs; false leads are ruled out with evidence.",
  },
  {
    id: "authorize",
    index: "03",
    label: "Review & authorize",
    at: "14:32:12 UTC",
    title: "A scoped proposal waits for a human signature.",
    summary:
      "Policy checks the action, target and blast radius. A separate reviewer assesses the change. The investigation worker that prepared the proposal cannot approve it.",
  },
  {
    id: "verify",
    index: "04",
    label: "Execute & verify",
    at: "14:36:14 UTC",
    title: "Recovery is confirmed with fresh evidence.",
    summary:
      "Edge executes only the authorized action. A separate verifier runs fresh probes across a stabilization window; an exit code alone does not close the incident.",
  },
] as const;

type PhaseId = (typeof phases)[number]["id"];

export function IncidentExplorer() {
  const [active, setActive] = useState<PhaseId>("detect");
  const baseId = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = phases.findIndex((phase) => phase.id === active);
  const phase = phases[activeIndex];

  function select(index: number) {
    const next = (index + phases.length) % phases.length;
    setActive(phases[next].id);
    tabs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        select(activeIndex + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        select(activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(phases.length - 1);
        break;
      default:
        break;
    }
  }

  return (
    <div className="hp-explorer">
      <div
        className="hp-phases"
        role="tablist"
        aria-label="Incident phases"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
      >
        {phases.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            id={`${baseId}-tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={item.id === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={item.id === active ? 0 : -1}
            className="hp-phase"
            onClick={() => setActive(item.id)}
          >
            <em>{item.index}</em>
            <div>
              <b>{item.label}</b>
              <span>{item.at}</span>
            </div>
          </button>
        ))}
      </div>

      <div
        className="hp-case"
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
      >
        <div className="hp-case-top">
          <span>
            INC-{syntheticIncidentMeta.id.replace("INC-", "")} ·{" "}
            {syntheticIncidentMeta.service} · {syntheticIncidentMeta.host}
          </span>
          <b>Illustrative case · synthetic data</b>
        </div>

        <h3>{phase.title}</h3>
        <p>{phase.summary}</p>

        {active === "detect" ? <Detect /> : null}
        {active === "investigate" ? <Investigate /> : null}
        {active === "authorize" ? <Authorize /> : null}
        {active === "verify" ? <Verify /> : null}
      </div>
    </div>
  );
}

function Detect() {
  return (
    <>
      <p className="hp-case-note">
        Observed signals · no host mutation
      </p>
      <div className="hp-signals">
        {detectTimeline.map((signal) => (
          <div
            key={signal.offset}
            className={`hp-signal${signal.tone === "crit" ? " crit" : ""}`}
          >
            <time>{signal.offset}</time>
            <b>{signal.signal}</b>
            <span>{signal.detail}</span>
          </div>
        ))}
      </div>
      <div className="hp-verified">
        <b>One incident</b>
        <span>
          Unit failure, lost listener and failed health probe correlate to
          INC-2481 on one host, not three separate alerts.
        </span>
      </div>
    </>
  );
}

function Investigate() {
  return (
    <>
      <p className="hp-case-note">
        6 allowlisted read-only probes · size-capped and redacted before analysis
      </p>
      <div className="hp-probes">
        {investigateProbes.slice(0, 5).map((probe) => (
          <div className="hp-probe" key={probe.id}>
            <span className="id">{probe.id}</span>
            <div>
              <code>{probe.cmd}</code>
              <small>{probe.out}</small>
            </div>
            <span className={`tag${probe.tone === "crit" ? " crit" : ""}`}>
              {probe.tone === "ok" ? "Cleared" : "Observed"}
            </span>
          </div>
        ))}
      </div>
      <div className="hp-hypothesis">
        <em>Probable root cause · AI hypothesis, not verified</em>
        <p>
          Reload socket race on :443. The incoming worker exited while the
          previous worker was still draining.
        </p>
      </div>
      <div className="hp-rejected">
        <span>Ruled out · configuration (E-03)</span>
        <span>certificate expiry (E-05)</span>
        <span>disk pressure (E-06)</span>
      </div>
      <p className="hp-case-note">
        {rejectedCauses.length} false leads eliminated with cited probes.
      </p>
    </>
  );
}

function Authorize() {
  return (
    <>
      <p className="hp-case-note">
        Proposal {governedRemediation.proposalId} ·{" "}
        {governedRemediation.action.toLowerCase()} · workspace{" "}
        {governedRemediation.workspace}
      </p>
      <div className="hp-checks">
        {authorizeChecks.map((check, index) => (
          <div className="hp-check" key={check.label}>
            <span className="n">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <b>{check.label}</b>
              <span>{check.detail}</span>
            </div>
            <em className={check.status === "Passed" ? "" : "pending"}>
              {check.status}
            </em>
          </div>
        ))}
      </div>
      <div className="hp-proposal">
        <em>Pending human authorization</em>
        <b>
          {governedRemediation.targetHost} ·{" "}
          {governedRemediation.targetUnit}
        </b>
        <p>
          Medium risk · {governedRemediation.blastRadius} blast radius · one
          allowlisted action · {governedRemediation.expiresAt} expiry.
        </p>
        <div className="hp-signature">
          <b>Workspace Admin signature required</b>
          <span>Proposer cannot self-approve · execution has not started</span>
        </div>
      </div>
    </>
  );
}

function Verify() {
  return (
    <>
      <p className="hp-case-note">
        Authorized action · edge-verified grant · 120-second stabilization
        window
      </p>
      <div className="hp-verify">
        <div className="hp-verify-row" aria-hidden="true">
          <span />
          <span className="before">Before</span>
          <span className="after">After</span>
        </div>
        {verificationDeltas.map((row) => (
          <div className="hp-verify-row" key={row.metric}>
            <b>{row.metric}</b>
            <span className="before">{row.before}</span>
            <span className="after">{row.after}</span>
          </div>
        ))}
      </div>
      <div className="hp-verified">
        <span className="hp-chip ok">Verified</span>
        <b>Recovered {syntheticIncidentMeta.recoveredAt}</b>
        <span>
          Fresh probes confirm recovery; the incident closes only after
          independent verification.
        </span>
      </div>
    </>
  );
}
