export function TrustBoundaryMark() {
  return (
    <svg
      viewBox="0 0 240 124"
      role="img"
      aria-labelledby="trust-boundary-title trust-boundary-desc"
      className="mx-auto h-auto w-full max-w-[320px]"
    >
      <title id="trust-boundary-title">Outbound-only trust boundary</title>
      <desc id="trust-boundary-desc">
        Manager and Frontier run in the Sentrune cloud. Edge dials outbound TLS
        from the customer Linux host. No inbound port is opened.
      </desc>

      <rect
        x="2"
        y="2"
        width="236"
        height="38"
        rx="6"
        fill="var(--panel-2)"
        stroke="var(--line)"
      />
      <text
        x="12"
        y="16"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        letterSpacing=".08em"
      >
        SENTRUNE CLOUD
      </text>
      <rect
        x="12"
        y="22"
        width="96"
        height="12"
        rx="3"
        fill="var(--panel)"
        stroke="var(--line)"
      />
      <text x="19" y="31" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="9">
        Manager
      </text>
      <rect
        x="116"
        y="22"
        width="110"
        height="12"
        rx="3"
        fill="var(--panel)"
        stroke="var(--line)"
      />
      <text x="123" y="31" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="9">
        Frontier
      </text>

      <path
        d="M12 50H228"
        stroke="var(--line-strong)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        x="120"
        y="46"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="middle"
        letterSpacing=".08em"
      >
        CUSTOMER BOUNDARY
      </text>

      <path
        d="M120 68V52"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <path
        d="M116 56L120 51L124 56"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="128" y="61" fill="var(--accent)" fontFamily="var(--font-code)" fontSize="9">
        outbound TLS
      </text>

      <rect
        x="2"
        y="70"
        width="236"
        height="52"
        rx="6"
        fill="var(--panel)"
        stroke="var(--line)"
      />
      <text
        x="12"
        y="86"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        letterSpacing=".08em"
      >
        CUSTOMER LINUX
      </text>
      <rect
        x="12"
        y="92"
        width="112"
        height="12"
        rx="3"
        fill="var(--panel-2)"
        stroke="var(--line)"
      />
      <text x="19" y="101" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="9">
        Edge
      </text>
      <text x="132" y="101" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
        no inbound port
      </text>
    </svg>
  );
}
