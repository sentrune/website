"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { GuideTabs, Readings } from "./Navigation";

const layers = [
  {
    name: "Edge",
    heading: "See what’s running on your host.",
    detail:
      "Edge checks the Linux services, ports and application endpoints you configure. When a check fails, it collects a limited set of diagnostics on that host.",
    scope: "Your Linux host",
  },
  {
    name: "Frontier",
    heading: "Keep inbound ports closed.",
    detail:
      "Edge opens an authenticated outbound connection to Frontier. That connection carries check results and authorized requests between your host and Sentrune.",
    scope: "Authenticated tunnel",
  },
  {
    name: "Manager",
    heading: "Keep your team in control.",
    detail:
      "Manager coordinates investigations and records policy decisions, approvals and results. Edge checks authorization on the host before it runs an approved action.",
    scope: "Policy and approvals",
  },
];

export function Topology() {
  const [active, setActive] = useState(0);
  return (
    <section className="guide-topology" aria-label="How Sentrune connects to your host">
      <div className="guide-map" data-layer={active}>
        <div className="guide-route" aria-hidden="true">
          <i />
          <i />
        </div>
        {layers.map((layer, index) => (
          <button
            type="button"
            key={layer.name}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <span className="guide-shape">
              {index === 1 ? (
                <span className="guide-tunnel" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                <Image
                  src={index ? "/atlas/coordinator.webp" : "/atlas/host.webp"}
                  alt=""
                  width={index ? 426 : 442}
                  height={index ? 293 : 285}
                  loading="eager"
                />
              )}
            </span>
            <strong>{layer.name}</strong>
            <span>{layer.scope}</span>
          </button>
        ))}
      </div>
      <div className="guide-caption" aria-live="polite">
        <h2>{layers[active].heading}</h2>
        <p>{layers[active].detail}</p>
      </div>
    </section>
  );
}

const views = [
  {
    id: "monitoring",
    label: "Monitoring",
    aliases: ["overview", "monitor", "services", "fleet"],
    title: "One service needs attention.",
    description:
      "A web check is failing while the database and API still respond. Start with the affected host and service.",
    rows: [
      ["pg-01", "PostgreSQL", "TCP 5432", "Listening"],
      ["api-02", "Checkout API", "GET /health", "200 OK"],
      ["cache-01", "Redis", "TCP 6379", "Listening"],
      ["web-03", "nginx.service", "TCP 443", "No listener"],
    ],
    columns: ["Host", "Service", "Check", "Result"],
    next: "Inspect incident",
  },
  {
    id: "incident",
    label: "Incident",
    aliases: ["incidents", "investigation", "evidence"],
    title: "What happened on web-03?",
    description:
      "The unit failed during a reload. A conflict on port 443 could explain the failure. The evidence doesn’t identify the other process.",
    rows: [
      ["E-01", "Unit", "nginx.service", "Failed"],
      ["E-02", "Journal", "Bind on 443", "Address in use"],
      ["E-03", "Config test", "nginx", "Passed"],
      ["E-04", "Listener", "TCP 443", "Absent"],
    ],
    columns: ["Source", "Probe", "Target", "Finding"],
    next: "Inspect approval",
  },
  {
    id: "approval",
    label: "Approval",
    aliases: ["approvals", "proposal", "remediation"],
    title: "One restart on one host.",
    description:
      "The AI reviewer checked the proposed scope. Two workspace administrators then authorized this specific restart in the example record.",
    rows: [
      ["14:33:27", "Target", "web-03", "nginx.service"],
      ["14:33:30", "Action", "Restart unit", "Reviewed"],
      ["14:33:42", "Admin A", "Approval", "Signed"],
      ["14:33:48", "Admin B", "Approval", "Signed"],
    ],
    columns: ["Time · UTC", "Record", "Detail", "Value"],
    next: "Check recovery",
  },
  {
    id: "verification",
    label: "Verification",
    aliases: ["verify", "recovery"],
    title: "Is the service healthy again?",
    description:
      "After the authorized restart, fresh probes checked the unit, listener and HTTP endpoint over time. The team can review each result before closing the incident.",
    rows: [
      ["14:34:14", "Active", "Listening", "200 · 41 ms"],
      ["14:34:44", "Active", "Listening", "200 · 36 ms"],
      ["14:35:14", "Active", "Listening", "200 · 44 ms"],
      ["14:35:44", "Active", "Listening", "200 · 39 ms"],
      ["14:36:14", "Active", "Listening", "200 · 38 ms"],
    ],
    columns: ["Time · UTC", "Unit", "TCP 443", "HTTP"],
    next: "Trace the decision",
  },
  {
    id: "audit",
    label: "Audit",
    aliases: ["history"],
    title: "See who approved the change.",
    description:
      "The audit history connects the findings to the people who authorized the restart, the host that performed it and the independent verification result.",
    rows: [
      ["14:32:08", "Edge", "Detection", "INC-2481"],
      ["14:33:26", "Investigator", "Findings", "Recorded"],
      ["14:33:48", "Admins A + B", "Approval", "Signed"],
      ["14:34:08", "Edge", "Restart", "Completed"],
      ["14:36:14", "Verifier", "Recovery", "Verified"],
    ],
    columns: ["Time · UTC", "Actor", "Event", "Record"],
    next: "Back to monitoring",
  },
];

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener("workbenchview", listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("workbenchview", listener);
  };
}

