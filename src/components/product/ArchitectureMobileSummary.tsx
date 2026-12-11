export function ArchitectureMobileSummary() {
  return (
    <figure className="mx-auto w-full max-w-[36rem] overflow-hidden rounded-[var(--radius-md)] border border-line bg-panel shadow-[var(--shadow-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink">
          Manager, Frontier &amp; Edge
        </span>
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-accent">
          Outbound-only TLS
        </span>
      </div>

      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-labelledby="mobile-architecture-title mobile-architecture-desc"
        className="h-auto w-full"
      >
        <title id="mobile-architecture-title">Compact deployment topology</title>
        <desc id="mobile-architecture-desc">
          Manager governs policy, approvals and audit in the Sentrune cloud.
          Frontier brokers authenticated outbound TLS sessions. Edge runs on the
          customer Linux host, dials out to Frontier and opens no inbound port.
        </desc>

        <rect
          x="4"
          y="4"
          width="312"
          height="76"
          rx="7"
          fill="var(--panel-2)"
          stroke="var(--line)"
        />
        <text
          x="16"
          y="22"
          fill="var(--ink-3)"
          fontFamily="var(--font-code)"
          fontSize="10"
          letterSpacing=".08em"
        >
          SENTRUNE CLOUD
        </text>
        <rect
          x="16"
          y="30"
          width="134"
          height="38"
          rx="4"
          fill="var(--panel)"
          stroke="var(--line)"
        />
        <text x="26" y="45" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="10">
          Manager
        </text>
        <text x="26" y="58" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          policy · approvals
        </text>
        <rect
          x="162"
          y="30"
          width="142"
          height="38"
          rx="4"
          fill="var(--panel)"
          stroke="var(--line)"
        />
        <text x="172" y="45" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="10">
          Frontier
        </text>
        <text x="172" y="58" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          tunnel broker
        </text>

        <path
          d="M4 100H316"
          stroke="var(--line-strong)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text
          x="160"
          y="96"
          fill="var(--ink-3)"
          fontFamily="var(--font-code)"
          fontSize="9"
          textAnchor="middle"
          letterSpacing=".08em"
        >
          CUSTOMER BOUNDARY
        </text>

        <rect
          x="4"
          y="120"
          width="312"
          height="96"
          rx="7"
          fill="var(--panel)"
          stroke="var(--line)"
        />

        <path
          d="M180 144V78"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <path
          d="M174 84L180 77L186 84"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="192" y="114" fill="var(--accent)" fontFamily="var(--font-code)" fontSize="9">
          outbound TLS only
        </text>
        <text
          x="16"
          y="138"
          fill="var(--ink-3)"
          fontFamily="var(--font-code)"
          fontSize="10"
          letterSpacing=".08em"
        >
          CUSTOMER LINUX
        </text>
        <rect
          x="16"
          y="146"
          width="180"
          height="50"
          rx="4"
          fill="var(--panel-2)"
          stroke="var(--line)"
        />
        <text x="26" y="162" fill="var(--ink)" fontFamily="var(--font-code)" fontSize="10">
          Edge
        </text>
        <text x="26" y="176" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          Go systemd agent
        </text>
        <text x="26" y="189" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          read-only probes · validation
        </text>
        <rect
          x="208"
          y="146"
          width="96"
          height="20"
          rx="3"
          fill="var(--panel-2)"
          stroke="var(--line)"
        />
        <text x="216" y="160" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          nginx.service
        </text>
        <rect
          x="208"
          y="172"
          width="96"
          height="20"
          rx="3"
          fill="var(--panel-2)"
          stroke="var(--line)"
        />
        <text x="216" y="186" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          checkout-api
        </text>
        <text x="16" y="208" fill="var(--ink-3)" fontFamily="var(--font-code)" fontSize="9">
          No inbound agent port · customer-owned hosts
        </text>
      </svg>

      <figcaption className="border-t border-line px-4 py-2.5 text-[0.75rem] leading-[1.5] text-ink-3">
        Edge and Manager dial outbound TLS to Frontier. The host never accepts an
        inbound Sentrune connection.
      </figcaption>
    </figure>
  );
}
