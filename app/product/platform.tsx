import {
  Activity,
  ArrowUpRight,
  Database,
  GitBranch,
  Plug,
  Radar,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { Bus } from '../art';
import './platform.css';

type Capability = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const evidence: Capability[] = [
  {
    title: 'Infrastructure discovery',
    description:
      'See which processes and services run on each Linux host through the Edge agent you install.',
    href: '/infrastructure/',
    icon: Server,
  },
  {
    title: 'Applications & databases',
    description:
      'Trace a recurring error to a service, then check for a slow query, a lock or a full connection pool.',
    href: '/applications/',
    icon: Database,
  },
  {
    title: 'Observability',
    description:
      'Compare a latency spike in Prometheus with matching Loki logs and Tempo traces from your connected tools.',
    href: '/integrations/',
    icon: Activity,
  },
];

const operations: Capability[] = [
  {
    title: 'Proactive operations',
    description:
      'Continuously monitor configured services. Eligible alerts and application errors can trigger background investigations.',
    href: '/proactive-operations/',
    icon: Radar,
  },
  {
    title: 'Source & releases',
    description:
      'Compare a release with connected source. Review a proposed repair and test it in isolation.',
    href: '/source-releases/',
    icon: GitBranch,
  },
  {
    title: 'Security & approvals',
    description:
      'Review the exact target and action. Authorize consequential changes and verify recovery separately.',
    href: '/security/',
    icon: ShieldCheck,
  },
];

function Branches({ items }: { items: Capability[] }) {
  return (
    <div className="platform-branches">
      {items.map(({ title, description, href, icon: Icon }) => (
        <a key={title} href={href}>
          <Icon />
          <div>
            <h3>
              {title} <ArrowUpRight />
            </h3>
            <p>{description}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

function Processor() {
  return (
    <svg
      className="processor"
      viewBox="0 0 300 250"
      fill="none"
      stroke="var(--ink)"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform="translate(150 143)">
        <path
          d="M-134 36L0 -31 134 36 0 103Z"
          stroke="none"
          fill="var(--art-shadow)"
        />
        {[0, -24, -48].map((y, layer) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-126 0v16L0 79l126-63V0" fill="var(--paper)" />
            <path d="M0 63v16l126-63V0" fill="var(--edge)" />
            <path
              d="M-126 0L0 -63 126 0 0 63Z"
              fill={layer === 1 ? 'var(--signal)' : 'var(--paper)'}
            />
            <path d="M-115 0L0 -57.5 115 0 0 57.5Z" />
            {[-1, 1].map((side) => (
              <g key={side} transform={`scale(${side} 1)`}>
                {Array.from({ length: 17 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${12 + i * 6} ${60 - i * 3}v10`}
                    strokeWidth="2"
                    stroke={layer === 1 ? 'var(--signal)' : 'var(--ink)'}
                  />
                ))}
                <circle cx="116" cy="13" r="2.5" fill="var(--signal)" />
              </g>
            ))}
          </g>
        ))}
        <g className="processor-lid">
          <path d="M-87 -64v16L0 -4.5l87-43.5v-16" fill="var(--edge)" />
          <path
            d="M-87 -64L0 -107.5 87 -64 0 -20.5Z"
            fill="var(--signal)"
            stroke="var(--wire-edge)"
          />
          <path d="M-75 -64L0 -101.5 75 -64 0 -26.5Z" stroke="#ffd4ae" />
          <path
            transform="matrix(1.48 .74 -1.48 .74 0 -90)"
            stroke="none"
            fill="#fffefa"
            d="M9 1H36L29 10H11L7 15H0ZM10 13H34L26 23H2ZM0 35L7 26H25L29 21H36L27 35Z"
          />
        </g>
      </g>
    </svg>
  );
}

function Connections() {
  return (
    <svg
      className="platform-wires"
      viewBox="0 0 440 450"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {['translate(0 0)', 'translate(440 0) scale(-1 1)'].map((transform) => (
        <g key={transform} transform={transform}>
          {[0, 1, 2].map((n) => (
            <g key={n}>
              <Bus
                d={
                  [
                    'M12 69h25q10 0 15 10l28 56q5 10 15 15l98 49',
                    'M12 219H175',
                    'M12 369h25q10 0 15-10l28-56q5-10 15-15l98-49',
                  ][n]
                }
                count={3}
              />
              <rect
                x="5"
                y={61 + n * 150}
                width="12"
                height="28"
                rx="3"
                fill="var(--paper)"
                stroke="var(--ink)"
              />
              <path
                d={`M11 ${67 + n * 150}v16`}
                stroke="var(--signal)"
                strokeWidth="3"
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Platform() {
  return (
    <section className="platform-band" id="platform">
      <div className="section">
        <div className="kicker">The Sentrune platform</div>
        <h2>What can your AI Engineer do?</h2>
        <p className="feature-lead">
          Ask a question or start with an alert. Sentrune checks the systems
          behind your service, explains what changed and proposes a next step
          for your team to review.
        </p>
        <div className="platform-map">
          <Branches items={evidence} />
          <a className="platform-core" href="/ai-engineer/">
            <Connections />
            <Processor />
            <h3>
              AI Engineer <ArrowUpRight />
            </h3>
          </a>
          <Branches items={operations} />
        </div>
        <a className="platform-tools" href="/extensibility/">
          <Plug />
          <h3>
            Tools & knowledge <ArrowUpRight />
          </h3>
          <p>
            Give assistants access to runbooks and approved MCP tools.
            Add Edge plugins, reusable skills and supported workflows within
            your team’s permissions.
          </p>
        </a>
      </div>
    </section>
  );
}
