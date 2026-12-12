import { LogoMark } from "@/components/layout/Logo";
import {
  consoleOrg,
  governedRemediation,
  investigationReport,
} from "@/content/hero-incident";
import {
  investigateProbes,
  syntheticIncidentMeta,
} from "@/content/incident-v2";

const journey = [
  ["01", "Detection", "Recorded", "done"],
  ["02", "Evidence", "Recorded", "done"],
  ["03", "Investigation", "Reported", "done"],
  ["04", "Proposal", "Recorded", "done"],
  ["05", "Approval", "Pending", "current"],
  ["06", "Execution", "Not run", ""],
  ["07", "Verification", "Not run", ""],
] as const;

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
  const evidence = investigateProbes;

  return (
    <div className="hp-console">
      <div className="hp-console-bar">
        <span className="hp-console-brand">
          <LogoMark decorative />
          Sentrune
        </span>
        <span className="hp-console-crumb">
          {consoleOrg.workspace} <span>/</span> Operations <span>/</span> Incidents{" "}
          <b>#{syntheticIncidentMeta.id.replace("INC-", "")}</b>
        </span>
        <span className="hp-console-search">
          Search workspace
          <kbd>⌘K</kbd>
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
              #{syntheticIncidentMeta.id} · {syntheticIncidentMeta.service}
            </span>
          </div>

          <div>
            <h2 className="hp-inc-title">
              HTTPS worker exited during reload on {syntheticIncidentMeta.host}
            </h2>
            <div className="hp-inc-sub">
              <span>
                Server <b>{syntheticIncidentMeta.host}</b>
              </span>
              <span>
                Fired <b>{syntheticIncidentMeta.detectedAt}</b>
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
            {journey.map(([index, label, status, state]) => (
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
              <div className="hp-tabs">
                <b>Investigation &amp; remediation</b>
                <span>Interactive chat</span>
              </div>
              <div className="hp-rca">
                <span className="hp-rca-label">{investigationReport.label}</span>
                <p>
                  {investigationReport.summary.split(". ").slice(0, 1).join(". ")}
                  .{" "}
                  <span>
                    Configuration, certificate and disk issues are ruled out.
                  </span>
                </p>
              </div>
              <div className="hp-evidence">
                {evidence.map((probe, index) => (
                  <div className="hp-ev-row" key={probe.id}>
                    <span className="n">{index + 1}</span>
                    <span className="st">Observed</span>
                    <div>
                      <code>{probe.cmd}</code>
                      <small className={probe.tone === "crit" ? "hot" : ""}>
                        {probe.out}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="hp-aside">
              <span className="hp-aside-head">
                <i aria-hidden="true" />
                Governed remediation
              </span>
              <span className="hp-aside-title">{governedRemediation.action}</span>
              <div className="hp-kv">
                <span>Proposal</span>
                <b className="warn">{governedRemediation.proposalStatus}</b>
                <span>Approval</span>
                <b className="warn">{governedRemediation.approvalStatus}</b>
              </div>
              <div className="hp-await">
                <i aria-hidden="true" />
                {governedRemediation.decision}
              </div>
              <div className="hp-kv">
                <span>Proposal ID</span>
                <b>{governedRemediation.proposalId}</b>
                <span>Target</span>
                <b>
                  {governedRemediation.targetHost} ·{" "}
                  {governedRemediation.targetUnit}
                </b>
                <span>Risk</span>
                <b>Medium · {governedRemediation.blastRadius}</b>
                <span>Expires</span>
                <b>{governedRemediation.expiresAt}</b>
                <span>Signers</span>
                <b>{governedRemediation.signers}</b>
                <span>Authorization</span>
                <b>{governedRemediation.authorizationHash}</b>
                <span>Maintenance window</span>
                <b>{governedRemediation.maintenanceWindow}</b>
              </div>
              <p className="hp-aside-note">
                A recorded decision does not prove execution or recovery.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
