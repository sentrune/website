"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

const services = [
  ["Orders API", "orders.service", 8080, "/health"],
  ["Catalog API", "catalog.service", 9000, "/ready"],
  ["Mail worker", "mailer.service", null, null],
] as const;
export function Discovery() {
  const [chosen, choose] = useState(0);
  const [app, unit, port, path] = services[chosen];
  return (
    <section id="discovery" className="wrap split">
      <div className="lead">
        <h2>Discover what’s running on your Linux server.</h2>
        <p>
          Install Edge on a Linux server you own. A read-only scan finds
          applications, systemd services, listening ports and potential log
          sources. Choose the services your team depends on.
        </p>
        <details className="connect-guide">
          <summary>How do I connect a server?</summary>
          <p>
            Add the server in your workspace and install Edge on the host. Edge
            opens an authenticated outbound connection. Once the server appears
            online, run discovery and review the inventory.
          </p>
        </details>
        <a className="inline" href="#monitoring">
          Follow the Orders API history <ArrowRight size={18} />
        </a>
        <Link className="inline" href="/docs/start/first-service/">
          Prepare your first service <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <figure className="inventory">
        <div className="hostline">
          <strong>Discovered services</strong>
          <small>Read-only discovery</small>
        </div>
        <div className="service-tree">
          <div className="origin">
            <code>web-01</code>
            <span>Linux host</span>
          </div>
          <svg
            className="fork"
            viewBox="0 0 200 300"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {[50, 150, 250].map((y, i) => (
              <g key={y} stroke={chosen === i ? "var(--green)" : "var(--wire)"}>
                {Array.from({ length: 11 }, (_, j) => (
                  <path
                    key={j}
                    d={
                      "M0 " +
                      (130 + j * 4) +
                      " C104 " +
                      (130 + j * 4) +
                      " 96 " +
                      (y - 20 + j * 4) +
                      " 200 " +
                      (y - 20 + j * 4)
                    }
                    opacity={chosen === i ? 0.83 : 0.37}
                    strokeWidth="1.25"
                  />
                ))}
                {chosen === i && (
                  <path
                    d={"M0 150 C104 150 96 " + y + " 200 " + y}
                    strokeWidth="4"
                    className="scan-path"
                    pathLength={100}
                  />
                )}
              </g>
            ))}
          </svg>
          <div
            className="branches"
            role="group"
            aria-label="Choose a discovered service"
          >
            {services.map(([name, id], i) => (
              <button
                key={id}
                aria-controls="selected-checks"
                aria-pressed={i === chosen}
                onClick={() => choose(i)}
              >
                <span>{name}</span>
                <code>{id}</code>
                <span className="selector" aria-hidden="true">
                  {i === chosen && <Check size={15} />}
                </span>
              </button>
            ))}
          </div>
        </div>
        <figcaption>Illustrative example · synthetic data</figcaption>
        <div className="coverage" id="selected-checks" aria-live="polite">
          {port ? (
            <Monitor key={unit} app={app} unit={unit} port={port} path={path} />
          ) : (
            <>
              <strong>Mail worker · Discovered service</strong>
              <p>
                <code>{unit}</code> has no listening port. Inspect the service
                state and review its systemd journal as an agreed log source.
                Discovery is a snapshot. The service-monitor example requires
                a systemd unit, a local port and an HTTP path.
              </p>
            </>
          )}
        </div>
      </figure>
    </section>
  );
}
function Monitor({
  app,
  unit,
  port,
  path,
}: {
  app: string;
  unit: string;
  port: number;
  path: string;
}) {
  const [target, setTarget] = useState(path);
  const [watching, watch] = useState(false);
  const ready = target === path;
  return (
    <>
      <div className="monitor-head">
        <strong>{app} checks</strong>
        <button onClick={() => watch(!watching)}>
          {watching ? "Edit checks" : "Simulate monitoring"}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="monitor-config">
        <div>
          Service<code>{unit}</code>
        </div>
        <div>
          Local port<code>TCP {port}</code>
        </div>
        <label>
          Health path
          <select
            value={target}
            disabled={watching}
            onChange={(e) => setTarget(e.target.value)}
          >
            <option>{path}</option>
            <option>/status</option>
          </select>
        </label>
      </div>
      {watching ? (
        <div className="check-preview" data-missing={!ready}>
          <svg viewBox="0 0 180 32" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <rect
                key={i}
                x={i * 10}
                y={ready ? 5 + (i % 4) : 21}
                width="6"
                height={ready ? 26 - (i % 4) : 10}
                fill="currentColor"
                opacity={0.4 + i * 0.035}
              />
            ))}
          </svg>
          <div>
            <code>
              GET {target} · {ready ? "200 OK" : "404 Not Found"}
            </code>
            <p>
              {ready
                ? "Service active. The port is open and the local endpoint responds."
                : "The service and port are up. Try " +
                  path +
                  " for this application’s health check."}
            </p>
          </div>
        </div>
      ) : (
        <p>
          Edge checks the service, port and HTTP path on this host. Change the
          path to see how the result changes.
        </p>
      )}
    </>
  );
}
const decisions = {
  pending: [
    "Waiting for two approvals",
    "The action is blocked. Two different workspace admins must approve it, and neither can be the proposer.",
    "Approve as admin 1",
  ],
  first: [
    "One approval recorded",
    "The restart is still blocked. A second eligible admin must independently approve this exact action.",
    "Approve as admin 2",
  ],
  approved: [
    "Restart authorized",
    "Both admins approved. Edge checks the target, local policy and expiry before running the authorized action.",
    "Run approved restart",
  ],
  executed: [
    "Restart executed",
    "Edge restarted orders.service at 13:02 UTC. A successful command alone can’t confirm that the API is serving requests.",
    "Verify recovery",
  ],
  healthy: [
    "Recovery verified",
    "At 13:08 UTC, fresh checks confirm the process is active, the port is open and the endpoint is responding successfully.",
    "Reset example",
  ],
  unhealthy: [
    "Recovery needs review",
    "The service is running, but the endpoint still returns HTTP 503. Recovery remains unconfirmed. Any further change needs a new review.",
    "Reset example",
  ],
  declinedSecond: [
    "Restart declined",
    "The first approval is on record. The second admin declined, so no command ran.",
    "Reset example",
  ],
  declined: [
    "Restart declined",
    "No command ran. Your team can request more evidence or consider another action.",
    "Reset example",
  ],
} as const;
const advance = {
  pending: "first",
  first: "approved",
  approved: "executed",
  executed: "healthy",
  healthy: "pending",
  unhealthy: "pending",
  declinedSecond: "pending",
  declined: "pending",
} as const;
export function Decision() {
  const [stage, set] = useState<keyof typeof decisions>("pending");
  const primary = useRef<HTMLButtonElement>(null);
  const declined = stage === "declined" || stage === "declinedSecond";
  const [title, body, next] = decisions[stage];
  const waiting = stage === "pending" || stage === "first";
  const verified = stage === "healthy" || stage === "unhealthy";
  const allowed = stage === "approved" || stage === "executed" || verified;
  const passed = stage === "healthy";
  const results = [
    ["orders.service", "inactive", "active"],
    ["TCP 8080", "closed", "listening"],
    ["GET /health", "refused", passed ? "200 OK" : "503"],
  ];
  return (
    <section id="approval" className="ink-field">
      <div className="wrap">
        <div className="review-head lead">
          <div>
            <h2>You approve the change. Sentrune verifies recovery.</h2>
          </div>
          <p>
            Review a scoped proposal and its supporting evidence. An AI
            reviewer can assess scope and risk where the workflow calls for it.
            Your team authorizes the change. Fresh checks then establish
            whether the service recovered.
          </p>
        </div>
        <div className="replay-caption">
          <strong>
            Orders API · Replay the decision before the 13:02 restart
          </strong>
          <small>Illustrative example · synthetic data</small>
        </div>
        <div className="review-body">
          <div className="proposal">
            <code>Orders API &nbsp; / &nbsp; web-01</code>
            <h3>Restart orders.service</h3>
            <dl>
              <div>
                <dt>Evidence</dt>
                <dd>Inactive unit, closed port, refused HTTP connection</dd>
              </div>
              <div>
                <dt>AI review</dt>
                <dd>
                  Requests may fail during startup. The cause remains unknown.
                </dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>One service on one host, valid until 13:10 UTC</dd>
              </div>
            </dl>
          </div>
          <div className="verdict">
            <div aria-live="polite" aria-atomic="true">
              <div className="votes">
                {["Admin 1", "Admin 2"].map((name, i) => {
                  const voted =
                    allowed ||
                    (i === 0 &&
                      (stage === "first" || stage === "declinedSecond"));
                  const rejected =
                    declined && i === (stage === "declinedSecond" ? 1 : 0);
                  const result = voted
                    ? "Approved"
                    : rejected
                      ? "Declined"
                      : declined
                        ? "Skipped"
                        : "Pending";
                  return (
                    <span key={name} data-vote={result}>
                      {voted ? (
                        <Check size={16} aria-hidden="true" />
                      ) : rejected ? (
                        <X size={16} aria-hidden="true" />
                      ) : (
                        <i />
                      )}
                      {name} · {result}
                    </span>
                  );
                })}
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
            <div className="decision-actions">
              <button
                className="pill green"
                ref={primary}
                onClick={() => set(advance[stage])}
              >
                {next}
                <ArrowRight size={17} />
              </button>
              {(waiting || stage === "approved" || stage === "executed") && (
                <button
                  onClick={() => {
                    set(
                      stage === "executed"
                        ? "unhealthy"
                        : stage === "approved"
                          ? "pending"
                          : stage === "first"
                            ? "declinedSecond"
                            : "declined",
                    );
                    primary.current?.focus({ preventScroll: true });
                  }}
                >
                  {waiting
                    ? "Decline"
                    : stage === "approved"
                      ? "Reset example"
                      : "Test an HTTP 503"}
                </button>
              )}
            </div>
            {waiting && (
              <small className="role-note">
                Simulating workspace admin {stage === "first" ? "2" : "1"} ·
                synthetic data
              </small>
            )}
          </div>
        </div>
        <div className="receipts" aria-live="polite" aria-atomic="true">
          <div className="recovery-title">
            <h3>Independent recovery checks</h3>
            <span>
              {verified
                ? passed
                  ? "Verified at 13:08 UTC"
                  : "Alternate outcome · 13:08 UTC"
                : declined
                  ? "No restart · checks skipped"
                  : stage === "executed"
                    ? "Restart complete · ready to verify"
                    : "Awaiting restart"}
            </span>
          </div>
          {(stage === "executed" || verified) && (
            <div className="outcome-compare" data-status={stage}>
              <div>
                <strong>
                  {!verified
                    ? "Command complete. Recovery unconfirmed."
                    : passed
                      ? "The API is serving requests again."
                      : "The process is back. Requests still fail."}
                </strong>
                <p>
                  {!verified
                    ? "Run fresh checks to see what a request to the API returns."
                    : passed
                      ? "The service, TCP port and HTTP endpoint passed their checks."
                      : "Keep the incident open. Investigate the HTTP 503 before considering another change."}
                </p>
              </div>
              {verified && (
                <button onClick={() => set(passed ? "unhealthy" : "healthy")}>
                  Compare HTTP {passed ? "503" : "200"}{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
          {results.map(([name, before, after], i) => {
            const recovered = verified && (passed || i !== 2);
            return (
              <div
                className="test-row"
                key={name}
                data-result={
                  !verified ? "pending" : recovered ? "pass" : "fail"
                }
              >
                <code>{name}</code>
                <span>{before}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 560 36"
                  preserveAspectRatio="none"
                >
                  {Array.from({ length: 68 }, (_, j) => {
                    const fresh = j >= 34;
                    const height = fresh && recovered ? 30 : 8;
                    return (
                      <rect
                        key={j}
                        x={j * 8 + (fresh ? 19 : 0)}
                        y={33 - height}
                        height={height}
                        width="4.6"
                        rx="1"
                        fill={
                          !fresh
                            ? "var(--fail)"
                            : !verified
                              ? "var(--rule)"
                              : "currentColor"
                        }
                        opacity={fresh && verified ? 1 : 0.68}
                      />
                    );
                  })}
                  <path
                    d="M280 0V36"
                    stroke="var(--wire)"
                    strokeDasharray="3 3"
                  />
                </svg>
                <strong>
                  {verified &&
                    (recovered ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <X size={16} aria-hidden="true" />
                    ))}
                  {verified ? after : declined ? "Skipped" : "Pending"}
                </strong>
              </div>
            );
          })}
        </div>
        <div className="review-foot">
          <small>Illustrative example · synthetic data</small>
          <a className="inline" href="/how-it-works/">
            Explore the complete workflow <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

const connections = [
  [
    "Edge",
    "Your Linux host",
    "collects scoped diagnostics and checks each authorized action against local policy.",
    "Edge opens an outbound connection and sends the monitored service state.",
  ],
  [
    "Frontier",
    "Authenticated tunnel",
    "brokers the authenticated connection between your server and Sentrune.",
    "Frontier carries the check through the tunnel that Edge opened.",
  ],
  [
    "Manager",
    "Workspace controls",
    "manages identity, policy and approvals, and records actions for audit.",
    "Manager receives the check in your workspace. Your team can review the evidence.",
  ],
];
export function Architecture() {
  const [step, inspect] = useState(0);
  return (
    <section id="architecture" className="wrap split">
      <div className="lead">
        <h2>Keep control of your Linux environment.</h2>
        <p>
          Your servers stay in your account. Edge initiates the connection from
          inside your environment, so you don’t have to open an inbound port for
          Sentrune.
        </p>
        <div className="path-trace" aria-live="polite">
          <code>
            {connections[step][0]} · {connections[step][1]}
          </code>
          <p>{connections[step][3]}</p>
        </div>
        <button className="inline" onClick={() => inspect((step + 1) % 3)}>
          {step === 2
            ? "Trace another check"
            : "Follow the check to " + connections[step + 1][0]}{" "}
          <ArrowRight size={18} />
        </button>
        <a className="inline" href="/security/#security-connection-title">
          Inspect the connection and data boundaries <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <figure
        className="boundary"
        aria-label="How a check travels from your server to your workspace"
      >
        <div className="owners">
          <strong>Your Linux host</strong>
          <strong>Sentrune</strong>
        </div>
        <div className="tunnel" data-step={step}>
          <svg viewBox="0 0 660 232" fill="none" aria-hidden="true">
            <path d="M220 0V232" stroke="var(--wire)" strokeDasharray="4 6" />
            <g transform="translate(0,42) skewY(-7)">
              {[0, 1, 2].map((i) => (
                <g key={i} stroke={step === i ? "var(--green)" : "var(--wire)"}>
                  {Array.from({ length: 15 }, (_, j) => {
                    const offset = (j - 7) * 7;
                    const path = [
                      "M53 " +
                        (114 + offset * 1.48) +
                        " C135 " +
                        (114 + offset * 1.48) +
                        " 168 " +
                        (114 + offset * 0.57) +
                        " 258 " +
                        (114 + offset * 0.57),
                      "M258 " + (114 + offset * 0.57) + " H418",
                      "M418 " +
                        (114 + offset * 0.57) +
                        " C514 " +
                        (114 + offset * 0.57) +
                        " 536 " +
                        (114 + offset * 1.48) +
                        " 607 " +
                        (114 + offset * 1.48),
                    ][i];
                    return (
                      <path
                        key={j}
                        d={path}
                        opacity={i === step ? 1 : 0.67}
                        strokeWidth={i === step ? 1.7 : 1.2}
                      />
                    );
                  })}
                  {i === 1
                    ? Array.from({ length: 21 }, (_, j) => (
                        <ellipse
                          key={j}
                          cx={255 + j * 8}
                          cy="114"
                          rx="17"
                          ry="59"
                          opacity={j === 0 || j === 20 ? 1 : 0.48}
                          strokeWidth={j === 0 || j === 20 ? 2.5 : 1}
                        />
                      ))
                    : Array.from({ length: 12 }, (_, j) => (
                        <path
                          key={j}
                          d={
                            i === 0
                              ? "M69 36 H39 V192 H69"
                              : "M591 36 H621 V192 H591"
                          }
                          transform={
                            "translate(" +
                            (i === 0 ? -j * 2 : j * 2) +
                            " " +
                            j * 1.7 +
                            ")"
                          }
                          opacity={1 - j * 0.08}
                          strokeWidth={j === 0 ? 3 : 1.1}
                        />
                      ))}
                </g>
              ))}
              <path
                key={step}
                className="check-trace"
                d="M53 114H607"
                pathLength={100}
                stroke="var(--green)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {[112, 335, 554].map((x, i) => (
                <g key={x} transform={"translate(" + x + " 114)"}>
                  <circle
                    r="22"
                    fill={step === i ? "var(--green)" : "var(--paper)"}
                    stroke="var(--green)"
                  />
                  <path
                    d="M-11 0H10M1 -9L10 0L1 9"
                    stroke={step === i ? "var(--on)" : "var(--green)"}
                    strokeWidth="2.5"
                  />
                </g>
              ))}
            </g>
          </svg>
        </div>
        <div
          className="connection-tabs"
          role="group"
          aria-label="Inspect the outbound connection"
        >
          {connections.map(([name, place], i) => (
            <button
              key={name}
              onClick={() => inspect(i)}
              aria-pressed={step === i}
            >
              <strong>{name}</strong>
              <span>{place}</span>
            </button>
          ))}
        </div>
        <figcaption aria-live="polite">
          <strong>{connections[step][0]}</strong> {connections[step][2]}
        </figcaption>
      </figure>
    </section>
  );
}
