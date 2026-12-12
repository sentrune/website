export function ComponentTopology() {
  return (
    <figure className="pg-topo" aria-label="Component topology and transport boundaries">
      <div className="pg-topo-zone">
        <header>Sentrune cloud</header>
        <div className="pg-topo-node">
          <em>Control plane</em>
          <b>Manager</b>
          <span>
            Identity, workspace policy, incident state, approvals and the
            hash-chained audit ledger.
          </span>
          <footer>Never opens a shell on customer hosts.</footer>
        </div>
        <div className="pg-topo-node">
          <em>Tunnel broker</em>
          <b>Frontier</b>
          <span>
            Brokers authenticated TLS sessions between Manager and connected
            Edge agents.
          </span>
          <footer>Never initiates inbound connections.</footer>
        </div>
      </div>

      <div className="pg-topo-boundary">
        <span>
          <b>Outbound TLS</b>
          Edge dials out · no inbound agent port
        </span>
      </div>

      <div className="pg-topo-zone">
        <header>Customer-owned Linux</header>
        <div className="pg-topo-node accent">
          <em>Linux agent</em>
          <b>Edge</b>
          <span>
            Runs allowlisted read-only probes, revalidates grants locally and
            executes one authorized action inside a restricted runner.
          </span>
          <footer>Never executes free-form shell commands.</footer>
        </div>
        <div className="pg-topo-node">
          <em>Workloads</em>
          <b>Services and host state</b>
          <span>
            Applications, systemd services, processes, sockets, storage and the
            filesystem you already operate.
          </span>
          <footer>Workloads never leave your infrastructure.</footer>
        </div>
      </div>

      <figcaption>
        Authority, transport and host observation are deliberately separate.
        No component holds permissions outside its role.
      </figcaption>
    </figure>
  );
}
