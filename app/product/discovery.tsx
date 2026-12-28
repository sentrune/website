'use client';

import { useState } from 'react';
import { ArrowRight, ChevronRight, Network } from 'lucide-react';
import { Mark, Reveal, Tech } from '../ui';

const layers = [
  {
    name: 'Linux infrastructure',
    copy: 'Install Edge on your own Linux server. It connects outbound and reports host details, processes and discovered services.',
    title: 'web-01',
    rows: [
      ['ubuntu', 'Ubuntu 24.04', 'Edge connected'],
      ['nginx', 'nginx.service', 'Running'],
      ['nodejs', 'checkout-api', '4 processes'],
    ],
    finding:
      'Nginx and checkout run on the same host. CPU is at 36% and memory at 58%. I’d check where requests spend their time.',
    href: '/infrastructure/',
    link: 'See Edge discovery',
  },
  {
    name: 'Applications & traces',
    copy: 'Group repeated errors from configured logs. Compare the timing with metrics and traces from your existing tools. Linux process and log diagnostics work across runtimes without a language-specific profiler.',
    title: 'checkout-api',
    rows: [
      ['prometheus', 'Request p95', '1.8 s'],
      ['nodejs', 'Application log', 'Pool timeout'],
      ['opentelemetry', 'Trace 6ae19f', '1.6 s waiting'],
    ],
    finding:
      'The query took just 85 ms. Most of the delay came before it started, while checkout waited for a connection.',
    href: '/applications/#workloads',
    link: 'Explore application diagnostics',
  },
  {
    name: 'Database intelligence',
    copy: 'Configure exporters for PostgreSQL, MySQL, Redis or MongoDB. Dedicated PostgreSQL and Redis adapters can go deeper with the right credentials and permissions.',
    title: 'postgres-prod',
    rows: [
      ['postgresql', 'Connections', '98 / 100'],
      ['nodejs', 'checkout-api', '91 sessions'],
      ['python', 'order-worker', '7 sessions'],
    ],
    finding:
      'Four checkout replicas can now use all 100 connections. The release raised each pool from 10 to 25. Review that change first.',
    href: '/applications/#databases',
    link: 'Explore database diagnostics',
  },
  {
    name: 'Runbooks, MCP & skills',
    copy: 'Connect a Git runbook or a trusted MCP server. Admins can add supported plugins and skills under your workspace’s tool and approval policies.',
    title: 'Release review',
    rows: [
      ['git', 'pool.md', '20 reserved'],
      ['postgresql', 'Budget check', 'Over limit'],
      ['slack', 'Owner lookup', '#payments-ops'],
    ],
    finding:
      'Payments owns this service. Their runbook reserves 20 connections. Restoring the previous pool size would keep checkout within budget.',
    href: '/extensibility/#workbench',
    link: 'Try configured tools',
  },
];

export default function Discovery() {
  const [active, setActive] = useState(0);
  const layer = layers[active];
  return (
    <section className="section workspace-context" id="discovery">
      <div>
        <div className="kicker">Workspace context</div>
        <h2>What’s behind a slow checkout?</h2>
        <div className="layers">
          {layers.map(({ name, copy }, i) => (
            <div key={name}>
              <button
                onClick={() => setActive(i)}
                aria-expanded={i === active}
                aria-controls={`layer-${i}`}
                aria-disabled={i === active}
              >
                <span>0{i + 1}</span>
                {name}
                <ChevronRight />
              </button>
              <Reveal id={`layer-${i}`} open={active === i}>
                <p>{copy}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
      <div className="sample-panel inspector" aria-live="polite">
        <div className="sample-heading">
          <Network />
          {layer.title}
          <span className="synthetic">Synthetic data</span>
        </div>
        <div key={active}>
          {layer.rows.map(([icon, key, value]) => (
            <div className="fact" key={key}>
              <Tech name={icon} />
              {key}
              <span>{value}</span>
            </div>
          ))}
          <div className="byline">
            <Mark size={19} />
            AI Engineer
          </div>
          <p>{layer.finding}</p>
          <a className="feature-link" href={layer.href}>
            {layer.link} <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
