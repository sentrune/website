"use client";

import Image from "next/image";
import { useState } from "react";
import { GuideTabs, Readings, type Facts } from "./Navigation";

const steps = [
  {
    label: "Detect",
    owner: "Edge",
    title: "The HTTPS check fails.",
    detail:
      "Edge keeps checking the web server on your Linux host. After a reload, three consecutive checks fail. Sentrune opens an incident and preserves the observation times.",
    facts: [
      ["Host", "web-03"],
      ["Service", "nginx.service"],
      ["TCP 443", "Connection refused"],
      ["Detection", "14:32:08 UTC"],
    ],
    next: "Collect evidence",
  },
  {
    label: "Evidence",
    owner: "Edge",
    title: "What changed during the reload?",
    detail:
      "Edge collects a limited set of read-only diagnostics. Your team can see the service state, a relevant journal entry and the listener check together.",
    facts: [
      ["E-01 · Unit", "Failed · exit code 1"],
      ["E-02 · Journal", "Port 443 already in use"],
      ["E-03 · Configuration", "Test passed"],
      ["E-04 · TCP 443", "No current listener"],
    ],
    next: "Follow the specialists",
  },
  {
    label: "Investigate",
    owner: "AI coordinator",
    title: "Two specialists trace the same failure.",
    detail:
      "The coordinator assigns operations and network specialists. The investigator connects the failed unit to the missing listener. On this critical incident, an AI critic challenges any claim the evidence can’t support.",
    facts: [
      ["Operations", "Unit failed during reload · E-01, E-02"],
      ["Network", "Listener absent · E-04"],
      ["Hypothesis", "A port conflict interrupted startup"],
      ["Critic", "The conflicting process is unknown"],
    ],
    next: "Inspect the proposal",
  },
  {
    label: "Proposal",
    owner: "AI reviewer",
    title: "Limit the restart to one service.",
    detail:
      "With the port now free and the configuration test passing, Sentrune proposes a restart. A separate AI reviewer checks the target and potential impact before your team sees the request.",
    facts: [
      ["Action", "Restart nginx.service"],
      ["Target", "web-03 only"],
      ["Risk", "Requests may fail during startup"],
      ["Authorization", "Still required"],
    ],
    next: "Review as an operator",
  },
  {
    label: "Approve",
    owner: "Your team",
    title: "Your team decides whether to proceed.",
    detail:
      "In this example, two different workspace administrators must sign the same request before it expires. Try each role or decline the restart. This simulation never contacts a real host.",
    facts: [
      ["Target", "web-03 · nginx.service"],
      ["Action", "Restart one service"],
      ["Expires", "14:39 UTC"],
    ],
    next: "Simulate first approval",
  },
  {
    label: "Execute",
    owner: "Edge",
    title: "Edge runs the approved restart.",
    detail:
      "Edge checks the target, policy and time window on the host before acting. The restart completes. Your team still needs a fresh check of the application itself.",
    facts: [
      ["Authorization", "2 of 2 signatures"],
      ["Policy", "Allowed for this target"],
      ["Execution", "14:34:08 UTC · completed"],
      ["Recovery", "Awaiting fresh checks"],
    ],
    next: "Verify recovery",
  },
  {
    label: "Verify",
    owner: "Independent verifier",
    title: "HTTPS is responding again.",
    detail:
      "The verifier checks the service, the listener and the HTTP endpoint independently of the restart result. Your team can inspect each pass before deciding to close the incident.",
    facts: [
      ["Unit", "Active"],
      ["TCP 443", "Listening"],
      ["GET /healthz", "200 OK · 38 ms"],
      ["Verification", "5 of 5 checks passed"],
    ],
    next: "Simulate a failed check",
  },
] as const;

const failed = {
  owner: "Independent verifier",
  title: "The process is running. HTTPS still fails.",
  detail:
    "A later HTTP check returns 502. The incident stays open with the new evidence attached. A further change would need a new proposal and fresh approval.",
  facts: [
    ["Unit", "Active"],
    ["TCP 443", "Listening"],
    ["GET /healthz", "502 Bad Gateway"],
    ["Verification", "Failed on check 4"],
  ] as const,
  next: "See a healthy result",
};

