import { AnimatedVectorSurface } from "./AnimatedVectorSurface";

type TunnelDirection = "right" | "left";

/** Desktop-only animated outbound TLS connector for the Product ArchitectureMap.
 *  Hidden at 820px and below, where the static directional icon takes over. */
export function OutboundTunnelConnector({
  direction,
}: {
  direction: TunnelDirection;
}) {
  const path =
    direction === "right" ? "M 4 9 L 78 9" : "M 80 9 L 6 9";
  const arrow =
    direction === "right"
      ? "M 73 5.5 L 78 9 L 73 12.5"
      : "M 11 5.5 L 6 9 L 11 12.5";
  const originX = direction === "right" ? 4 : 80;

  return (
    <AnimatedVectorSurface className="sv-connect-desktop">
      <svg
        className="sv-diagram sv-connect-svg"
        viewBox="0 0 84 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={path} className="sv-track" />
        <path
          d={path}
          pathLength={100}
          className={direction === "right" ? "sv-pulse" : "sv-pulse sv-delay-1"}
        />
        <circle cx={originX} cy="9" r="2.25" className="sv-dot-accent" />
        <path d={arrow} className="sv-arrow" />
      </svg>
    </AnimatedVectorSurface>
  );
}

/** Desktop-only conditional dispatch connector between Manager Coordinator and
 *  the 3-column specialist grid on /product/. */
export function SpecialistRoutingConnector() {
  return (
    <AnimatedVectorSurface className="sv-routing-desktop">
      <svg
        className="sv-diagram sv-routing-svg"
        viewBox="0 0 360 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left active specialist lane (column 1 -> Incident investigation) */}
        <path
          d="M 180 0 L 180 12 Q 180 18 174 18 L 66 18 Q 60 18 60 24 L 60 41"
          className="sv-track"
        />
        <path
          d="M 180 0 L 180 12 Q 180 18 174 18 L 66 18 Q 60 18 60 24 L 60 41"
          pathLength={100}
          className="sv-pulse"
        />
        <path d="M 56.5 36.5 L 60 41.5 L 63.5 36.5" className="sv-arrow" />

        {/* Center active specialist lane (column 2 -> Network) */}
        <path d="M 180 0 L 180 41" className="sv-track" />
        <path
          d="M 180 0 L 180 41"
          pathLength={100}
          className="sv-pulse sv-delay-1"
        />
        <path d="M 176.5 36.5 L 180 41.5 L 183.5 36.5" className="sv-arrow" />

        {/* Right active specialist lane (column 3 -> Operations & services) */}
        <path
          d="M 180 0 L 180 12 Q 180 18 186 18 L 294 18 Q 300 18 300 24 L 300 41"
          className="sv-track"
        />
        <path
          d="M 180 0 L 180 12 Q 180 18 186 18 L 294 18 Q 300 18 300 24 L 300 41"
          pathLength={100}
          className="sv-pulse sv-delay-2"
        />
        <path d="M 296.5 36.5 L 300 41.5 L 303.5 36.5" className="sv-arrow" />

        {/* Short held-idle stubs emphasizing conditional gating of non-relevant lanes */}
        <path d="M 120 18 L 120 29" className="sv-track-inactive" />
        <circle cx="120" cy="31" r="2" className="sv-dot-muted" />
        <path d="M 240 18 L 240 29" className="sv-track-inactive" />
        <circle cx="240" cy="31" r="2" className="sv-dot-muted" />
      </svg>
    </AnimatedVectorSurface>
  );
}
