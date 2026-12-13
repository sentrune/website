import Link from "next/link";

export function ArchitectureSection() {
  return (
    <section
      className="hp-section hp-section--warm"
      aria-labelledby="architecture-title"
    >
      <div className="hp-wrap">
        <div className="hp-sec-grid">
          <div className="hp-index">
            <b>05</b>
            Architecture
          </div>
          <div>
            <div className="hp-head">
              <h2 className="hp-h2" id="architecture-title">
                Your applications stay on your infrastructure.
              </h2>
              <p className="hp-lead">
                Sentrune coordinates investigation and governance through Manager
                and Frontier, while Edge runs on your Linux hosts to collect
                diagnostic evidence and execute authorized actions.
              </p>
            </div>

            <div className="hp-topo">
              <div className="hp-topo-plane">
                <span className="hp-topo-bound">Sentrune control plane</span>
                <div className="hp-topo-node">
                  <em>Manager</em>
                  <b>Identity · workspaces · policy · orchestration</b>
                  <span>Coordinates investigation and approvals. Never reaches a host directly.</span>
                </div>
                <div className="hp-topo-node">
                  <em>Frontier</em>
                  <b>Authenticated tunnel broker</b>
                  <span>Outbound-only transport. No inbound agent port exists to expose.</span>
                </div>
              </div>

              <div className="hp-topo-gate" aria-hidden="true">
                <span>Authenticated outbound TLS</span>
              </div>

              <div className="hp-topo-plane hp-topo-plane--host">
                <span className="hp-topo-bound">Customer-owned Linux host</span>
                <div className="hp-topo-node">
                  <em>Edge · Go agent</em>
                  <b>Local diagnostics and restricted execution</b>
                  <span>Collects bounded evidence and executes only the approved action.</span>
                </div>
                <div className="hp-topo-services">
                  <span>systemd</span>
                  <span>processes</span>
                  <span>storage</span>
                  <span>network</span>
                  <span>HTTP health</span>
                </div>
              </div>
            </div>

            <div className="hp-arch-notes">
              <div>
                <em>Data boundary</em>
                <p>
                  Your workloads stay on your infrastructure. Sentrune collects
                  bounded diagnostic evidence, not a copy of the application.
                </p>
              </div>
              <div>
                <em>Connectivity</em>
                <p>
                  Edge opens the connection outward. There is no inbound agent
                  port to expose or maintain through a firewall.
                </p>
              </div>
              <div>
                <em>Authority</em>
                <p>
                  Investigation is read-only. Execution is bound to one signed
                  action, one target and one short-lived window.
                </p>
              </div>
            </div>

            <p className="hp-arch-link">
              <Link href="/product/" className="hp-link">
                Read the full architecture
                <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
