'use client';

import { useState } from 'react';
import { BookOpen, Check, Radio, Server } from 'lucide-react';
import { Bus, Database, Rack, Specialist } from '../art';
import './maintenance.css';

const hosts = [
  {
    name: 'web-01',
    service: 'Checkout API',
    role: 'Networking',
    specialist: 1,
    title: 'Drain traffic first.',
    advice:
      'There are still 38 connections on web-01. The second server is healthy. Confirm it can take the load, then plan to drain web-01 before restarting it.',
    checks: [
      [Server, 'Nginx status', '38 active connections'],
      [Radio, 'Peer health', 'web-02 · HTTP 200'],
      [BookOpen, 'Web runbook', 'Drain before restart'],
    ],
  },
  {
    name: 'db-01',
    service: 'PostgreSQL',
    role: 'Database',
    specialist: 0,
    title: 'Wait for the active migration.',
    advice:
      'Restarting db-01 would interrupt the orders migration and disconnect both checkout and billing. Check with the migration owner, then coordinate a maintenance window with both teams.',
    checks: [
      [Server, 'PostgreSQL', 'ALTER TABLE orders'],
      [Radio, 'Connected clients', 'Checkout · Billing'],
      [BookOpen, 'Database runbook', 'Defer during migrations'],
    ],
  },
  {
    name: 'worker-01',
    service: 'Order processing',
    role: 'Linux',
    specialist: 2,
    title: 'The queue is empty.',
    advice:
      'Both order workers are idle and the next batch starts in 45 minutes. This looks like a good window to request approval. Recheck the queue immediately before the restart.',
    checks: [
      [Server, 'Worker logs', '2 idle · 0 jobs in flight'],
      [Radio, 'Queue metric', '0 waiting'],
      [BookOpen, 'Batch runbook', 'Allow 30 minutes'],
    ],
  },
] as const;

function Equipment({ index }: { index: number }) {
  return (
    <svg
      className="maintenance-host"
      viewBox="0 0 250 230"
      fill="none"
      stroke="var(--ink)"
      strokeLinejoin="round"
      strokeWidth="1.35"
      aria-hidden="true"
    >
      <path fill="var(--edge)" d="M13 158v9l112 56 112-56v-9" />
      <path
        className="host-base"
        fill="var(--paper)"
        d="M13 158l112-56 112 56-112 56Z"
      />
      <path d="M28 158l97-49 97 49-97 48Z" opacity=".6" />
      {index === 0 ? (
        <Rack x={117} y={31} rows={3} w={92} accent />
      ) : index === 1 ? (
        <Database x={125} y={128} />
      ) : (
        <>
          <g transform="translate(167 16) scale(.77)">
            <Rack x={0} y={0} rows={4} w={78} />
          </g>
          <g transform="translate(94 66) scale(.77)">
            <Rack x={0} y={0} rows={3} w={78} accent />
          </g>
        </>
      )}
    </svg>
  );
}

export default function Maintenance() {
  const [active, setActive] = useState(0);
  const host = hosts[active];
  return (
    <section className="section maintenance team" id="maintenance">
      <div className="kicker">Everyday engineering</div>
      <h2>“Can I restart this host?”</h2>
      <p className="feature-lead">
        A restart command won’t tell you who’s still connected. Choose a host to
        see how Sentrune checks its services and compares what’s running with
        your team’s runbooks.
      </p>
      <div className="host-choices" role="group" aria-label="Choose a host">
        <svg
          className="maintenance-bus"
          viewBox="0 0 900 220"
          aria-hidden="true"
          fill="none"
        >
          <defs>
            <pattern
              id="maintenance-grid"
              width="56"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 14L28 0 56 14 28 28Z"
                stroke="var(--ink)"
                strokeWidth=".65"
              />
            </pattern>
          </defs>
          <path
            fill="url(#maintenance-grid)"
            opacity=".23"
            d="M0 0H900V220H0Z"
          />
          {[150, 450].map((x) => (
            <Bus
              key={x}
              count={3}
              d={`M${x} 146l61-31q16-8 32 0l41 21q16 8 32 0l41-21q16-8 32 0l61 31`}
            />
          ))}
        </svg>
        {hosts.map(({ name, service }, i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <Equipment index={i} />
            <b>
              {active === i && <Check />}
              {name}
            </b>
            <span>{service}</span>
          </button>
        ))}
      </div>
      <div className="maintenance-answer" aria-live="polite">
        <div className="host-assessment" key={host.name}>
          <Specialist type={host.specialist} />
          <div>
            <div className="host-byline">
              {host.role} specialist <span>·</span> @{host.name}
            </div>
            <h3>{host.title}</h3>
            <p>{host.advice}</p>
          </div>
        </div>
        <dl>
          {host.checks.map(([Icon, label, result]) => (
            <div key={label}>
              <dt>
                <Icon />
                {label}
              </dt>
              <dd>{result}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="demo-note">
        Synthetic data <span>·</span> Read-only investigation
      </div>
    </section>
  );
}
