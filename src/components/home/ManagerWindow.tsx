import { LockKeyhole, Terminal } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { consoleOrg, governedRemediation } from "@/content/hero-incident";
import { surfaceIncident as incident } from "@/content/product-surfaces";

type SideItem = {
  label: string;
  count?: string;
  active?: boolean;
  warn?: boolean;
};

const sidebar: ReadonlyArray<{ label: string; items: readonly SideItem[] }> = [
  {
    label: "Workspace",
    items: [
      { label: "Overview" },
      { label: "Infrastructure" },
      { label: "Topology" },
      { label: "Services" },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Incidents", count: "1", active: true },
      { label: "Approvals", count: "1", warn: true },
      { label: "AI investigations" },
      { label: "Audit log" },
    ],
  },
];

export function ManagerWindow() {
  const criticalProbes = incident.evidence.slice(0, 2);
  const ruledOutProbes = incident.evidence.slice(2);

  return (
    <div className="hp-console">
      <div className="hp-console-bar">
        <span className="hp-console-brand">
          <LogoMark decorative />
          Manager
        </span>
        <span className="hp-console-crumb">
          {consoleOrg.workspace} <span>/</span> Operations <span>/</span> Incidents{" "}
          <b>#{incident.id}</b>
        </span>
        <span className="hp-count">
          <i aria-hidden="true" />1 incident
        </span>
        <span className="hp-count warn">
          <i aria-hidden="true" />1 approval
        </span>
        <span className="hp-console-avatar" aria-hidden="true">DM</span>
      </div>

      <div className="hp-console-body">
        <div className="hp-side">
          <div className="hp-side-ws">
            <span>PE</span>
            <div>
              <b>{consoleOrg.workspace}</b>
              <em>{consoleOrg.subtitle}</em>
            </div>
          </div>

          {sidebar.map((group) => (
            <div className="hp-side-group" key={group.label}>
              <span className="hp-side-label">{group.label}</span>
              {group.items.map((item) => (
                <span
                  key={item.label}
                  className={`hp-side-item${item.active ? " active" : ""}`}
                >
                  <i aria-hidden="true" />
                  {item.label}
                  {item.count ? (
                    <b className={item.warn ? "warn" : ""}>{item.count}</b>
                  ) : null}
                </span>
              ))}
            </div>
          ))}

          <div className="hp-side-group">
            <span className="hp-side-label">Recent</span>
            <div className="hp-side-recent">
              <span>Diagnose #2481</span>
              <span>Review rmd-117</span>
              <span>Verify web-edge-03</span>
            </div>
          </div>

          <div className="hp-side-user">
            <span className="hp-console-avatar" aria-hidden="true">DM</span>
            <div>
              <b>{consoleOrg.operator}</b>
              <em>{consoleOrg.operatorRole}</em>
            </div>
          </div>
        </div>

        <div className="hp-main">
          <div className="hp-inc-header">
            <div className="hp-meta">
              <span className="hp-chip crit">Critical</span>
              <span className="hp-chip">Open</span>
              <span>
                {incident.displayId} · {incident.service}
              </span>
            </div>

            <p className="hp-inc-title">{incident.title}</p>
            <div className="hp-inc-sub">
              <span>
                Host <b>{incident.host}</b>
              </span>
              <span>
                Detected <b>{incident.detectedAt}</b>
              </span>
              <span>
                Occurrences <b>4</b>
              </span>
              <span>
                Edge <b>outbound TLS</b>
              </span>
            </div>
          </div>

          <ol className="hp-journey" aria-label="Incident stages">
            {incident.journey.map(([index, label, status, state]) => {
              const stepState = state || "todo";
              const showStatus =
                stepState === "current" || status.startsWith("blocked");
              return (
                <li
                  key={index}
                  data-state={stepState}
                  title={`${index} ${label} — ${status}`}
                >
                  <span className="hp-journey-node">
                    <b>{label}</b>
                    {showStatus ? (
                      <span className="hp-journey-status">{status}</span>
                    ) : (
                      <em className="sr-only">
                        {index}, {status}
                      </em>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="hp-inc-grid">
            <div className="hp-inc-primary">
              <div className="hp-rca">
                <div className="hp-rca-head">
                  <span>{incident.diagnosis.label}</span>
                  <code>{Math.round(incident.diagnosis.confidence * 100)}% confidence</code>
                </div>
                <p className="hp-rca-title">{incident.diagnosis.title}</p>
                <p>
                  The new nginx worker tried to bind port 443 while the previous
                  worker was still draining.
                </p>
                <div className="hp-rca-cite">
                  <span>Cited findings</span>
                  <code>{incident.diagnosis.citation}</code>
                </div>
              </div>

              <div className="hp-evidence-box">
                <div className="hp-evidence-head">
                  <span>
                    <Terminal size={13} aria-hidden="true" />
                    Observed host probes
                  </span>
                  <code>read-only · capped</code>
                </div>
                <ol className="hp-probe-list">
                  {criticalProbes.map((probe) => (
                    <li key={probe.id} data-tone={probe.tone} translate="no">
                      <span className="hp-probe-id">{probe.id}</span>
                      <div className="hp-probe-body">
                        <code>{probe.probe}</code>
                        <span>{probe.output}</span>
                      </div>
                      <time>{probe.at}</time>
                    </li>
                  ))}
                </ol>
                <details className="hp-probe-more">
                  <summary>
                    Ruled-out checks ({ruledOutProbes.length}) — config, port, TLS, disk
                  </summary>
                  {ruledOutProbes.map((probe) => (
                    <div className="hp-probe-output" key={probe.id} translate="no">
                      <code>
                        {probe.id} · {probe.probe}
                      </code>
                      <span>{probe.output}</span>
                    </div>
                  ))}
                </details>
              </div>
            </div>

            <div className="hp-aside">
              <div className="hp-aside-head">
                <span>Proposal {incident.proposal.id}</span>
                <em className="hp-chip warn">Pending</em>
              </div>
              <p className="hp-aside-title">Restart {incident.service}</p>
              <dl className="hp-aside-facts">
                <div>
                  <dt>Target</dt>
                  <dd translate="no">{incident.proposal.target}</dd>
                </div>
                <div>
                  <dt>Action</dt>
                  <dd translate="no">{incident.proposal.action}</dd>
                </div>
                <div>
                  <dt>Risk</dt>
                  <dd>
                    {incident.proposal.risk} · {incident.proposal.blast}
                  </dd>
                </div>
                <div>
                  <dt>Expires</dt>
                  <dd>{incident.proposal.expires}</dd>
                </div>
                <div>
                  <dt>Snapshot</dt>
                  <dd>
                    <time>{incident.proposal.snapshotAt}</time>
                  </dd>
                </div>
                <div>
                  <dt>Grant</dt>
                  <dd>{incident.proposal.grant}</dd>
                </div>
              </dl>
              <div className="hp-gate-notice">
                <LockKeyhole size={14} aria-hidden="true" />
                <div>
                  <b>{incident.proposal.state}</b>
                  <span>
                    Reviewer checked scope and risk. Edge cannot execute without
                    two-person approval.
                  </span>
                </div>
              </div>
              <details>
                <summary>Authorization envelope</summary>
                <dl className="hp-aside-facts">
                  <div>
                    <dt>Action hash</dt>
                    <dd translate="no">{governedRemediation.actionHash}</dd>
                  </div>
                  <div>
                    <dt>Signers</dt>
                    <dd>{governedRemediation.signers}</dd>
                  </div>
                  <div>
                    <dt>Window</dt>
                    <dd>{governedRemediation.maintenanceWindow}</dd>
                  </div>
                </dl>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
