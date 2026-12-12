import Link from "next/link";

export function ArchitectureSection() {
  return (
    <section className="hp-section" aria-labelledby="architecture-title">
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

            <div className="hp-arch">
              <div className="hp-arch-col">
                <em>Control plane</em>
                <h3>Manager</h3>
                <p>
                  Identity, workspaces, coordination and governance. It never
                  reaches a host directly.
                </p>
              </div>
              <div className="hp-arch-col">
                <em>Tunnel broker</em>
                <h3>Frontier</h3>
                <p>
                  Secure outbound connectivity. No inbound agent port exists to
                  expose.
                </p>
              </div>
              <div className="hp-arch-col">
                <em>Linux agent</em>
                <h3>Edge</h3>
                <p>
                  Local diagnostics and authorized execution on the
                  customer-owned host.
                </p>
              </div>
            </div>

            <div className="hp-wire" aria-hidden="true">
              <span className="node">
                <i />Manager
              </span>
              <span className="line" />
              <span className="node">
                <i />Frontier
              </span>
              <span className="line" />
              <span className="node">
                <i />Edge · customer host
              </span>
            </div>

            <p className="hp-wire-note">
              Authenticated outbound TLS · no inbound agent port
            </p>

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