function currentView() {
  const id = new URLSearchParams(window.location.search).get("view") ?? "";
  return Math.max(
    0,
    views.findIndex((view) => view.id === id || view.aliases.includes(id)),
  );
}

function selectView(index: number) {
  if (index === currentView()) return;
  const url = new URL(window.location.href);
  url.searchParams.set("view", views[index].id);
  window.history.pushState(null, "", url);
  window.dispatchEvent(new Event("workbenchview"));
}

export function Workbench() {
  const selected = useSyncExternalStore(subscribe, currentView, () => 0);
  const view = views[selected];
  return (
    <section id="workbench" className="guide-workbench">
      <div className="wrap">
        <div className="guide-bar">
          <h2>Explore an on-call workspace</h2>
          <small>Illustrative example · synthetic data</small>
        </div>
        <GuideTabs
          id="workbench-view"
          name="Workspace view"
          labels={views.map((v) => v.label)}
          selected={selected}
          onSelect={selectView}
        />
        <div
          className="guide-record"
          id="workbench-view-panel"
          role="tabpanel"
          aria-labelledby={"workbench-view-" + selected}
          tabIndex={0}
        >
          <div>
            <code>{selected === 0 ? "4 configured checks" : "INC-2481 · web-03"}</code>
            <h3>{view.title}</h3>
            <p>{view.description}</p>
            <button
              type="button"
              className="guide-link"
              onClick={() => selectView((selected + 1) % views.length)}
            >
              {view.next} <span aria-hidden="true">→</span>
            </button>
          </div>
          <table key={view.id} aria-label={view.label + " example"}>
            <thead>
              <tr>
                {view.columns.map((column) => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {view.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((value, i) => (
                    <td key={i} data-label={view.columns[i]}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const questions = [
  {
    prompt: "Can the database take more connections?",
    answer:
      "PostgreSQL is using 41 of 200 connections. There’s room for more connections at this snapshot. Check demand during a peak period before changing pool limits.",
    facts: [
      ["Host", "pg-01"],
      ["Unit", "Active"],
      ["Connections", "41 of 200"],
    ],
  },
  {
    prompt: "Are cache warnings affecting checkout?",
    answer:
      "Redis recorded a burst of client timeouts. Checkout’s health check still passes. These observations alone can’t establish whether individual orders were affected.",
    facts: [
      ["Cache host", "cache-01"],
      ["Timeouts", "18 in 60 seconds"],
      ["Checkout API", "200 OK · 19 ms"],
    ],
  },
] as const;

export function Questions() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="wrap guide-questions">
      <div>
        <h2>Ask about a service before you make a change.</h2>
        <p>
          Sentrune uses read-only checks to answer operational questions. Try one of these examples.
        </p>
        {questions.map(({ prompt }, i) => (
          <button
            key={prompt}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            {prompt}
            <span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <code>Sentrune · Read-only investigation</code>
        <h3>{questions[selected].answer}</h3>
        <Readings facts={questions[selected].facts} />
        <small>Illustrative example · synthetic data</small>
      </div>
    </section>
  );
}

export function GuideEnd({ journey = false }: { journey?: boolean }) {
  return (
    <section className="guide-end">
      <div className="wrap">
        <h2>
          {journey ? "Try the workflow with your team." : "Explore Sentrune on your Linux host."}
        </h2>
        <div>
          <Link href="/early-access/" className="pill green">
            Request a guided pilot <span aria-hidden="true">→</span>
          </Link>
          <Link className="guide-link" href={journey ? "/security/" : "/how-it-works/"}>
            {journey ? "Explore security" : "See how it works"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
