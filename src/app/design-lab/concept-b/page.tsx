import Link from "next/link";
import type { Metadata } from "next";
import { LogoMark } from "@/components/layout/Logo";
import { LabTheme } from "@/components/lab/LabTheme";
import { siteConfig } from "@/config/site";
import { incidentStages } from "@/content/incident-v2";
import { assertLabEnabled } from "@/components/lab/assertLabEnabled";
import {
  criticRun,
  dispatchedSpecialists,
  specialistRoster,
  teamStages,
} from "@/content/ai-team";

export const metadata: Metadata = {
  title: "Concept B — operational editorial",
  robots: { index: false, follow: false },
};

const nav = [
  ["Product", "/product/"],
  ["How it works", "/how-it-works/"],
  ["Features", "/features/"],
  ["Security", "/security/"],
] as const;

const queue = [
  ["Critical", "HTTPS worker exited during reload", "web-edge-03 · nginx.service", "#2481", true],
  ["Warning", "Checkout latency above SLO", "api-node-01 · checkout-api", "#2479", false],
  ["Resolved", "Disk pressure on data volume", "db-replica-02", "#2476", false],
  ["Watching", "TLS certificate expires in 21 days", "web-edge-02", "#2471", false],
] as const;

const journey = [
  ["Detection", "Recorded", "done"],
  ["Evidence", "Recorded", "done"],
  ["Investigation", "Reported", "done"],
  ["Proposal", "Recorded", "done"],
  ["Approval", "Pending", "now"],
  ["Execution", "Not run", ""],
  ["Verification", "Not run", ""],
] as const;

const fileRows = [
  {
    num: "01",
    stage: "Detect",
    at: "14:32:08 UTC",
    body: "Four host signals — reload event, unit failure, lost listener and failed health probe — become one scoped incident on web-edge-03.",
    refs: "systemd_status · port_status :443 · http_health /healthz",
    status: "Observed",
    tone: "",
  },
  {
    num: "02",
    stage: "Evidence",
    at: "14:32:09–11 UTC",
    body: "Six allowlisted read-only probes inspect unit state, journal, sockets, config syntax, certificate expiry and disk capacity.",
    refs: "E-01 … E-06 · size-capped, redacted payloads",
    status: "Recorded",
    tone: "",
  },
  {
    num: "03",
    stage: "Investigate",
    at: "14:32:55 UTC",
    body: "The coordinator reconciles three specialist returns into one causal chain: a reload race dropped :443 and the worker exited.",
    refs: "INV-1 · OPS-1 · NET-1 · critic audit supported",
    status: "Hypothesis",
    tone: "warn",
  },
  {
    num: "04",
    stage: "Approve",
    at: "14:32:12 UTC",
    body: "One typed proposal: restart nginx.service on one host, medium risk, five-minute grant. The proposer cannot sign it.",
    refs: "rmd-117 · reviewer scope + safety · human signature required",
    status: "Pending signature",
    tone: "warn",
  },
  {
    num: "05",
    stage: "Verify",
    at: "—",
    body: "A zero exit code does not close the incident. Fresh health, TCP and HTTP checks must hold across a 120-second window.",
    refs: "anti-flap · multi-pass · hash-chained audit",
    status: "Not run",
    tone: "",
  },
] as const;

const domainLabel: Record<string, string> = {
  investigator: "Causality",
  sre: "Reliability",
  ops: "Services",
  compute: "CPU & memory",
  network: "Connectivity",
  disk: "Storage",
};

const evidenceReturn: Record<string, string | undefined> = {
  investigator: "INV-1 · causal chain",
  sre: undefined,
  ops: "OPS-1 · unit failed",
  compute: undefined,
  network: "NET-1 · no listener",
  disk: undefined,
};

