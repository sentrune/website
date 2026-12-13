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
  return (
    <div className="hp-console">
      <div className="hp-console-bar">
        <span className="hp-console-brand">
          <LogoMark decorative />
          Sentrune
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
        <span className="hp-console-avatar">DM</span>
      </div>

      <div className="hp-console-body">
        <aside className="hp-side">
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
            <span className="hp-console-avatar">DM</span>
            <div>
              <b>{consoleOrg.operator}</b>
              <em>{consoleOrg.operatorRole}</em>
            </div>
          </div>
        </aside>

        <div className="hp-main">
          <div className="hp-meta">
            <span className="hp-chip crit">Critical</span>
            <span className="hp-chip">Open</span>
            <span>
              {incident.displayId} · {incident.service}
            </span>
          </div>

          <div>
            <h2 className="hp-inc-title">
              {incident.title}
            </h2>
            <div className="hp-inc-sub">
              <span>
                Server <b>{incident.host}</b>
              </span>
              <span>
                Detected <b>{incident.detectedAt}</b>
              </span>
              <span>
                Workspace <b>{consoleOrg.workspace}</b>
              </span>
              <span>
                Occurrences <b>4</b>
              </span>
              <span>
                Edge <b>outbound TLS</b>
              </span>
            </div>
          </div>

          <div className="hp-journey">
            {incident.journey.map(([index, label, status, state]) => (
              <div key={index} className={`hp-step ${state}`}>
                <em>
                  <i aria-hidden="true" />
                  {index}
                </em>
                <b>{label}</b>
                <span>{status}</span>
              </div>
            ))}
          </div>

          <div className="hp-inc-grid">
            <div>
              <div className="hp-rca">
                <span>Likely cause · AI hypothesis</span>
                <h3>{incident.diagnosis.title}</h3>
                <p>The new nginx worker tried to bind port 443 while the previous worker was still draining.</p>
              </div>
              <dl className="hp-findings">
                <div><dt>Investigator</dt><dd>Reload preceded worker exit</dd></div>
                <div><dt>Operations</dt><dd>nginx.service failed · exit 1</dd></div>
                <div><dt>Network</dt><dd>No listener on port 443</dd></div>
              </dl>
              <details>
                <summary>Probe outputs and logs ({incident.evidence.length})</summary>
                {incident.evidence.map((probe) => (
                  <div className="hp-probe-output" key={probe.id} translate="no">
                    <code>{probe.id} · {probe.probe}</code>
                    <span>{probe.output}</span>
                  </div>
                ))}
              </details>
            </div>
            <aside className="hp-aside">
              <span>Proposal {incident.proposal.id}</span>
              <h3>Restart {incident.service}</h3>
              <p>On {incident.host} · one service</p>
              <strong>{incident.proposal.state}</strong>
              <p>Reviewer checked scope and risk. Edge cannot execute without a signed grant.</p>
              <details>
                <summary>Authorization details</summary>
                <dl>
                  <div><dt>Action</dt><dd translate="no">{incident.proposal.action}</dd></div>
                  <div><dt>Risk</dt><dd>{incident.proposal.risk}</dd></div>
                  <div><dt>Expires</dt><dd>{incident.proposal.expires}</dd></div>
                  <div><dt>Signers</dt><dd>{governedRemediation.signers}</dd></div>
                  <div><dt>Window</dt><dd>{governedRemediation.maintenanceWindow}</dd></div>
                </dl>
              </details>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
