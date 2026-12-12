import Link from "next/link";
import type { Metadata } from "next";
import { LogoMark } from "@/components/layout/Logo";
import { LabTheme } from "@/components/lab/LabTheme";
import { AStageRun } from "@/components/lab/AStageRun";
import { siteConfig } from "@/config/site";
import {
  incidentStages,
  syntheticIncidentMeta,
} from "@/content/incident-v2";
import { assertLabEnabled } from "@/components/lab/assertLabEnabled";

export const metadata: Metadata = {
  title: "Concept A — product-first",
  robots: { index: false, follow: false },
};

const nav = [
  ["Product", "/product/"],
  ["How it works", "/how-it-works/"],
  ["Features", "/features/"],
  ["Pricing", "/pricing/"],
] as const;

const evidence = [
  ["1", "14:32:09", "systemctl show -p ActiveState -p SubState -p Result nginx.service", "ActiveState=failed, SubState=failed, Result=exit-code", true],
  ["2", "14:32:09", "journalctl -u nginx -n 4 --no-pager", "bind() to 0.0.0.0:443 failed (98: Address already in use)", true],
  ["3", "14:32:10", "nginx -t", "configuration syntax is ok", false],
  ["4", "14:32:11", "ss -tlnp sport = :443", "0 listeners on :443 — port unbound", true],
  ["5", "14:32:11", "openssl x509 -enddate -noout -in /etc/nginx/tls/server.crt", "notAfter=Feb 07 2027 GMT, 64 days remaining", false],
] as const;

const stateLabel: Record<string, string> = {
  detect: "Observed",
  investigate: "Observed + inferred",
  authorize: "Human gate",
  verify: "Verified",
};

const journey = [
  ["01", "Detection", "Recorded", "done"],
  ["02", "Evidence", "Recorded", "done"],
  ["03", "Investigation", "Reported", "done"],
  ["04", "Proposal", "Recorded", "done"],
  ["05", "Approval", "Pending", "current"],
  ["06", "Execution", "Not run", ""],
  ["07", "Verification", "Not run", ""],
] as const;

