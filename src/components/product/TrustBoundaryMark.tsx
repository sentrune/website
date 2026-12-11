export function TrustBoundaryMark() {
  return (
    <svg
      viewBox="0 0 240 160"
      role="img"
      aria-labelledby="trust-boundary-title trust-boundary-desc"
      className="mx-auto h-auto w-full max-w-[320px]"
    >
      <title id="trust-boundary-title">Outbound-only trust boundary</title>
      <desc id="trust-boundary-desc">
        Manager governs policy and approval in the Sentrune cloud. Frontier
        brokers authenticated outbound TLS. Edge runs on the customer Linux host
        and opens no inbound port.
      </desc>

      <text
        x="12"
        y="12"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        letterSpacing=".08em"
      >
        SENTRUNE CLOUD
      </text>

      <rect
        x="12"
        y="18"
        width="216"
        height="30"
        rx="4"
        fill="var(--panel-2)"
        stroke="var(--line)"
      />
      <text x="22" y="37" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="10">
        Manager
      </text>
      <text
        x="218"
        y="37"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="end"
      >
        control plane
      </text>

      <path d="M30 48V56" stroke="var(--line-strong)" strokeWidth="1" />

      <rect
        x="12"
        y="56"
        width="216"
        height="30"
        rx="4"
        fill="var(--accent-soft)"
        stroke="var(--line-accent)"
      />
      <text x="22" y="75" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="10">
        Frontier
      </text>
      <text
        x="218"
        y="75"
        fill="var(--accent)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="end"
      >
        tunnel broker
      </text>

      <path d="M12 94H70" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M170 94H228" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <text
        x="120"
        y="97"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="middle"
        letterSpacing=".08em"
      >
        CUSTOMER BOUNDARY
      </text>

      <path
        d="M200 126V90"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <path
        d="M194 96L200 89L206 96"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="190"
        y="112"
        fill="var(--accent)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="end"
      >
        outbound TLS
      </text>

      <rect
        x="12"
        y="126"
        width="216"
        height="30"
        rx="4"
        fill="var(--panel-2)"
        stroke="var(--line)"
      />
      <text x="22" y="141" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="10">
        Edge
      </text>
      <text
        x="218"
        y="141"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="end"
      >
        customer Linux
      </text>
      <text
        x="218"
        y="152"
        fill="var(--ink-3)"
        fontFamily="var(--font-code)"
        fontSize="9"
        textAnchor="end"
      >
        no inbound port
      </text>
    </svg>
  );
}
