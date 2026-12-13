import { AnimatedVectorSurface } from "./AnimatedVectorSurface";

const chainNodes = [
  { seq: "#62", action: "edge.enrolled", x: 14, tone: "accent" as const },
  { seq: "#63", action: "approval.signed", x: 242, tone: "warn" as const },
  { seq: "#64", action: "action.executed", x: 470, tone: "accent" as const },
  { seq: "#65", action: "verified.ok", x: 698, tone: "ok" as const },
];

/** Desktop-only HMAC hash-chain linkage diagram for /security/.
 *  Hidden below 768px so mobile keeps a compact audit table. */
export function AuditHashChainVector() {
  return (
    <AnimatedVectorSurface className="sec-chain-vector">
      <svg
        className="sv-diagram"
        viewBox="0 0 920 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text x="14" y="15" className="sv-kicker">
          APPEND-ONLY HMAC CHAIN · EACH ENTRY LINKS PREVIOUS DIGEST
        </text>
        <text x="906" y="15" textAnchor="end" className="sv-kicker sv-kicker-ok">
          HEAD #65 · INTACT
        </text>

        {chainNodes.map(({ seq, action, x, tone }, idx) => {
          const boxClass =
            tone === "warn"
              ? "sv-node sv-node-warn"
              : tone === "ok"
                ? "sv-node sv-node-ok"
                : tone === "accent"
                  ? "sv-node sv-node-accent"
                  : "sv-node";
          const dotClass =
            tone === "warn"
              ? "sv-dot-warn"
              : tone === "ok"
                ? "sv-dot-ok"
                : "sv-dot-accent";
          const hasNext = idx < chainNodes.length - 1;
          const linkStart = x + 208;
          const linkEnd = linkStart + 20;

          return (
            <g key={seq}>
              <rect x={x} y="30" width="208" height="54" rx="6" className={boxClass} />
              <circle cx={x + 14} cy="48" r="2.75" className={dotClass} />
              <text x={x + 24} y="51.5" className="sv-mono">
                {seq} · {action}
              </text>
              <text x={x + 14} y="71" className="sv-meta">
                prev_hash → HMAC → digest
              </text>

              {hasNext ? (
                <g>
                  <path d={`M ${linkStart} 57 L ${linkEnd} 57`} className="sv-track" />
                  <path
                    d={`M ${linkStart} 57 L ${linkEnd} 57`}
                    pathLength={100}
                    className={
                      idx === 1
                        ? "sv-pulse sv-delay-1"
                        : idx === 2
                          ? "sv-pulse sv-delay-2"
                          : "sv-pulse"
                    }
                  />
                  <path
                    d={`M ${linkEnd - 4} 53.5 L ${linkEnd} 57 L ${linkEnd - 4} 60.5`}
                    className="sv-arrow"
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </AnimatedVectorSurface>
  );
}