export default function ConceptAPage() {
  assertLabEnabled();
  return (
    <div className="la">
      <header className="la-nav">
        <div className="lab-wrap la-nav-in">
          <Link href="/design-lab/concept-a" className="la-brand">
            <LogoMark decorative />
            Sentrune
          </Link>
          <nav aria-label="Primary" className="la-nav-links">
            {nav.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="la-nav-end">
            <span className="la-note" style={{ marginTop: 0 }}>
              Concept A
            </span>
            <LabTheme className="la-btn la-btn-ghost la-btn-sm" />
            <a href="/early-access/" className="la-btn la-btn-primary la-btn-sm">
              Request pilot access
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="la-hero">
          <div className="lab-wrap">
            <span className="la-eyebrow">
              <i aria-hidden="true" />
              Autonomous AI infrastructure engineer · Linux
            </span>
            <h1>
              <span className="line">Investigate failures.</span>
              <span className="line">Approve production fixes.</span>
              <span className="line dim">Verify recovery.</span>
            </h1>
            <div className="la-hero-row">
              <p>
                Sentrune watches applications and services on your Linux hosts,
                dispatches specialist agents to find the cause, and proposes a
                scoped fix. Your team approves every production action. Sentrune
                verifies what happened next.
              </p>
              <div className="la-hero-actions">
                <div className="la-actions">
                  <a className="la-btn la-btn-primary" href="/early-access/">
                    Request pilot access
                  </a>
                  <a className="la-btn la-btn-ghost" href="/how-it-works/">
                    Walk through an incident
                  </a>
                </div>
                <p className="la-note">Pilot access by invitation · guided onboarding</p>
              </div>
            </div>

            <div className="la-window-wrap">
              <div className="la-window-head">
                <span>
                  <b>Manager</b> · Operations / Incidents / {syntheticIncidentMeta.id}
                </span>
                <span>Illustrative example · synthetic data</span>
              </div>
              <div className="la-app" aria-label="Illustrative Sentrune Manager incident view">
                <div className="la-app-bar">
                  <span className="la-app-logo">
                    <LogoMark decorative />
                    Sentrune
                  </span>
                  <span className="la-crumb">
                    {syntheticIncidentMeta.workspace} <span>/</span> Operations <span>/</span>{" "}
                    Incidents <b>#{syntheticIncidentMeta.id.replace("INC-", "")}</b>
                  </span>
                  <span className="la-search">
                    Search workspace
                    <kbd>⌘K</kbd>
                  </span>
                  <span className="la-count">
                    <i aria-hidden="true" />1 incident
                  </span>
                  <span className="la-count warn">
                    <i aria-hidden="true" />1 approval
                  </span>
                  <span className="la-avatar">DM</span>
                </div>
                <div className="la-app-body">
                  <aside className="la-side">
                    <div className="la-side-ws">
                      <span>PE</span>
                      <div>
                        <b>prod-eu-west</b>
                        <em>Workspace admin</em>
                      </div>
                    </div>
                    <div className="la-side-group">
                      <span className="la-side-label">Workspace</span>
                      <span className="la-side-item">
                        <i aria-hidden="true" />Overview
                      </span>
                      <span className="la-side-item">
                        <i aria-hidden="true" />Infrastructure
                      </span>
                      <span className="la-side-item">
                        <i aria-hidden="true" />Topology
                      </span>
                      <span className="la-side-item">
                        <i aria-hidden="true" />Services
                      </span>
                    </div>
                    <div className="la-side-group">
                      <span className="la-side-label">Operations</span>
                      <span className="la-side-item active">
                        <i aria-hidden="true" />Incidents<b>1</b>
                      </span>
                      <span className="la-side-item">
                        <i aria-hidden="true" />Approvals<b className="warn">1</b>
                      </span>
                      <span className="la-side-item">
                        <i aria-hidden="true" />AI investigations
                      </span>
                    </div>
                    <div className="la-side-group">
                      <span className="la-side-label">Recent</span>
                      <span className="la-side-item">Diagnose #2481</span>
                      <span className="la-side-item">Review rmd-117</span>
                    </div>
                  </aside>

                  <div className="la-main">
                    <div className="la-inc-meta">
                      <span className="la-chip crit">Critical</span>
                      <span className="la-chip">Open</span>
                      <span>#{syntheticIncidentMeta.id} · {syntheticIncidentMeta.service}</span>
                    </div>
                    <div>
                      <h2 className="la-inc-title">
                        HTTPS worker exited during reload on {syntheticIncidentMeta.host}
                      </h2>
                      <div className="la-inc-sub">
                        <span>Server <b>{syntheticIncidentMeta.host}</b></span>
                        <span>Fired <b>{syntheticIncidentMeta.detectedAt}</b></span>
                        <span>Occurrences <b>4</b></span>
                        <span>Edge <b>outbound TLS</b></span>
                      </div>
                    </div>

                    <div className="la-journey">
                      {journey.map(([index, label, status, state]) => (
                        <div key={index} className={`la-journey-step ${state}`}>
                          <em>
                            <i aria-hidden="true" />
                            {index}
                          </em>
                          <b>{label}</b>
                          <span>{status}</span>
                        </div>
                      ))}
                    </div>

                    <div className="la-inc-grid">
                      <div>
                        <div className="la-tabs">
                          <b>Investigation &amp; remediation</b>
                          <span>Interactive chat</span>
                        </div>
                        <div className="la-rca">
                          <span className="la-rca-label">
                            Probable root cause · AI hypothesis, not verified
                          </span>
                          <p>
                            Reload socket race on :443. The incoming worker exited while
                            the previous worker was still draining.{" "}
                            <span>Configuration, certificate and disk issues are ruled out.</span>
                          </p>
                        </div>
                        <div className="la-evidence">
                          {evidence.map(([n, at, cmd, out, hot]) => (
                            <div className="la-evidence-row" key={cmd}>
                              <span className="n">{n}</span>
                              <span className="state">Observed</span>
                              <time>{at}</time>
                              <div>
                                <code>{cmd}</code>
                                <small className={hot ? "hot" : ""}>{out}</small>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <aside className="la-aside">
                        <span className="la-aside-head">
                          <i aria-hidden="true" />
                          Governed remediation
                        </span>
                        <span className="la-aside-title">Restart the systemd service</span>
                        <div className="la-kv">
                          <span>Proposal</span>
                          <b className="warn">Pending approval</b>
                          <span>Approval</span>
                          <b className="warn">Pending</b>
                        </div>
                        <div className="la-await">
                          <i aria-hidden="true" />
                          Awaiting administrator decision
                        </div>
                        <div className="la-kv">
                          <span>Proposal ID</span>
                          <b>rmd-117</b>
                          <span>Target</span>
                          <b>web-edge-03 · nginx.service</b>
                          <span>Risk</span>
                          <b>Medium · one service</b>
                          <span>Expires</span>
                          <b>14:39:12 UTC</b>
                        </div>
                        <div className="la-sep" />
                        <span className="la-note" style={{ marginTop: 0, lineHeight: 1.6 }}>
                          A recorded decision does not prove execution or recovery.
                        </span>
                      </aside>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="la-section">
          <div className="lab-wrap">
            <div className="la-sec-head">
              <div>
                <span className="la-eyebrow">
                  <i aria-hidden="true" />
                  Coordinated investigation
                </span>
                <h2 style={{ marginTop: 20 }}>
                  One engineer. Only the specialists the incident needs.
                </h2>
              </div>
              <p>
                The coordinator classifies the failure, decides which operational
                domains are involved, and dispatches only those specialists. Every
                finding returns with an evidence identifier into one investigation.
              </p>
            </div>

            <div className="la-principles">
              <div className="la-principle">
                <em>01</em>
                <h3>Conditional delegation</h3>
                <p>
                  An nginx failure does not wake the storage specialist. Routing is
                  a recorded decision, not a fan-out.
                </p>
              </div>
              <div className="la-principle">
                <em>02</em>
                <h3>Read-only specialists</h3>
                <p>
                  Every specialist works from allowlisted diagnostic tools. None can
                  change a host, approve an action or widen its own scope.
                </p>
              </div>
              <div className="la-principle">
                <em>03</em>
                <h3>Separate review</h3>
                <p>
                  A critic audits the diagnosis at critical severity. A different
                  reviewer checks the proposed change before a human signs it.
                </p>
              </div>
            </div>

            <AStageRun />
          </div>
        </section>

        <section className="la-section">
          <div className="lab-wrap">
            <div className="la-case-head">
              <div>
                <span className="la-eyebrow">
                  <i aria-hidden="true" />
                  A complete incident
                </span>
                <h2 style={{ marginTop: 20 }}>
                  One thread from first signal to verified recovery.
                </h2>
                <p>
                  Detection, diagnosis, proposal and verification stay attached to the
                  same incident record. Each step states what was observed, what was
                  inferred, and who authorized the change.
                </p>
              </div>
              <div className="la-outcome">
                <span className="la-chip ok">Verified outcome</span>
                <b>Recovered 14:36:14 UTC</b>
                <p>120-second stabilization window · hash-chained audit from detection to closure</p>
              </div>
            </div>

            <div className="la-trace">
              {incidentStages.map((stage) => (
                <div className="la-trace-row" key={stage.id}>
                  <em>{String(stage.index).padStart(2, "0")} / 04</em>
                  <b>{stage.label}</b>
                  <p>{stage.headline}</p>
                  <code>{stage.facts[0][1]}</code>
                  <span
                    className={`la-chip ${
                      stage.provenanceTone === "ok"
                        ? "ok"
                        : stage.provenanceTone === "accent"
                          ? "warn"
                          : ""
                    }`}
                  >
                    {stateLabel[stage.id]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="la-section">
          <div className="lab-wrap">
            <div className="la-sec-head">
              <div>
                <span className="la-eyebrow">
                  <i aria-hidden="true" />
                  Architecture
                </span>
                <h2 style={{ marginTop: 20 }}>
                  Your workloads stay on your hosts.
                </h2>
              </div>
              <p>
                Sentrune never hosts customer workloads and never opens an inbound
                port. Both sides dial out to Frontier; Edge enforces local policy
                before running an approved action.
              </p>
            </div>

            <div className="la-topo">
              <div className="la-topo-cell">
                <em>01 · Control plane</em>
                <h3>Manager</h3>
                <p>
                  Identity, workspace policy, approvals and the hash-chained audit
                  ledger. No direct host access.
                </p>
              </div>
              <div className="la-topo-cell">
                <em>02 · Tunnel broker</em>
                <h3>Frontier</h3>
                <p>
                  Terminates authenticated outbound TLS from Edge and Manager. There
                  is no inbound agent port to expose.
                </p>
              </div>
              <div className="la-topo-cell">
                <em>03 · Linux agent</em>
                <h3>Edge</h3>
                <p>
                  Runs read-only probes, validates signed grants locally and only
                  then executes the approved action.
                </p>
              </div>
            </div>
            <div className="la-topo-line" aria-hidden="true">
              <span className="node"><i />Manager</span>
              <span className="wire solid">outbound TLS</span>
              <span className="node"><i />Frontier</span>
              <span className="wire">outbound TLS</span>
              <span className="node"><i />Edge · customer host</span>
            </div>
          </div>
        </section>

        <section className="la-cta">
          <div className="lab-wrap">
            <h2>
              Start with one Linux host. <span>See what it finds.</span>
            </h2>
            <p>
              Pilot access includes guided onboarding, a non-production host and a
              team walkthrough. Investigation and remediation have been exercised in
              a private environment; worker support is in development.
            </p>
            <div className="la-actions">
              <a className="la-btn la-btn-primary" href="/early-access/">
                Request pilot access
              </a>
              <a className="la-btn la-btn-ghost" href="/how-it-works/">
                Read the workflow
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="la-footer">
        <div className="lab-wrap">
          <div className="la-footer-top">
            <span className="la-brand">
              <LogoMark decorative />
              Sentrune
            </span>
            <nav aria-label="Footer" className="la-footer-links">
              <a href="/product/">Product</a>
              <a href="/how-it-works/">How it works</a>
              <a href="/security/">Security</a>
              <a href="/changelog/">Changelog</a>
            </nav>
          </div>
          <small>
            {siteConfig.name} — autonomous AI infrastructure engineer for Linux.
            <br />
            Concept A prototype · synthetic product data · not a production page.
          </small>
        </div>
      </footer>
    </div>
  );
}
