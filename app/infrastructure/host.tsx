'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  KeyRound,
  LockKeyhole,
  Network,
  RotateCcw,
  Server,
} from 'lucide-react';
import { Bus, Rack } from '../art';
import { DemoResult, Finding, Plinth } from '../capabilities';
import { FeatureTitle } from '../feature';
import { Tech } from '../ui';

function Connection({ step }: { step: number }) {
  return (
    <svg
      className="cap-ink host-art"
      viewBox="0 0 620 420"
      aria-hidden="true"
      strokeWidth="1.2"
    >
      <defs>
        <pattern
          id="rack-grid"
          width="68"
          height="34"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 17L34 0 68 17 34 34Z" strokeWidth=".7" />
          <circle cx="34" r="1.8" fill="var(--ink)" />
        </pattern>
      </defs>
      <path
        d="M-40 162L278 3 660 194V290L346 447 -40 254Z"
        fill="url(#rack-grid)"
        stroke="none"
        opacity=".24"
      />
      <g transform="translate(192 28) scale(.88)">
        <Rack x={0} y={0} w={110} rows={5} />
      </g>
      <g transform="translate(82 76) scale(.8)">
        <Rack x={0} y={0} w={88} rows={6} />
      </g>
      <Plinth x={209} y={278} width={264} />
      <Rack x={194} y={65} w={106} rows={7} accent />
      <Plinth x={500} y={204} width={189} />
      <g opacity={step === 0 ? 0.55 : 1}>
        <Bus d="M230 268l90 45q19 10 38 0l126-63q16-8 16-24v-20" count={4} />
      </g>
      <g transform="translate(500 179)">
        <path d="M-70 0v23l70 35 70-35V0" fill="var(--edge)" />
        <path d="M-70 0L0 -35 70 0 0 35Z" fill="var(--paper)" />
        <path d="M-70 9L0 44 70 9v6L0 50 -70 15Z" fill="var(--signal)" />
        <path d="M-27 -53v-23a27 27 0 0 1 54 0v23" strokeWidth="14" />
        <path
          d="M-27 -53v-23a27 27 0 0 1 54 0v23"
          stroke="var(--edge)"
          strokeWidth="10"
        />
        <rect
          x="-46"
          y="-60"
          width="92"
          height="70"
          rx="12"
          fill="var(--paper)"
        />
        <rect
          x="-40"
          y="-54"
          width="80"
          height="58"
          rx="8"
          fill={step === 2 ? 'var(--positive)' : 'var(--signal)'}
        />
        {step === 2 ? (
          <path
            d="M-16 -25l11 11 22-23"
            stroke="var(--canvas)"
            strokeWidth="6"
          />
        ) : (
          <path d="M-4 -23a9 9 0 1 1 8 0L7 -9H-7Z" fill="var(--paper)" />
        )}
      </g>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(${370 + i * 22} ${283 - i * 11})`}
          stroke="var(--signal)"
          strokeWidth="4"
        >
          <path d="M-11 -1L0 0l-5 10" />
        </g>
      ))}
      {[
        [38, 36],
        [339, 60],
        [566, 264],
        [85, 318],
        [408, 351],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-6 0H6M0 -6V6" />
          <path d="M0 10V40" strokeDasharray="2 4" />
          <circle cy="41" r="3" fill="var(--brand)" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

const stages = [
  [
    Server,
    'Add web-01 to Production',
    'Create a short-lived enrollment for this server in your workspace.',
    'Create enrollment',
  ],
  [
    KeyRound,
    'Single-use enrollment ready',
    'Run the one-time install command on your own Linux host. This demo simulates that step.',
    'Simulate installation',
  ],
  [
    Check,
    'Edge connected',
    'Identity verified. Edge found Nginx and checkout-api on web-01.',
    'Inspect services',
  ],
] as const;

export function Enrollment() {
  const [step, setStep] = useState(0);
  const [Icon, title, body, action] = stages[step];
  return (
    <section className="section cap-pair enroll">
      <div>
        <FeatureTitle label="Infrastructure & discovery">
          Your servers,
          <br /> in context
        </FeatureTitle>
        <p className="feature-lead">
          <a className="guide-link" href="/docs/infrastructure/#enroll-one-server">Install the lightweight Edge agent</a>{' '}
          on your Linux hosts. Sentrune
          discovers running services, monitors the ones you configure and can
          start investigating when a check fails.
        </p>
        <div className="host-boundary">
          <LockKeyhole /> Authenticated outbound connection
        </div>
        <p className="no-inbound">No inbound management port required.</p>
      </div>
      <div className="enroll-scene">
        <Connection step={step} />
        <div className="sample-panel enrollment">
          <DemoResult state={step}>
            <b>
              <Icon />
              {title}
            </b>
            <p>{body}</p>
          </DemoResult>
          <div>
            {step < 2 ? (
              <button className="btn compact" onClick={() => setStep(step + 1)}>
                {action} <ArrowRight />
              </button>
            ) : (
              <a className="btn compact" href="#hosts">
                {action} <ArrowRight />
              </a>
            )}
            {step > 0 && (
              <button
                className="icon"
                aria-label="Reset enrollment"
                onClick={() => setStep(0)}
              >
                <RotateCcw />
              </button>
            )}
            <span className="synthetic">Synthetic data</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const fleet = [
  {
    host: 'web-01',
    lastSeen: '06:45:03',
    os: 'ubuntu',
    release: 'Ubuntu 24.04',
    usage: [36, 58, 84],
    services: [
      ['nginx', 'Nginx', ':443'],
      ['nodejs', 'media-api', ':8080'],
    ],
    check: 'Why do uploads fail with 16% of the disk free?',
    finding:
      'The volume has space left but no free inodes. Thousands of tiny files fill the upload cache. Review its retention policy and get approval before removing anything.',
  },
  {
    host: 'worker-01',
    lastSeen: '06:44:57',
    os: 'ubuntu',
    release: 'Ubuntu 22.04',
    usage: [18, 61, 37],
    services: [
      ['python', 'order-worker', '2 processes'],
      ['redis', 'Redis', ':6379'],
    ],
    check: 'Why did the order worker restart?',
    finding:
      'A Redis timeout appears just before the worker exited. Both processes are running again. Check queue depth to see whether they are catching up.',
  },
  {
    host: 'db-01',
    lastSeen: '06:45:01',
    os: 'debian',
    release: 'Debian 12',
    usage: [28, 76, 51],
    services: [
      ['postgresql', 'PostgreSQL', ':5432'],
      ['prometheus', 'postgres_exporter', ':9187'],
    ],
    check: 'Does the database have room for more clients?',
    finding:
      'The configured exporter shows 98 of 100 connections in use. Compare the API and worker pool limits before adding another replica.',
  },
];

export function Fleet() {
  const [index, select] = useState(0);
  const [checked, run] = useState(false);
  const host = fleet[index];
  return (
    <div className="band" id="hosts">
      <section className="section fleet-section">
        <div className="cap-heading">
          <div className="kicker">Workspace inventory</div>
          <h2>What’s running where?</h2>
          <p className="feature-lead">
            See when each host last connected and which applications Edge
            discovered from processes, systemd units and listening ports.
            Check CPU, memory and disk use alongside the services that depend
            on them.
          </p>
        </div>
        <div className="sample-panel fleet">
          <div className="sample-heading">
            <Network />
            Production <span> / 3 hosts</span>
            <span className="synthetic">Synthetic data</span>
          </div>
          <div className="fleet-body">
            <div className="host-picker">
              {fleet.map((item, i) => (
                <button
                  key={item.host}
                  aria-pressed={index === i}
                  onClick={() => {
                    select(i);
                    run(false);
                  }}
                >
                  <Tech name={item.os} size={23} />
                  <span>
                    {item.host}
                    <small>{item.release}</small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>
            <div className="host-detail" key={index}>
              <div className="host-title">
                <h3>{host.host}</h3>
                <i className="dot" /> Connected
                <small>Last seen {host.lastSeen} UTC</small>
              </div>
              <div className="usage">
                {host.usage.map((n, i) => {
                  const label = ['CPU', 'Memory', 'Disk'][i];
                  return (
                    <div key={label}>
                      {label}
                      <b>{n}%</b>
                      <meter min="0" max="100" value={n} aria-label={label} />
                    </div>
                  );
                })}
              </div>
              {host.services.map(([icon, name, info]) => (
                <div className="host-service" key={name}>
                  <Tech name={icon} />
                  {name}
                  <code>{info}</code>
                </div>
              ))}
              <div className="host-query" aria-live="polite">
                <b>{host.check}</b>
                {checked ? (
                  <Finding type={2} label="Diagnostic finding">
                    {host.finding}
                  </Finding>
                ) : (
                  <button className="feature-link" onClick={() => run(true)}>
                    Run diagnostic <ArrowRight />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="fleet-foot">
          <div>
            <h3>Keep watch after discovery.</h3>
            <p>
              A connected host can still have a failing service. Set recurring
              checks for a systemd unit and its local HTTP endpoint. Eligible
              failures can trigger an investigation and send the evidence and
              a proposed response to your configured channel.
            </p>
          </div>
          <a className="feature-link" href="/proactive-operations/">
            Follow a service check <ArrowRight />
          </a>
        </div>
      </section>
    </div>
  );
}
