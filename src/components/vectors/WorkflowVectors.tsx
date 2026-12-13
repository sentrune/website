import { AnimatedVectorSurface } from "./AnimatedVectorSurface";

/** Desktop-only 3-column authority-handoff diagram placed above .boundaries
 *  on /how-it-works/. Hidden below 896px (56rem), where cards stack vertically. */
export function SeparationOfDutiesVector() {
  return (
    <AnimatedVectorSurface className="wf-duties-vector">
      <svg
        className="sv-diagram"
        viewBox="0 0 960 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 01 · Read-only diagnostics */}
        <rect x="1" y="1" width="300" height="110" rx="8" className="sv-zone-box" />
        <text x="16" y="21" className="sv-kicker sv-kicker-accent">
          01 · READ-ONLY DIAGNOSTICS
        </text>
        <rect x="16" y="36" width="128" height="32" rx="5" className="sv-node" />
        <circle cx="27" cy="52" r="2.5" className="sv-dot-accent" />
        <text x="36" y="55.5" className="sv-mono">
          edge probes
        </text>
        <path d="M 144 52 L 164 52" className="sv-track" />
        <path d="M 144 52 L 164 52" pathLength={100} className="sv-pulse" />
        <rect x="164" y="36" width="122" height="32" rx="5" className="sv-node sv-node-accent" />
        <circle cx="175" cy="52" r="2.5" className="sv-dot-accent" />
        <text x="184" y="55.5" className="sv-mono">
          ai · critic
        </text>
        <text x="16" y="92" className="sv-meta">
          zero write permission · proposal only
        </text>

        {/* Proposal enters distinct human gate */}
        <path d="M 301 52 L 329 52" className="sv-track-warn" />
        <path d="M 301 52 L 329 52" pathLength={100} className="sv-pulse-warn sv-delay-1" />
        <path d="M 324 48.5 L 329 52 L 324 55.5" className="sv-arrow" />

        {/* 02 · Distinct human gate */}
        <rect x="329" y="1" width="302" height="110" rx="8" className="sv-zone-box sv-zone-control" />
        <text x="345" y="21" className="sv-kicker">
          02 · DISTINCT HUMAN GATE
        </text>
        <rect x="345" y="36" width="126" height="32" rx="5" className="sv-node sv-node-warn" />
        <circle cx="356" cy="52" r="2.5" className="sv-dot-warn" />
        <text x="365" y="55.5" className="sv-mono">
          2× admin sign
        </text>
        <path d="M 471 52 L 491 52" className="sv-track" />
        <path d="M 471 52 L 491 52" pathLength={100} className="sv-pulse sv-delay-2" />
        <rect x="491" y="36" width="124" height="32" rx="5" className="sv-node sv-node-accent" />
        <circle cx="502" cy="52" r="2.5" className="sv-dot-accent" />
        <text x="511" y="55.5" className="sv-mono">
          signed grant
        </text>
        <text x="345" y="92" className="sv-meta">
          scoped target · expiry · distinct signers
        </text>

        {/* Signed grant -> independent verifier */}
        <path d="M 631 52 L 659 52" className="sv-track" />
        <path d="M 631 52 L 659 52" pathLength={100} className="sv-pulse sv-delay-3" />
        <path d="M 654 48.5 L 659 52 L 654 55.5" className="sv-arrow" />

        {/* 03 · Independent verification */}
        <rect x="659" y="1" width="300" height="110" rx="8" className="sv-zone-box" />
        <text x="675" y="21" className="sv-kicker sv-kicker-ok">
          03 · INDEPENDENT OBSERVATION
        </text>
        <rect x="675" y="36" width="118" height="32" rx="5" className="sv-node" />
        <circle cx="686" cy="52" r="2.5" className="sv-dot-accent" />
        <text x="695" y="55.5" className="sv-mono">
          edge action
        </text>
        <path d="M 793 52 L 813 52" className="sv-track" />
        <path d="M 793 52 L 813 52" pathLength={100} className="sv-pulse sv-delay-2" />
        <rect x="813" y="36" width="130" height="32" rx="5" className="sv-node sv-node-ok" />
        <circle cx="824" cy="52" r="2.5" className="sv-dot-ok" />
        <text x="833" y="55.5" className="sv-mono">
          verifier (RO)
        </text>
        <text x="675" y="92" className="sv-meta">
          fresh probes verify systemd · port · healthz
        </text>
      </svg>
    </AnimatedVectorSurface>
  );
}
