import { Specialist } from '../art';

function Plugin() {
  return (
    <g transform="translate(8 19) rotate(-7 72 46)">
      <rect x="5" y="6" width="136" height="85" rx="9" fill="var(--edge)" />
      <rect width="136" height="85" rx="9" fill="var(--paper)" />
      <rect x="9" y="9" width="118" height="45" rx="4" fill="#242422" />
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d={`M${18 + i * 6.6} 45v-${9 + i * 1.15}`}
          strokeWidth="4"
          stroke={i < 12 ? '#faf9f6' : 'var(--signal)'}
        />
      ))}
      <circle cx="116" cy="69" r="7" fill="var(--signal)" />
      <path d="M116 69l3-4M12 65h45m-45 5h30" strokeWidth="2" />
    </g>
  );
}

function Calendar() {
  return (
    <g transform="translate(21 14) rotate(5 59 50)">
      <path d="M6 0H113L133 98H0Z" fill="var(--edge)" />
      <rect width="117" height="98" rx="6" fill="var(--paper)" />
      <path d="M0 27V6Q0 0 6 0H111Q117 0 117 6V27Z" fill="var(--signal)" />
      {[19, 38, 79, 98].map((x) => (
        <rect
          key={x}
          x={x - 3}
          y="-7"
          width="6"
          height="21"
          rx="3"
          fill="var(--paper)"
        />
      ))}
      <path
        d="M14 42H102M14 59H102M14 76H102"
        strokeWidth="9"
        strokeDasharray="12 7"
        stroke="var(--edge)"
      />
      <circle cx="84" cy="70" r="33" fill="var(--paper)" />
      <circle
        cx="84"
        cy="70"
        r="28"
        strokeDasharray="1.5 5.83"
        strokeWidth="4"
      />
      <path d="M84 91V70L69 55" strokeWidth="3" stroke="var(--brand)" />
      <circle cx="84" cy="70" r="3" fill="var(--signal)" />
    </g>
  );
}

function Runbook() {
  return (
    <g transform="translate(26 12) rotate(-8 54 54)">
      <path d="M10 0H107V107H10Q1 107 1 98V10Q1 0 10 0Z" fill="var(--edge)" />
      <path d="M106 90H11Q-2 97 11 104H106Z" fill="var(--paper)" />
      <path d="M105 96H15M105 100H26" />
      <path d="M0 98V10Q0 0 10 0H107V90H10Q1 90 0 98Z" fill="var(--paper)" />
      <path d="M14 0V90M78 97V116L86 110 94 116V97Z" fill="var(--signal)" />
      <path d="M50 26H93M50 46H87M50 66H93" strokeWidth="3" />
      {[22, 42, 62].map((y) => (
        <path
          key={y}
          d={`M26 ${y}l5 6 10-11`}
          stroke="var(--brand)"
          strokeWidth="3"
        />
      ))}
    </g>
  );
}

const inputs = [
  {
    Art: Plugin,
    label: 'Edge plugins',
    detail:
      'Configure installed plugins per host to collect logs, traces or custom metrics like queue depth.',
    evidence: '620 jobs waiting',
  },
  {
    Art: Calendar,
    label: 'MCP servers',
    detail:
      'An admin can connect an external tool to look up the carrier’s maintenance window. Untrusted calls require review by default.',
    evidence: 'Maintenance ends at 10:30',
  },
  {
    Art: Runbook,
    label: 'Knowledge & runbooks',
    detail:
      'Sync engineering notes from Git. AI Engineer can look up who owns the service and how long to wait before paging them.',
    evidence: 'Allow 15 minutes to drain',
  },
];

export default function Context() {
  return (
    <div className="band" id="context">
      <section className="section extension-context">
        <div className="cap-heading">
          <div className="kicker">Inside the recommendation</div>
          <h2>The case for waiting.</h2>
          <p className="feature-lead">
            A growing queue looks urgent. Three pieces of evidence tell the
            on-call engineer when to intervene.
          </p>
        </div>
        <div className="context-inputs">
          {inputs.map(({ Art, label, detail, evidence }) => (
            <div key={label}>
              <svg
                viewBox="0 0 160 136"
                className="cap-ink"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <Art />
              </svg>
              <h3>{label}</h3>
              <p>{detail}</p>
              <b>{evidence}</b>
            </div>
          ))}
        </div>
        <div className="context-conclusion team">
          <Specialist type={2} />
          <div>
            <h3>Check again at 10:45.</h3>
            <p>
              Give the worker time to catch up. If the backlog is still growing,
              page Fulfillment before considering a restart.
            </p>
            <span className="demo-label">
              Shipping example · Synthetic data
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