const declined = {
  owner: "Your team",
  title: "The service stays unchanged.",
  detail:
    "The restart request was declined. Edge continues checking the service. Your team can use the collected evidence to investigate further.",
  facts: [
    ["Decision", "Declined"],
    ["Target", "web-03 · nginx.service"],
    ["Restart", "Blocked"],
    ["Incident", "Open"],
  ] as const,
  next: "Restart the example",
};

export function Journey() {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<"pending" | "first" | "approved" | "declined">(
    "pending",
  );
  const [unsuccessful, setUnsuccessful] = useState(false);
  const approved = decision === "approved";
  const atGate = index === 4;
  const stopped = atGate && decision === "declined";
  const step = stopped ? declined : index === 6 && unsuccessful ? failed : steps[index];
  const facts: Facts =
    atGate && !stopped
      ? [...step.facts, ["Signatures", (approved ? 2 : decision === "first" ? 1 : 0) + " of 2"]]
      : step.facts;
  const buttonLabel =
    atGate && approved
      ? "View execution"
      : atGate && decision === "first"
        ? "Simulate second approval"
        : step.next;

  function reset() {
    setIndex(0);
    setDecision("pending");
    setUnsuccessful(false);
  }

  function next() {
    if (stopped) reset();
    else if (atGate && decision === "pending") setDecision("first");
    else if (index === 6) setUnsuccessful(!unsuccessful);
    else {
      if (atGate && decision === "first") setDecision("approved");
      setIndex(index + 1);
    }
  }

  const node = index === 2 || index === 3 ? "coordinator" : index === 6 ? "orders" : "host";
  const verified = index === 6 && !unsuccessful;
  const series = Array.from({ length: 20 }, (_, i) => {
    if (i < 5) return "passing";
    if (i < 15) return "failing";
    if (verified || (index === 6 && i < 18)) return "passing";
    if (index === 6 && i === 18) return "failing";
    return "pending";
  });

  return (
    <section className="wrap guide-journey" aria-label="Interactive incident walkthrough">
      <div className="guide-bar">
        <code>INC-2481 · nginx.service</code>
        <small>Illustrative example · synthetic data</small>
      </div>
      <GuideTabs
        id="workflow"
        name="Incident steps"
        labels={steps.map((step) => step.label)}
        selected={index}
        onSelect={setIndex}
        available={approved ? steps.length : 5}
      />
      <div
        id="workflow-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={"workflow-" + index}
        className="guide-stage"
      >
        <div className="guide-owner">
          <div aria-live="polite">
            <code>
              0{index + 1} / 07 · {step.owner}
            </code>
            <h2>{step.title}</h2>
            <p>{step.detail}</p>
          </div>
          <div className="guide-actions">
            <button className="pill green" type="button" onClick={next}>
              {buttonLabel} <span aria-hidden="true">→</span>
            </button>
            {atGate && !approved && !stopped && (
              <button type="button" className="guide-link" onClick={() => setDecision("declined")}>
                Decline restart
              </button>
            )}
          </div>
        </div>
        <div className="guide-evidence">
          <div className="guide-series">
            <Image
              key={node}
              src={"/atlas/" + node + ".webp"}
              width={node === "coordinator" ? 426 : 442}
              height={node === "coordinator" ? 293 : 285}
              alt=""
              loading="eager"
            />
            <div>
              <strong>
                {verified
                  ? "Recovery verified"
                  : index === 6
                    ? "Verification failed"
                    : index === 5
                      ? "Checking recovery"
                      : "HTTPS unavailable"}
              </strong>
              <div className="guide-pulses" aria-hidden="true">
                {series.map((state, i) => (
                  <i key={i} data-check={state} />
                ))}
              </div>
              <small>HTTPS checks · oldest first</small>
            </div>
          </div>
          <div aria-live="polite">
            <Readings facts={facts} />
          </div>
        </div>
      </div>
      <div className="guide-note">
        <small>
          {approved
            ? "You can revisit each step of the example."
            : "Execution and verification unlock after both simulated approvals."}
        </small>
        <button type="button" className="guide-link" onClick={reset}>
          Reset example
        </button>
      </div>
    </section>
  );
}
