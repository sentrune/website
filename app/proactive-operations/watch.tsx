'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Clock3,
  FileText,
  MessagesSquare,
  Radio,
  RotateCcw,
  ShieldCheck,
  Webhook,
} from 'lucide-react';
import { DemoLabel, DemoResult } from '../capabilities';
import { Mark, Reveal, Tech, Wordmark } from '../ui';

const events = [
  {
    time: '02:14',
    name: 'Service check',
    summary: 'Catalog endpoint down',
    source: 'Scheduled mission',
    title: 'Catalog stopped responding',
    context:
      'A recurring mission checks catalog.service and its local HTTP health endpoint on web-02. The unit stopped and the endpoint refused a connection.',
    finding:
      'The journal shows a database timeout before the exit. PostgreSQL is reachable again. Review a restart of the catalog service.',
    link: 'Review proposal',
    href: '#response',
  },
  {
    time: '04:32',
    name: 'Error burst',
    summary: '26 matching import errors',
    source: 'Application logs · Review only',
    title: 'One upload is failing repeatedly',
    context:
      'A configured log source recorded 26 matching validation errors in five minutes. Sentrune grouped the errors and queued an investigation.',
    finding:
      'Every failure references the same import file. The first row is missing an account ID. Ask the sender to correct the file before retrying.',
    link: 'Explore application errors',
    href: '/applications/#errors',
  },
  {
    time: '06:45',
    name: 'Metric alert',
    summary: 'Disk space below 15%',
    source: 'Alertmanager',
    title: 'Disk pressure is building',
    context:
      'A configured alert fires when free space falls below 15%. Sentrune can also evaluate rules against metrics from a connected backend.',
    finding:
      'Nginx logs grew by 8 GB overnight. The rotation timer is disabled. Review the retention policy before proposing any cleanup.',
    link: 'See host diagnostics',
    href: '/infrastructure/#hosts',
  },
  {
    time: '09:00',
    name: 'Daily report',
    summary: 'Overnight handoff',
    source: 'Scheduled report',
    title: 'Start the day with a short list',
    context:
      'Schedule a recurring service report to bring overnight changes, unresolved issues and follow-up questions into the morning handoff.',
    finding:
      'Check the catalog recovery record, follow up with the import owner and review log rotation on web-01 before the next traffic peak.',
    link: 'Ask a follow-up',
    href: '/ai-engineer/#questions',
  },
];

function Dial({ index }: { index: number }) {
  const angle = [-59, -25, 10, 45][index];
  return (
    <svg
      viewBox="0 0 560 322"
      className="watch-dial"
      aria-hidden="true"
      fill="none"
      stroke="var(--ink)"
    >
      <defs>
        <pattern
          id="clock-hatch"
          patternUnits="userSpaceOnUse"
          width="6"
          height="6"
        >
          <path d="M0 6L6 0" opacity=".35" />
        </pattern>
        <clipPath id="clock-face">
          <path d="M50 268a230 230 0 0 1 460 0Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#clock-face)">
        <path d="M50 268a230 230 0 0 1 460 0Z" fill="var(--paper)" />
        <path
          d="M50 268a230 230 0 0 1 230-230v230Z"
          fill="url(#clock-hatch)"
          stroke="none"
        />
        {[185, 157, 129, 101].map((r) => (
          <circle
            key={r}
            cx="280"
            cy="268"
            r={r}
            strokeDasharray="2 4"
            opacity=".55"
          />
        ))}
        {[-60, -30, 0, 30, 60].map((a) => (
          <path
            key={a}
            d="M280 268V74"
            transform={`rotate(${a} 280 268)`}
            opacity=".24"
          />
        ))}
        <path
          d="M151 149a20 20 0 1 0 25 26 23 23 0 0 1-25-26Z"
          fill="var(--paper)"
        />
        <g transform="translate(396 166)" stroke="var(--signal)">
          <circle r="14" fill="var(--signal)" />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M0 -19V-25"
              transform={`rotate(${i * 30})`}
              strokeWidth="2"
            />
          ))}
        </g>
        <path d="M50 268a230 230 0 0 1 460 0" strokeWidth="2" />
        {Array.from({ length: 73 }, (_, i) => (
          <path
            key={i}
            d={`M280 44v${i % 6 === 0 ? 22 : 9}`}
            transform={`rotate(${i * 2.5 - 90} 280 268)`}
            strokeWidth={i % 6 === 0 ? 2 : 1}
          />
        ))}
        <g style={{ transform: `rotate(${angle}deg)` }} className="clock-hand">
          <path
            d="M269 268L280 71 291 268Z"
            fill="var(--signal)"
            stroke="var(--wire-edge)"
          />
          <circle
            cx="280"
            cy="68"
            r="8"
            stroke="var(--wire-edge)"
            fill="var(--signal)"
          />
        </g>
        <circle cx="280" cy="268" r="95" fill="var(--paper)" />
        <circle cx="280" cy="268" r="88" fill="var(--quiet)" />
        <text
          x="280"
          y="242"
          fontFamily="var(--mono)"
          fontSize="37"
          textAnchor="middle"
          stroke="none"
          fill="var(--text)"
        >
          {events[index].time}
        </text>
      </g>
      <path d="M37 268a243 243 0 0 1 486 0M20 268H540" strokeWidth="1.4" />
      <g
        fill="var(--secondary)"
        stroke="none"
        fontFamily="var(--mono)"
        fontSize="15"
        textAnchor="middle"
      >
        <text x="50" y="296">
          00:00
        </text>
        <text x="280" y="296">
          UTC
        </text>
        <text x="510" y="296">
          12:00
        </text>
      </g>
    </svg>
  );
}

