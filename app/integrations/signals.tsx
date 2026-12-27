'use client';

import { useState } from 'react';
import { ArrowRight, FileText, GitFork } from 'lucide-react';
import { DemoLabel, Finding } from '../capabilities';
import { Tech } from '../ui';

const moments = [
  {
    time: '13:58',
    event: 'Baseline',
    latency: '180 ms',
    logs: '0 timeouts',
    wait: '12 ms',
    title: 'Checkout is steady on v2.4.0',
    finding:
      'The four replicas share a limit of 40 connections. A sampled request spends just 12 ms waiting for one. Use this as the baseline.',
  },
  {
    time: '14:03',
    event: 'Timeouts',
    latency: '1.2 s',
    logs: '3 timeouts',
    wait: '540 ms',
    title: 'The first timeouts follow v2.4.1',
    finding:
      'Loki shows pool timeouts on the new checkout replicas. The trace puts the delay before the SQL query. Compare connection settings across versions.',
  },
  {
    time: '14:08',
    event: 'Alert',
    latency: '1.8 s',
    logs: '26 timeouts',
    wait: '1,600 ms',
    title: 'Checkout is waiting for a connection',
    finding:
      'Alertmanager flagged high latency. The checkout trace shows 1,600 ms of pool wait and just 85 ms of SQL. Inspect the pool limit in v2.4.1 first.',
  },
];

// The three samples sit at the centers of the equal-width time controls.
const latency = [
  174, 182, 170, 190, 180, 178, 180, 172, 177, 181, 189, 180, 220, 175, 198,
  210, 250, 500, 1200, 1110, 1390, 1220, 1200, 1100, 1280, 1620, 1400, 1690,
  1560, 1780, 1800, 1660, 1910, 1570, 1750, 1810, 1690,
];
const timeouts = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 3, 6, 4, 7, 9, 12,
  13, 11, 18, 20, 26, 16, 20, 24, 16, 22, 18,
];

function Recording({ index }: { index: number }) {
  const points = latency.map((n, i) => `${i * 20},${62 - n / 38}`).join(' ');
  return (
    <div className="signal-paper" aria-hidden="true">
      <svg viewBox="0 0 720 216" preserveAspectRatio="none" fill="none">
        <defs>
          <pattern
            id="signal-hatch"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 6L6 0" stroke="var(--brand)" opacity=".48" />
          </pattern>
        </defs>
        <polygon points={`0,64 ${points} 720,64`} fill="url(#signal-hatch)" />
        <polyline
          points={points}
          stroke="var(--brand)"
          strokeWidth="2.4"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <path d="M0 72H720M0 144H720" stroke="var(--line)" />
        {timeouts.map((n, i) => (
          <g key={i} fill={n > 0 ? 'var(--brand)' : 'var(--ink)'}>
            <rect
              x={i * 20 - 5}
              y={132 - n * 2}
              width="10"
              height={n * 2 + 3}
              rx="1.5"
            />
          </g>
        ))}
        {[
          [12, 180],
          [540, 720],
          [1600, 1800],
        ].map(([wait, total], i) => (
          <g key={wait} transform={`translate(${i * 240 + 12} 157)`}>
            <path
              d={`M0 4V39H${(wait + 30) * 0.12}M0 22H4`}
              stroke="var(--ink)"
              strokeDasharray="3 2"
            />
            <rect width={total * 0.12} height="9" rx="4" fill="var(--ink)" />
            <rect
              x="3.6"
              y="17"
              width={wait * 0.12}
              height="10"
              rx="3"
              fill="var(--brand)"
            />
            <rect
              x={(wait + 30) * 0.12}
              y="34"
              width="10"
              height="10"
              rx="3"
              fill="var(--ink)"
            />
          </g>
        ))}
      </svg>
      <div
        className="signal-pin"
        style={{ left: `${((index + 0.5) * 100) / 3}%` }}
      >
        <i
          style={{
            top: `${((62 - latency[index * 12 + 6] / 38) / 216) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

export function Correlation() {
  const [index, select] = useState(2);
  const moment = moments[index];
  return (
    <div className="correlator">
      <div className="signal-caption">
        <b>checkout-api</b>
        <DemoLabel />
      </div>
      <div className="signal-roll">
        <div className="signal-sources">
          <div>
            <Tech name="prometheus" size={23} />
            <span>
              Prometheus<small>p95 latency</small>
            </span>
          </div>
          <div>
            <FileText />
            <span>
              Loki<small>Pool errors / min</small>
            </span>
          </div>
          <div>
            <GitFork />
            <span>
              Tempo<small>Pool wait</small>
            </span>
          </div>
        </div>
        <Recording index={index} />
        <div className="signal-values" aria-live="polite" aria-atomic="true">
          <span>
            <span className="sr-only">p95 latency </span>
            {moment.latency}
          </span>
          <span>
            {moment.logs}
            <span className="sr-only"> per minute</span>
          </span>
          <span>
            <span className="sr-only">Pool wait </span>
            {moment.wait}
          </span>
        </div>
        <div
          className="signal-choices"
          role="group"
          aria-label="Compare the incident over time"
        >
          {moments.map(({ time, event }, i) => (
            <button
              key={time}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <time>{time}</time>
              {event}
            </button>
          ))}
        </div>
      </div>
      <div className="signal-verdict" aria-live="polite">
        <Finding key={index} type={1} label={moment.title}>
          {moment.finding}
        </Finding>
        <a className="feature-link" href="/source-releases/">
          Inspect the release <ArrowRight />
        </a>
      </div>
    </div>
  );
}

const samples = [
  { name: 'Before release', total: 180, wait: 12, sql: 82 },
  { name: 'During alert', total: 1800, wait: 1600, sql: 85 },
];

export function Trace() {
  const [index, select] = useState(1);
  const { total, wait, sql } = samples[index];
  return (
    <div className="trace-compare">
      <div
        className="cap-tabs"
        role="group"
        aria-label="Compare sampled traces"
      >
        {samples.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="sample-panel">
        <div className="sample-heading">
          <Tech name="opentelemetry" />
          POST /checkout<span className="synthetic">Synthetic data</span>
        </div>
        <div className="trace-spans" aria-live="polite">
          {[
            ['Request', 0, total],
            ['Acquire connection', 30, wait],
            ['SQL query', 30 + wait, sql],
          ].map(([name, start, duration]) => (
            <div key={name}>
              <div>
                {name} <b>{duration} ms</b>
              </div>
              <div>
                <i
                  style={{
                    marginLeft: `${Number(start) / 18}%`,
                    width: `${Number(duration) / 18}%`,
                  }}
                />
              </div>
            </div>
          ))}
          <p>
            The pool wait accounts for{' '}
            <b>{Math.round((100 * wait) / total)}%</b> of this request.
          </p>
        </div>
      </div>
    </div>
  );
}
