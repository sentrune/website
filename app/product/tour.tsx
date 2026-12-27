'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  CircleAlert,
  GitBranch,
  Server,
  Plug,
  Radio,
  Zap,
} from 'lucide-react';
import { Bus, Database, Rack } from '../art';
import Console, { Timeline } from '../console';
import { Mark } from '../ui';
import type { Navigation } from '../workspace';

function Topology() {
  return (
    <svg
      viewBox="0 0 500 235"
      aria-hidden="true"
      stroke="var(--ink)"
      strokeLinejoin="round"
      strokeWidth="1.3"
      fill="none"
    >
      <g opacity=".23" strokeWidth=".8">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 42 - 210} 55l370 185M${i * 42 + 158} 55L${i * 42 - 212} 240`}
          />
        ))}
      </g>
      <Bus d="M92 142l97 48q16 8 32 0l145-72" count={3} />
      <Bus d="M421 135l-104 52q-16 8-32 0l-35-18" count={3} />
      <g transform="translate(252 100) scale(.66)">
        <Database x={0} y={0} />
      </g>
      <g transform="translate(85 52) scale(.72)">
        <Rack x={0} y={0} rows={4} accent />
      </g>
      <g transform="translate(403 62) scale(.72)">
        <Rack x={0} y={0} rows={3} />
      </g>
      <g
        fill="var(--text)"
        stroke="none"
        fontFamily="var(--mono)"
        fontSize="16"
        textAnchor="middle"
      >
        <text x="92" y="216">
          web-01
        </text>
        <text x="252" y="157">
          db-01
        </text>
        <text x="410" y="216">
          worker-01
        </text>
      </g>
    </svg>
  );
}

function Production({ go, ask }: Navigation) {
  const events = [
    [CircleAlert, 'Elevated checkout latency', 'Incident opened', '14:08', 4],
    [GitBranch, 'checkout-api v2.4.1', 'Release', '14:02', 7],
    [Server, 'Nginx certificate refreshed', 'web-01', '08:40', 2],
  ] as const;
  return (
    <div className="desk production">
      <div className="desk-title">
        <h3>Production</h3>
        <small>Atlas Labs · 14:10 UTC</small>
      </div>
      <div className="snapshot">
        <button className="topology" onClick={() => go(2)}>
          <b>
            <i className="dot" />3 connected hosts <ChevronRight />
          </b>
          <Topology />
        </button>
        <div className="dispatch">
          <b>
            <Mark size={19} />
            AI Engineer
          </b>
          <p>
            Checkout slowed after v2.4.1. Only two PostgreSQL connections are
            free.
          </p>
          <div>
            Checkout p95 <strong>1.8 s</strong>
          </div>
          <Timeline index={0} />
          <button className="jump" onClick={() => ask(0)}>
            Open investigation <ArrowRight />
          </button>
        </div>
      </div>
      <div className="activity-log">
        <b>Recent activity</b>
        {events.map(([Icon, label, detail, time, id]) => (
          <button key={label} onClick={() => go(id)}>
            <Icon />
            {label}
            <span>{detail}</span>
            <time>{time}</time>
            <ChevronRight />
          </button>
        ))}
      </div>
    </div>
  );
}

function Incident({ ask, trace }: Navigation) {
  return (
    <div className="desk">
      <div className="desk-title">
        <h3>Elevated checkout latency</h3>
        <small>Open · 14:08 UTC</small>
      </div>
      <div className="incident-events">
        <p>
          <time>14:02</time>Checkout v2.4.1 starts on web-01.
        </p>
        <p>
          <time>14:03</time>First connection timeout in the application log.
        </p>
        <p>
          <time>14:08</time>Alertmanager reports five minutes above the latency
          threshold.
        </p>
      </div>
      <div className="briefing">
        <b>
          <Mark size={18} />
          Investigation finding
        </b>
        <p>
          Requests spend most of their time waiting for a database connection.
          Compare the wait with the query itself in trace 6ae19f.
        </p>
        <div className="inspection-actions">
          <button className="jump" onClick={trace}>
            View trace <ArrowRight />
          </button>
          <button className="jump" onClick={() => ask(0)}>
            Ask AI Engineer
          </button>
        </div>
      </div>
    </div>
  );
}

const tools = [
  [
    Plug,
    'MCP server',
    'Service directory',
    'Look up owner',
    'Payments owns checkout-api. The on-call channel is #payments-ops.',
  ],
  [
    Radio,
    'Edge plugin',
    'PostgreSQL exporter',
    'Read metric',
    '98 of 100 connections in use on db-01.',
  ],
  [
    Zap,
    'Skill',
    'Connection budget',
    'Check limits',
    'Four pools of 25 leave no reserve. The team runbook calls for 20 spare connections.',
  ],
] as const;

function Extensions() {
  const [active, setActive] = useState(0);
  const [ran, setRan] = useState(false);
  const [Icon, , name, action, result] = tools[active];
  return (
    <div className="desk">
      <div className="desk-title">
        <h3>Configured tools</h3>
        <small>Production · Read only</small>
      </div>
      <div className="segmented">
        {tools.map(([, label], i) => (
          <button
            key={label}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setRan(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="briefing">
        <b>
          <Icon />
          {name}
        </b>
        <p role="status">
          {ran
            ? result
            : 'Available to AI Engineer under this workspace’s tool policy.'}
        </p>
        <button className="jump" onClick={() => setRan(!ran)}>
          {ran ? 'Reset demo' : action} <ArrowRight />
        </button>
      </div>
      <p>
        Admins configure MCP connections and install supported packages.
        Permissions and approval rules still apply.
      </p>
    </div>
  );
}

export default function ProductTour() {
  return (
    <div className="product-tour">
      <Console
        tour={{
          overview: Production,
          incident: Incident,
          extensions: Extensions,
        }}
      />
    </div>
  );
}