export function Watch() {
  const [active, set] = useState(0);
  const current = events[active];
  return (
    <div className="watch">
      <Dial index={active} />
      <div
        className="shift-line"
        role="group"
        aria-label="Explore the morning shift"
      >
        {events.map(({ time, name, summary }, i) => (
          <button key={name} aria-pressed={i === active} onClick={() => set(i)}>
            <time>{time}</time>
            <span />
            {name}
            <small>{summary}</small>
          </button>
        ))}
      </div>
      <div className="shift-detail" aria-live="polite">
        <div key={active}>
          <div className="shift-source">
            <Radio />
            {current.source}
          </div>
          <h2>{current.title}</h2>
          <p>{current.context}</p>
        </div>
        <div key={current.name}>
          <b>
            <Mark size={21} />
            {active === 3 ? 'Morning handoff' : 'AI Engineer finding'}
          </b>
          <p>{current.finding}</p>
          <a href={current.href} className="feature-link">
            {current.link}
            <ArrowRight />
          </a>
        </div>
      </div>
      <div className="shift-foot">
        <DemoLabel />
        <p>
          Background investigations run when enabled, subject to workspace
          policy, capacity and investigation budgets.
        </p>
      </div>
    </div>
  );
}

const channels = [
  'Slack',
  'Telegram',
  'Feishu / Lark',
  'DingTalk',
  'WeCom',
  'Webhook',
];

export function Delivery() {
  const [channel, set] = useState(0);
  const [details, expand] = useState(false);
  return (
    <div className="outbox">
      <div className="sample-panel">
        <div className="sample-heading">
          {channel === 0 ? (
            <Tech name="slack" />
          ) : channel === 5 ? (
            <Webhook />
          ) : (
            <MessagesSquare />
          )}
          {channels[channel]} preview
          <span className="synthetic">Synthetic data</span>
        </div>
        <div className="outbound" key={channel}>
          <div>
            <Wordmark /> <small>02:16 UTC</small>
          </div>
          <h3>Catalog is offline on web-02</h3>
          <p>
            PostgreSQL is responding again. Catalog is still stopped. Review a
            single service restart, then recheck the health endpoint.
          </p>
          <button
            className="feature-link"
            onClick={() => expand(!details)}
            aria-expanded={details}
            aria-controls="delivery-evidence"
          >
            {details ? 'Hide evidence' : 'Inspect evidence'}
            <ChevronDown />
          </button>
          <Reveal id="delivery-evidence" open={details}>
            <ol>
              <li>02:14 · Unit failed. HTTP connection refused.</li>
              <li>02:15 · Journal: database connection timed out.</li>
              <li>02:16 · New PostgreSQL connection succeeded.</li>
            </ol>
          </Reveal>
        </div>
      </div>
      <div
        className="channel-options"
        role="group"
        aria-label="Preview a notification destination"
      >
        {channels.map((c, i) => (
          <button key={c} aria-pressed={channel === i} onClick={() => set(i)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

const stages = [
  [
    FileText,
    'Proposal',
    'Awaiting approval',
    'Restart catalog.service once on web-02 between 02:20 and 02:30 UTC. An eligible operator must approve this scope.',
    'Simulate approval',
  ],
  [
    ShieldCheck,
    'Approval',
    'Approved for web-02',
    'The authorization covers this service and time window only. No command has run yet.',
    'Simulate restart',
  ],
  [
    Clock3,
    'Execution',
    'Recovery pending',
    'The restart command succeeded. Choose what the next health checks will observe.',
    'Verify recovery',
  ],
  [
    CircleCheck,
    'Verification',
    'Recovery verified',
    'Two consecutive checks found the unit active and the local health endpoint returning HTTP 200.',
    'Reset demo',
  ],
] as const;

export function Response() {
  const [step, set] = useState(0);
  const [failing, fail] = useState(false);
  const [, , title, body, action] = stages[step];
  const unresolved = step === 3 && failing;
  return (
    <section className="section mission-response" id="response">
      <div className="cap-heading">
        <div className="kicker">Governed response</div>
        <h2>A restart is only half the answer.</h2>
        <p className="feature-lead">
          Your team authorizes the exact service, host and time window.
          Where execution is enabled, Sentrune records the restart and checks
          service health repeatedly. If HTTP errors persist, recovery remains
          unverified.
        </p>
      </div>
      <ol className="response-path">
        {stages.map(([Icon, label], i) => (
          <li
            className={i < step ? 'complete' : ''}
            aria-current={i === step ? 'step' : undefined}
            key={label}
          >
            <span>
              {i < step ? (
                <Check />
              ) : unresolved ? (
                <CircleAlert />
              ) : (
                <Icon />
              )}
            </span>
            {label}
          </li>
        ))}
      </ol>
      <div className="response-decision">
        <DemoResult state={step}>
          <h3>{unresolved ? 'Recovery not verified' : title}</h3>
          <p>
            {unresolved
              ? 'The unit is active but /health still returns HTTP 503. Keep the incident open, inspect the new logs and review any further action separately.'
              : body}
          </p>
        </DemoResult>
        <div>
          {step === 2 && (
            <div className="readback">
              <button aria-pressed={!failing} onClick={() => fail(false)}>
                Healthy
              </button>
              <button aria-pressed={failing} onClick={() => fail(true)}>
                Still failing
              </button>
            </div>
          )}
          <button
            className="btn primary"
            onClick={() => {
              set((step + 1) % 4);
              if (step === 3) fail(false);
            }}
          >
            {action}
            {step === 3 ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </div>
      <DemoLabel />
    </section>
  );
}
