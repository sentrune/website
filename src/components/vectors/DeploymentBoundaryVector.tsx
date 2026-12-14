import { AnimatedVectorSurface } from "./AnimatedVectorSurface";

/** Deployment topology diagram for ArchitectureSection.
 *  Desktop is a horizontal Manager / Frontier / Edge map; below 900px a
 *  compact vertical route preserves the outbound-only claim. */
export function DeploymentBoundaryVector() {
  return (
    <>
      <AnimatedVectorSurface className="arch-vector-wrap arch-vector-compact">
        <svg
          className="sv-diagram sv-arch-compact"
          viewBox="0 0 360 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Control plane */}
          <rect x="1" y="1" width="358" height="100" rx="8" className="sv-zone-box sv-zone-control" />
          <text x="15" y="21" className="sv-kicker sv-kicker-accent">
            CONTROL PLANE · MANAGER
          </text>
          <rect x="14" y="36" width="150" height="46" rx="6" className="sv-node sv-node-accent" />
          <text x="24" y="56" className="sv-title-sm">
            Manager
          </text>
          <text x="24" y="71" className="sv-meta sv-meta-accent">
            investigations · policy
          </text>
          <rect x="178" y="36" width="166" height="46" rx="6" className="sv-node sv-node-warn" />
          <circle cx="189" cy="59" r="2.5" className="sv-dot-warn" />
          <text x="198" y="62" className="sv-mono">
            approval gate
          </text>

          {/* Manager -> Frontier */}
          <path d="M 180 101 L 180 133" pathLength={100} className="sv-track sv-pulse" />
          <path d="M 176.5 127 L 180 133 L 183.5 127" className="sv-arrow" />
          <text x="189" y="121" className="sv-meta sv-meta-accent">
            outbound TLS
          </text>

          {/* Tunnel broker */}
          <rect x="1" y="134" width="358" height="86" rx="8" className="sv-zone-box" />
          <text x="15" y="154" className="sv-kicker">
            TUNNEL BROKER · FRONTIER
          </text>
          <rect x="14" y="168" width="330" height="38" rx="5" className="sv-node" />
          <circle cx="27" cy="187" r="3" className="sv-dot-accent" />
          <text x="38" y="184" className="sv-title-sm">
            Frontier relay
          </text>
          <text x="38" y="198" className="sv-meta">
            authenticated outbound · zero stored creds
          </text>

          {/* Edge -> Frontier */}
          <path d="M 180 220 L 180 252" pathLength={100} className="sv-track sv-pulse sv-delay-1" />
          <path d="M 176.5 246 L 180 252 L 183.5 246" className="sv-arrow" />
          <text x="189" y="240" className="sv-meta sv-meta-accent">
            outbound TLS
          </text>

          {/* Customer host */}
          <rect x="1" y="253" width="358" height="140" rx="8" className="sv-zone-box" />
          <text x="15" y="273" className="sv-kicker">
            CUSTOMER LINUX HOST · EDGE
          </text>
          <rect x="14" y="287" width="150" height="46" rx="6" className="sv-node sv-node-accent" />
          <text x="24" y="307" className="sv-title-sm">
            sentrune-edge
          </text>
          <text x="24" y="322" className="sv-meta">
            signed grants
          </text>
          <rect x="178" y="287" width="166" height="28" rx="5" className="sv-node sv-node-alert" />
          <circle cx="189" cy="301" r="2.5" className="sv-dot-crit" />
          <text x="198" y="305" className="sv-mono">
            nginx :443
          </text>
          <rect x="178" y="323" width="166" height="24" rx="5" className="sv-node" />
          <circle cx="189" cy="335" r="2.5" className="sv-dot-muted" />
          <text x="198" y="338" className="sv-mono-muted">
            read-only probes
          </text>
          <text x="15" y="380" className="sv-meta">
            No inbound host ports · bounded diagnostics
          </text>
        </svg>
      </AnimatedVectorSurface>

      <AnimatedVectorSurface className="arch-vector-wrap arch-vector-desktop">
        <svg
          className="sv-diagram sv-arch"
          viewBox="0 0 960 202"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Zone 1 (Column 1: Manager control plane, x: 1..290) */}
          <rect x="1" y="1" width="289" height="200" rx="8" className="sv-zone-box sv-zone-control" />
          <text x="15" y="21" className="sv-kicker sv-kicker-accent">
            CONTROL PLANE · MANAGER
          </text>

          {/* Coordinator */}
          <rect x="14" y="66" width="100" height="58" rx="6" className="sv-node sv-node-accent" />
          <text x="24" y="91" className="sv-title-sm">
            Coordinator
          </text>
          <text x="24" y="107" className="sv-meta sv-meta-accent">
            orchestrator
          </text>

          {/* Conditional specialist lanes */}
          <path d="M 114 82 L 126 82 Q 132 82 132 76 L 132 56 Q 132 50 138 50 L 148 50" className="sv-track" />
          <path d="M 114 82 L 126 82 Q 132 82 132 76 L 132 56 Q 132 50 138 50 L 148 50" pathLength={100} className="sv-pulse sv-delay-1" />
          <rect x="148" y="36" width="128" height="28" rx="5" className="sv-node sv-node-accent" />
          <circle cx="159" cy="50" r="2.5" className="sv-dot-accent" />
          <text x="168" y="53.5" className="sv-mono">
            ops · net · rca
          </text>

          <path d="M 114 95 L 148 95" className="sv-track" />
          <path d="M 114 95 L 148 95" pathLength={100} className="sv-pulse sv-delay-2" />
          <rect x="148" y="81" width="128" height="28" rx="5" className="sv-node sv-node-accent" />
          <circle cx="159" cy="95" r="2.5" className="sv-dot-accent" />
          <text x="168" y="98.5" className="sv-mono">
            critic · audit
          </text>

          <path d="M 114 108 L 126 108 Q 132 108 132 114 L 132 126 Q 132 132 138 132 L 148 132" className="sv-track-inactive" />
          <g className="sv-muted-group">
            <rect x="148" y="120" width="128" height="25" rx="5" className="sv-node" />
            <circle cx="159" cy="132.5" r="2.5" className="sv-dot-muted" />
            <text x="168" y="136" className="sv-mono-muted">
              cpu · disk (idle)
            </text>
          </g>

          {/* Human gate + verification inside Manager */}
          <path d="M 64 124 L 64 166 Q 64 174 72 174 L 90 174" className="sv-track-warn" />
          <path d="M 64 124 L 64 166 Q 64 174 72 174 L 90 174" pathLength={100} className="sv-pulse-warn sv-delay-3" />
          <rect x="90" y="160" width="106" height="28" rx="5" className="sv-node sv-node-warn" />
          <circle cx="101" cy="174" r="2.5" className="sv-dot-warn" />
          <text x="110" y="177.5" className="sv-mono">
            approval gate
          </text>

          <line x1="196" y1="174" x2="210" y2="174" className="sv-track-inactive" />
          <rect x="210" y="160" width="66" height="28" rx="5" className="sv-node" />
          <circle cx="221" cy="174" r="2.5" className="sv-dot-ok" />
          <text x="229" y="177.5" className="sv-mono">
            verify
          </text>

          {/* Outbound bridge 1: Manager -> Frontier (76px wide: 290..366) */}
          <path d="M 290 95 L 366 95" className="sv-track" />
          <path d="M 290 95 L 366 95" pathLength={100} className="sv-pulse" />
          <path d="M 360 91.5 L 366 95 L 360 98.5" className="sv-arrow" />
          <text x="328" y="84" textAnchor="middle" className="sv-meta sv-meta-accent">
            outbound TLS
          </text>

          {/* Zone 2 (Column 2: Frontier broker, x: 366..594) */}
          <rect x="366" y="1" width="228" height="200" rx="8" className="sv-zone-box" />
          <text x="382" y="21" className="sv-kicker">
            TUNNEL BROKER · FRONTIER
          </text>

          <rect x="382" y="64" width="196" height="62" rx="6" className="sv-node" />
          <circle cx="396" cy="85" r="3" className="sv-dot-accent" />
          <text x="406" y="88.5" className="sv-title-sm">
            Frontier relay
          </text>
          <text x="396" y="109" className="sv-meta">
            binds host · zero stored creds
          </text>

          <rect x="382" y="144" width="196" height="36" rx="5" className="sv-node" />
          <circle cx="396" cy="162" r="2.5" className="sv-dot-ok" />
          <text x="406" y="165.5" className="sv-mono">
            zero inbound host ports
          </text>

          {/* Outbound bridge 2: Edge -> Frontier across dashed trust boundary (594..670) */}
          <line x1="632" y1="12" x2="632" y2="66" className="sv-boundary" />
          <line x1="632" y1="110" x2="632" y2="190" className="sv-boundary" />
          <path d="M 670 95 L 594 95" className="sv-track" />
          <path d="M 670 95 L 594 95" pathLength={100} className="sv-pulse sv-delay-1" />
          <path d="M 600 91.5 L 594 95 L 600 98.5" className="sv-arrow" />
          <text x="632" y="84" textAnchor="middle" className="sv-meta sv-meta-accent">
            outbound TLS
          </text>

          {/* Zone 3 (Column 3: Customer-owned Linux host, x: 670..959) */}
          <rect x="670" y="1" width="289" height="200" rx="8" className="sv-zone-box" />
          <text x="684" y="21" className="sv-kicker">
            CUSTOMER LINUX HOST · EDGE
          </text>

          {/* Edge daemon */}
          <rect x="684" y="66" width="106" height="58" rx="6" className="sv-node sv-node-accent" />
          <text x="694" y="90" className="sv-title-sm">
            sentrune-edge
          </text>
          <text x="694" y="106" className="sv-meta">
            signed grants
          </text>

          {/* Monitored workloads */}
          <path d="M 808 50 L 800 50 Q 795 50 795 55 L 795 84 Q 795 89 790 89" className="sv-track-muted" />
          <path d="M 808 50 L 800 50 Q 795 50 795 55 L 795 84 Q 795 89 790 89" pathLength={100} className="sv-pulse-subtle" />
          <rect x="808" y="36" width="136" height="28" rx="5" className="sv-node" />
          <circle cx="819" cy="50" r="2.5" className="sv-dot-ok" />
          <text x="828" y="53.5" className="sv-mono">
            postgres :5432
          </text>

          <path d="M 808 95 L 790 95" className="sv-track-muted" />
          <path d="M 808 95 L 790 95" pathLength={100} className="sv-pulse-subtle sv-delay-1" />
          <rect x="808" y="81" width="136" height="28" rx="5" className="sv-node" />
          <circle cx="819" cy="95" r="2.5" className="sv-dot-ok" />
          <text x="828" y="98.5" className="sv-mono">
            node-api :3000
          </text>

          <path d="M 808 140 L 800 140 Q 795 140 795 135 L 795 106 Q 795 101 790 101" className="sv-track-muted" />
          <path d="M 808 140 L 800 140 Q 795 140 795 135 L 795 106 Q 795 101 790 101" pathLength={100} className="sv-pulse-subtle sv-delay-2" />
          <rect x="808" y="126" width="136" height="28" rx="5" className="sv-node sv-node-alert" />
          <circle cx="819" cy="140" r="2.5" className="sv-dot-crit" />
          <text x="828" y="143.5" className="sv-mono">
            nginx :443
          </text>

          <rect x="684" y="160" width="260" height="26" rx="5" className="sv-node" />
          <circle cx="695" cy="173" r="2.5" className="sv-dot-accent" />
          <text x="704" y="176.5" className="sv-mono-muted">
            read-only probes · bounded output
          </text>
        </svg>
      </AnimatedVectorSurface>
    </>
  );
}
