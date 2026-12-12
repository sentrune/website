export function PlatformMap() {
  return (
    <figure className="plat-map" aria-label="Manager, Frontier and Edge">
      <div className="plat-map-zone">
        <span className="plat-map-zone-label">Sentrune cloud</span>
        <div className="plat-map-nodes">
          <div className="plat-map-node">
            <b>Manager</b>
            <span>Identity · workspaces · policy · approvals · audit</span>
          </div>
          <div className="plat-map-node">
            <b>Frontier</b>
            <span>Authenticated tunnel broker for outbound sessions</span>
          </div>
        </div>
      </div>

      <div className="plat-map-link">
        <span>Outbound TLS · no inbound port</span>
      </div>

      <div className="plat-map-zone">
        <span className="plat-map-zone-label">Customer Linux host</span>
        <div className="plat-map-nodes">
          <div className="plat-map-node accent">
            <b>Edge</b>
            <span>Read-only probes · restricted execution</span>
          </div>
          <div className="plat-map-node">
            <b>Services</b>
            <span>systemd units · processes · listeners · your workloads</span>
          </div>
        </div>
      </div>

      <figcaption>
        The control plane never opens a shell on your hosts. Edge initiates
        every session.
      </figcaption>
    </figure>
  );
}
