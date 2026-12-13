import { Activity, Boxes, Server, ShieldCheck } from "lucide-react";
import {
  enrollmentPipeline,
  fleetSummary,
  supportedAppProfiles,
  workloadMonitors,
} from "@/content/operations";

const enrolledHosts = [
  {
    name: "pg-edge-01",
    os: "Ubuntu 24.04",
    role: "database",
    tunnel: "outbound TLS · online",
    heartbeat: "8s ago",
    tone: "ok",
  },
  {
    name: "app-edge-02",
    os: "Debian 12",
    role: "application",
    tunnel: "outbound TLS · online",
    heartbeat: "11s ago",
    tone: "ok",
  },
  {
    name: "cache-edge-01",
    os: "Ubuntu 24.04",
    role: "cache",
    tunnel: "outbound TLS · online",
    heartbeat: "6s ago",
    tone: "warn",
  },
  {
    name: "web-edge-03",
    os: "Ubuntu 24.04",
    role: "edge-proxy",
    tunnel: "outbound TLS · online",
    heartbeat: "4s ago",
    tone: "crit",
  },
] as const;

export function ContinuousOpsSection() {
  return (
    <section
      className="product-continuous"
      id="continuous-ops"
      aria-labelledby="continuous-ops-title"
    >
      <div className="container-x">
        <div className="product-workbench-heading">
          <div>
            <p className="astra-label">Discover, connect &amp; monitor</p>
            <h2 className="astra-title" id="continuous-ops-title">
              Onboarding to continuous service awareness.
            </h2>
          </div>
          <p className="astra-lead">
            In <code translate="no">/setup</code> and{" "}
            <code translate="no">/apps</code>, a single-use enrollment token
            connects each Linux host outbound through Frontier, discovers
            running workloads and starts scheduled health and log-error checks.
          </p>
        </div>

        <ol className="product-pipeline" aria-label="Linux host onboarding sequence">
          {enrollmentPipeline.map((stage) => (
            <li key={stage.step}>
              <div className="product-pipeline-top">
                <span>{stage.step}</span>
                <code>{stage.spec}</code>
              </div>
              <h3>{stage.title}</h3>
              <p>{stage.detail}</p>
            </li>
          ))}
        </ol>

        <figure className="product-fleet-frame">
          <figcaption>
            <span>
              <Boxes size={14} aria-hidden="true" />
              <code>/devices</code>, <code>/apps</code> &amp;{" "}
              <code>/monitor?tab=missions</code> ·{" "}
              <code>{fleetSummary.workspace}</code>
            </span>
            <span>Illustrative example · synthetic data</span>
          </figcaption>

          <div className="product-fleet-grid">
            <div className="product-fleet-hosts">
              <div className="product-subhead">
                <Server size={14} aria-hidden="true" />
                <b>Enrolled Linux Edges (/devices)</b>
                <span>{fleetSummary.edgesOnline}</span>
              </div>
              <ul>
                {enrolledHosts.map((host) => (
                  <li key={host.name}>
                    <div className="product-host-main">
                      <b translate="no">{host.name}</b>
                      <span>
                        {host.os} · {host.role}
                      </span>
                    </div>
                    <div className="product-host-meta">
                      <span data-tone={host.tone}>{host.tunnel}</span>
                      <time>heartbeat {host.heartbeat}</time>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="product-fleet-services">
              <div className="product-subhead">
                <Activity size={14} aria-hidden="true" />
                <b>Discovered services &amp; scheduled monitors (/apps)</b>
                <span>{fleetSummary.cadence}</span>
              </div>
              <ul>
                {workloadMonitors.map((row) => (
                  <li key={row.id}>
                    <div className="product-svc-main">
                      <b translate="no">{row.service}</b>
                      <span>
                        <code translate="no">{row.profile}</code> · {row.manager} ·{" "}
                        <code translate="no">
                          {row.host}
                          {row.port}
                        </code>
                      </span>
                    </div>
                    <div className="product-svc-status">
                      <span>{row.check}</span>
                      <em data-tone={row.tone}>{row.stateLabel}</em>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="product-profiles-bar">
            <span>
              <ShieldCheck size={14} aria-hidden="true" />
              Supported discovery profiles:
            </span>
            <ul aria-label="Supported application profiles">
              {supportedAppProfiles.map((profile) => (
                <li key={profile}>
                  <code translate="no">{profile}</code>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </section>
  );
}