export default function ConceptBPage() {
  assertLabEnabled();
  const stage = incidentStages[2];
  return (
    <div className="lb">
      <header className="lb-nav">
        <div className="lab-wrap lb-nav-in">
          <Link href="/design-lab/concept-b" className="lb-brand">
            <LogoMark decorative />
            Sentrune
          </Link>
          <nav aria-label="Primary" className="lb-nav-links">
            {nav.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="lb-nav-end">
            <LabTheme className="lb-theme" />
            <a href="/early-access/" className="lb-link">
              Pilot access
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="lb-hero">
          <div className="lab-wrap lb-hero-grid">
            <div>
              <span className="lb-kicker">
                Autonomous AI infrastructure engineer · Linux
              </span>
              <h1>
                Failures investigated.
                <br />
                Fixes proposed.
                <br />
                <span className="dim">Nothing executed alone.</span>
              </h1>
              <p className="lb-hero-lead">
                Sentrune is an AI SRE for applications, services and infrastructure
                running on Linux. It detects a failure, gathers evidence and convenes
                only the specialists the incident needs — then{" "}
                <b>stops at a human signature</b> before anything runs.
              </p>
              <div className="lb-actions">
                <a className="lb-btn" href="/early-access/">
                  Request pilot access <span aria-hidden="true">→</span>
                </a>
                <a className="lb-arrow-link" href="/how-it-works/">
                  Read one incident, end to end
                </a>
              </div>
              <p className="lb-note">
                Pilot access by invitation · guided onboarding · synthetic demo data
              </p>
            </div>

            <aside className="lb-dossier" aria-label="Incident dossier, illustrative">
              <div className="lb-dossier-head">
                <b>Incident dossier</b>
                <span>INC-2481</span>
              </div>
              <div className="lb-dossier-title">
                <em>
                  <i aria-hidden="true" /> Critical · open
                </em>
                <h2>HTTPS worker exited during reload on web-edge-03</h2>
                <p>nginx.service · prod-eu-west · Ubuntu 24.04 LTS</p>
              </div>
              <div className="lb-dossier-rows">
                <div className="lb-dossier-row">
                  <span>Detected</span>
                  <b>14:32:08 UTC · 3 failed health checks</b>
                </div>
                <div className="lb-dossier-row">
                  <span>Evidence</span>
                  <b>E-01 … E-06 · observed, cited</b>
                </div>
                <div className="lb-dossier-row">
                  <span>Likely cause</span>
                  <b>Reload socket race on :443</b>
                </div>
                <div className="lb-dossier-row">
                  <span>Proposal</span>
                  <b>rmd-117 · restart nginx.service</b>
                </div>
                <div className="lb-dossier-row">
                  <span>Stage</span>
                  <b>5 of 7 · human approval</b>
                </div>
              </div>
              <div className="lb-dossier-foot">
                <i aria-hidden="true" />
                Awaiting administrator signature
                <small>synthetic</small>
              </div>
            </aside>
          </div>
        </section>

        <section className="lb-instrument" aria-label="Illustrative Manager console">
          <div className="lab-wrap">
            <div className="lb-inst-head">
              <span>
                <b>Manager</b> · Incident workbench
              </span>
              <span>Illustrative example · synthetic data</span>
            </div>
            <div className="lb-console">
              <div className="lb-console-bar">
                <span className="lb-console-logo">
                  <LogoMark decorative />
                  Sentrune
                </span>
                <span>prod-eu-west</span>
                <span>/</span>
                <span>Operations / Incidents / #2481</span>
                <span className="lb-console-badge">Awaiting approval</span>
              </div>
              <div className="lb-console-grid">
                <div className="lb-console-side">
                  <span className="lbl">Open incidents · 2</span>
                  {queue.map(([sev, title, target, id, active]) => (
                    <a key={id} href="#incident" className={active ? "on" : ""} aria-current={active ? "page" : undefined}>
                      <i aria-hidden="true" />
                      <span>
                        <span style={{ display: "block", fontSize: "9px", letterSpacing: "0.08em", textTransform: "uppercase", color: sev === "Critical" ? "var(--lb-crit)" : "var(--lb-inst-ink-3)" }}>
                          {sev}
                        </span>
                        <span style={{ display: "block", fontSize: "11.5px", lineHeight: 1.35, color: "var(--lb-inst-ink-2)" }}>
                          {title}
                        </span>
                        <span style={{ display: "block", fontSize: "9.5px", color: "var(--lb-inst-ink-3)" }}>
                          {target}
                        </span>
                      </span>
                      <b>{id.replace("#", "")}</b>
                    </a>
                  ))}
                  <span className="lbl">Workspace</span>
                  <a href="#incident">
                    <i aria-hidden="true" />Infrastructure
                  </a>
                  <a href="#incident">
                    <i aria-hidden="true" />Approvals
                  </a>
                  <a href="#incident">
                    <i aria-hidden="true" />Audit ledger
                  </a>
                </div>

                <div className="lb-console-main" id="incident">
                  <div className="crumb">
                    Operations / Incidents / INC-2481 · {stage.provenanceLabel}
                  </div>
                  <h3>HTTPS worker exited during reload on web-edge-03</h3>
                  <div className="sub">
                    <span>web-edge-03</span>
                    <span>14:32:08 UTC</span>
                    <span>4 occurrences</span>
                    <span>edge · outbound TLS</span>
                  </div>

                  <div className="lb-chain">
                    {journey.map(([label, status, state], index) => (
                      <div key={label} className={state}>
                        <em>{String(index + 1).padStart(2, "0")}</em>
                        <b>{label}</b>
                        <span>{status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="lb-hypothesis">
                    <em>Probable root cause · AI hypothesis, not verified</em>
                    <p>
                      Reload socket race on :443. The incoming worker exited while the
                      previous worker was still draining. Configuration, certificate and
                      disk issues are ruled out.
                    </p>
                    <small>
                      Cited by INV-1 · OPS-1 · NET-1 · critic audit: supported
                    </small>
                  </div>

                  <div className="lb-evidence-b">
                    <div className="row">
                      <span>01</span>
                      <span className="obs">Observed</span>
                      <code>systemctl show -p ActiveState -p SubState -p Result nginx.service</code>
                      <span>ActiveState=failed, Result=exit-code</span>
                    </div>
                    <div className="row">
                      <span>02</span>
                      <span className="obs">Observed</span>
                      <code>journalctl -u nginx -n 2 --no-pager</code>
                      <span>bind() to 0.0.0.0:443 failed (EADDRINUSE)</span>
                    </div>
                    <div className="row">
                      <span>03</span>
                      <span className="obs">Observed</span>
                      <code>ss -tlnp sport = :443</code>
                      <span>0 listeners · port unbound</span>
                    </div>
                    <div className="row">
                      <span>04</span>
                      <span className="obs">Observed</span>
                      <code>nginx -t</code>
                      <span>configuration syntax is ok</span>
                    </div>
                  </div>
                </div>

                <aside className="lb-console-aside">
                  <h4>Restart the systemd service</h4>
                  <div className="meta">Governed remediation · proposal rmd-117</div>
                  <div className="kv">
                    <div>
                      <span>Proposal</span>
                      <b className="warn">Pending approval</b>
                    </div>
                    <div>
                      <span>Approval</span>
                      <b className="warn">Pending</b>
                    </div>
                    <div>
                      <span>Target</span>
                      <b>web-edge-03 · nginx.service</b>
                    </div>
                    <div>
                      <span>Risk</span>
                      <b>Medium · one service</b>
                    </div>
                    <div>
                      <span>Expires</span>
                      <b>14:39:12 UTC</b>
                    </div>
                  </div>
                  <div className="lb-sign">
                    <span>Approver signature</span>
                    <b>Required · proposer ≠ approver</b>
                    <div className="line" />
                    <small>Edge revalidates the signed grant locally</small>
                  </div>
                  <div className="lb-preflight">
                    <span>Pre-execution checks</span>
                    <div><b>Scope match</b><em>Passed</em></div>
                    <div><b>Policy</b><em>Passed</em></div>
                    <div><b>Reviewer</b><em>Passed</em></div>
                    <div><b>Human signature</b><em className="warn">Pending</em></div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className="lb-section">
          <div className="lab-wrap lb-sec-grid">
            <div className="lb-sec-index">
              <b>02</b>
              Delegation
            </div>
            <div>
              <div className="lb-sec-head">
                <h2>One coordinator. Conditional delegation. No fan-out.</h2>
                <p>
                  The coordinator reads the incident and dispatches only the
                  operational domains that can contribute evidence. A specialist that
                  is not needed never runs, and the decision is recorded with the run.
                </p>
              </div>

              <div className="lb-map">
                <div className="lb-map-stage">
                  <div className="lb-node lb-coord">
                    <i aria-hidden="true">C</i>
                    <div>
                      <b>Coordinator</b>
                      <span>Classifies the incident and routes work</span>
                    </div>
                    <em>inv-4183</em>
                  </div>
                  {specialistRoster.map((agent) => {
                    const returned = evidenceReturn[agent.id];
                    return (
                      <div key={agent.id} className={`lb-node ${returned ? "dispatched" : "held"}`}>
                        <i aria-hidden="true">{agent.name.slice(0, 1)}</i>
                        <div>
                          <b>{agent.name}</b>
                          <span>{domainLabel[agent.id] ?? agent.domain}</span>
                        </div>
                        <em>{returned ? returned : "Held"}</em>
                      </div>
                    );
                  })}
                </div>

                <div className="lb-map-side">
                  <p className="lb-map-quote">
                    “An nginx failure does not wake the storage specialist. The
                    coordinator records <b>what it dispatched and what it held</b>, so
                    the investigation can be audited later.”
                  </p>
                  <div className="lb-map-stats">
                    <div>
                      <b>{dispatchedSpecialists.length}</b>
                      <span>Specialists dispatched</span>
                    </div>
                    <div>
                      <b>{specialistRoster.length - dispatchedSpecialists.length}</b>
                      <span>Held, with reason</span>
                    </div>
                    <div>
                      <b>1</b>
                      <span>Critic audit, critical severity</span>
                    </div>
                  </div>
                  <div className="lb-dispatch-log" aria-label="Coordinator dispatch log">
                    <div>
                      <span>14:32:41</span>
                      <b>Route</b>
                      <span>Operations and Network dispatched · investigator correlates</span>
                    </div>
                    <div>
                      <span>14:32:55</span>
                      <b>Returns</b>
                      <span>OPS-1 · NET-1 · INV-1 · three cited findings</span>
                    </div>
                    <div>
                      <span>14:33:12</span>
                      <b>Critique</b>
                      <span>Critical severity · supported · no severe evidence gap</span>
                    </div>
                  </div>
                  <div className="lb-critic-stamp">
                    <em>Critic verdict</em>
                    <span>{criticRun.scope}</span>
                    <b>{criticRun.verdict.replace(" and ", ", ")}</b>
                    <span>no severe evidence gap</span>
                  </div>
                  <p className="lb-anno">
                    {teamStages[2].log} · {teamStages[2].at}
                  </p>
                  <p className="lb-map-note">
                    Not dispatched: no reliability, compute or storage signal is
                    relevant to a service that stopped listening. The decision is
                    recorded with the run.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lb-section">
          <div className="lab-wrap lb-sec-grid">
            <div className="lb-sec-index">
              <b>03</b>
              Case file
            </div>
            <div>
              <div className="lb-sec-head">
                <h2>One incident. Five declared moves.</h2>
                <p>
                  Detection, diagnosis, proposal, authorization and verification stay
                  attached to the same record. Nothing is inferred without a citation;
                  nothing executes without a signature.
                </p>
              </div>

              <div className="lb-file">
                <div className="lb-file-head">
                  <span>#</span>
                  <span>Stage</span>
                  <span>What happened</span>
                  <span>Evidence / scope</span>
                  <span>State</span>
                </div>
                {fileRows.map((row) => (
                  <div className="lb-file-row" key={row.num}>
                    <span className="num">{row.num}</span>
                    <div className="stage">
                      {row.stage}
                      <span>{row.at}</span>
                    </div>
                    <p>{row.body}</p>
                    <code>{row.refs}</code>
                    <span className={`status ${row.tone}`}>{row.status}</span>
                  </div>
                ))}
              </div>
              <p className="lb-anno" style={{ marginTop: 16 }}>
                Synthetic incident · Ubuntu 24.04 LTS · systemd 255 · sentrune-edge
              </p>
            </div>
          </div>
        </section>

        <section className="lb-gov">
          <div className="lab-wrap lb-sec-grid">
            <div className="lb-sec-index">
              <b>04</b>
              Authorization
            </div>
            <div>
              <div className="lb-sec-head">
                <h2>Nothing changes on a host without a human signature.</h2>
                <p>
                  Sentrune investigates without mutating the host. When it recommends a
                  supported fix, the platform checks scope and policy, a separate
                  reviewer checks the change, and an authorized person signs a
                  short-lived grant.
                </p>
              </div>

              <div className="lb-envelope">
                <div className="lb-env-left">
                  <h3>The model proposes. A person authorizes. Edge executes.</h3>
                  <p>
                    A model recommendation is never authorization to act. The grant is
                    bound to one action, one target and one short window, and Edge
                    revalidates it locally before running anything.
                  </p>
                  <div className="lb-env-path">
                    <b>Manager</b>
                    <span aria-hidden="true">→</span>
                    <b>Reviewer · scope + safety</b>
                    <span aria-hidden="true">→</span>
                    <b className="gate">Human signature</b>
                    <span aria-hidden="true">→</span>
                    <b>Edge · local policy</b>
                  </div>
                </div>
                <div className="lb-env-right">
                  <h4>Signed authorization envelope</h4>
                  <div className="kv">
                    <div>
                      <span>Proposal</span>
                      <b>rmd-117 · restart_systemd_service</b>
                    </div>
                    <div>
                      <span>Target</span>
                      <b>web-edge-03 · nginx.service</b>
                    </div>
                    <div>
                      <span>Risk · blast radius</span>
                      <b>Medium · one service</b>
                    </div>
                    <div>
                      <span>Grant</span>
                      <b className="acc">5m · nonce · HMAC</b>
                    </div>
                    <div>
                      <span>Proposer</span>
                      <b>Investigation worker</b>
                    </div>
                    <div>
                      <span>Approver</span>
                      <b>Workspace admin · distinct person</b>
                    </div>
                  </div>
                  <div className="sig">
                    <div>
                      <span>Approver signature</span>
                      <div className="blank">Awaiting signature</div>
                    </div>
                    <div>
                      <span>Grant expires</span>
                      <b>14:39:12 UTC</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lb-section">
          <div className="lab-wrap lb-sec-grid">
            <div className="lb-sec-index">
              <b>05</b>
              Architecture
            </div>
            <div>
              <div className="lb-sec-head">
                <h2>Customer-owned hosts. Outbound-only control.</h2>
                <p>
                  Your workloads never leave your Linux servers. Manager, Frontier and
                  Edge are separate components with strict boundaries, and no inbound
                  agent port is ever opened.
                </p>
              </div>

              <div className="lb-arch">
                <div className="lb-arch-col">
                  <em>Control plane</em>
                  <h3>Manager</h3>
                  <p>
                    Identity, workspace policy, approvals and the hash-chained audit
                    ledger. It never reaches a host directly.
                  </p>
                </div>
                <div className="lb-arch-col">
                  <em>Tunnel broker</em>
                  <h3>Frontier</h3>
                  <p>
                    Terminates authenticated outbound TLS from Edge and Manager. No
                    inbound agent port exists to expose.
                  </p>
                </div>
                <div className="lb-arch-col">
                  <em>Linux agent</em>
                  <h3>Edge</h3>
                  <p>
                    Runs read-only probes, validates signed grants locally and executes
                    only the approved action.
                  </p>
                </div>
              </div>
              <div className="lb-arch-line">
                <span>Manager</span>
                <span className="wire solid" aria-hidden="true" />
                <span>Frontier</span>
                <span className="wire" aria-hidden="true" />
                <span>Edge · customer host</span>
              </div>
            </div>
          </div>
        </section>

        <section className="lb-cta">
          <div className="lab-wrap">
            <span className="lb-kicker">Pilot access</span>
            <h2>
              Point it at one Linux host. <span>Read what it finds.</span>
            </h2>
            <p>
              Pilot access includes guided onboarding, a non-production host and a team
              walkthrough. Investigation and remediation have been exercised in a
              private environment; worker support is in development.
            </p>
            <a className="lb-btn" href="/early-access/">
              Request pilot access <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="lb-footer">
        <div className="lab-wrap">
          <div className="lb-footer-top">
            <span className="lb-brand">
              <LogoMark decorative />
              Sentrune
            </span>
            <nav aria-label="Footer" className="lb-footer-links">
              <a href="/product/">Product</a>
              <a href="/how-it-works/">How it works</a>
              <a href="/security/">Security</a>
              <a href="/changelog/">Changelog</a>
            </nav>
          </div>
          <small>
            {siteConfig.name} — autonomous AI infrastructure engineer for Linux.
            <br />
            Concept B prototype · synthetic product data · not a production page.
          </small>
        </div>
      </footer>
    </div>
  );
}
