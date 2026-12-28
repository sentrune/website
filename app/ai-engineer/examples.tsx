'use client';

import { useState } from 'react';
import {
  ArrowUp,
  Check,
  ChevronDown,
  CircleCheck,
  CircleAlert,
  LockKeyhole,
  Radio,
  RotateCcw,
  Server,
} from 'lucide-react';
import { Specialist } from '../art';
import { Mark, Reveal, Tech } from '../ui';

const conversations = [
  {
    question: 'What changed overnight?',
    role: 'Application',
    type: 3,
    resource: 'billing-01',
    tools: 'Release history · application logs · metrics',
    icon: 'nodejs',
    finding:
      'Billing moved to v3.8 at 02:15. The API is healthy, but the new release logs each invoice twice. That explains the jump in log volume.',
    evidence: [
      [
        'Compared releases',
        '02:15 UTC · v3.7 → v3.8 · Added invoice audit logging',
      ],
      [
        'Matched application logs',
        '02:16:03 · invoice 8214 · handler: issued\n02:16:03 · invoice 8214 · audit: issued',
      ],
      [
        'Checked request volume',
        'Requests held near 40/s. Log volume rose from 12 to 24 MB/min.',
      ],
    ],
    follow: 'Did we charge anyone twice?',
    reply:
      'The two entries share an invoice ID. That alone can’t tell us how many payments settled. Check the payment ledger before issuing a refund.',
  },
  {
    question: 'What’s blocking orders?',
    role: 'Database',
    type: 0,
    resource: 'orders-db',
    tools: 'PostgreSQL sessions · locks · API logs',
    icon: 'postgresql',
    finding:
      'Six order requests are waiting on the same table. A migration holds an exclusive lock on orders, and the first timeout came seconds after it began.',
    evidence: [
      [
        'Inspected PostgreSQL locks',
        'pg_locks · orders · AccessExclusiveLock\nPID 3842 · granted · 6 waiting readers',
      ],
      ['Matched the migration', '11:04:01 · PID 3842 · ALTER TABLE orders'],
      ['Read application errors', '11:04:09 · GET /orders · statement timeout'],
    ],
    follow: 'Should we cancel the migration?',
    reply:
      'Check progress with the migration owner first. Cancelling can trigger a long rollback. If the migration has stalled, review the target session and get authorization before intervening.',
  },
  {
    question: 'Where did the disk space go?',
    role: 'Linux',
    type: 2,
    resource: 'web-01',
    tools: 'Filesystem usage · systemd timers',
    icon: 'ubuntu',
    finding:
      'Access logs in /var/log/nginx grew by 8 GB since yesterday. Rotation stopped on Monday. The volume has 16 GB left.',
    evidence: [
      ['Measured the filesystem', '/dev/vda1 · 84 GB of 100 GB used'],
      ['Compared directory sizes', '/var/log/nginx · 26 GB → 34 GB'],
      ['Inspected the timer', 'logrotate.timer · disabled · last run Monday'],
    ],
    follow: 'How much time do we have?',
    reply:
      'About two days if writes continue at this rate. Confirm the retention policy, then request approval to restore rotation. Check free space again after the next run.',
  },
  {
    question: 'Why is Nginx returning 502s?',
    role: 'Networking',
    type: 1,
    resource: 'gateway-01',
    tools: 'Nginx logs · listeners · HTTP health',
    icon: 'nginx',
    finding:
      'Nginx is forwarding requests to port 8080. The API moved to 8081 in the last release. It responds there, but nothing is listening on the old port.',
    evidence: [
      [
        'Read the Nginx error log',
        'connect() failed · connection refused · 127.0.0.1:8080',
      ],
      ['Inspected listening ports', '127.0.0.1:8081 · LISTEN · api.service'],
      ['Checked the API directly', 'GET 127.0.0.1:8081/health · HTTP 200'],
    ],
    follow: 'Would restarting the API help?',
    reply:
      'The API is already healthy. Confirm the intended port in the release configuration, test the corrected upstream, then seek approval for a reload and check the public route again.',
  },
];

function Conversation({
  example,
}: {
  example: (typeof conversations)[number];
}) {
  const [open, setOpen] = useState(-1);
  const [continued, setContinued] = useState(false);
  return (
    <div className="sample-panel thread-sample">
      <div className="sample-heading">
        <Mark size={19} /> AI Engineer{' '}
        <span className="synthetic">Synthetic data</span>
      </div>
      <div className="transcript">
        <div className="prompt-line">
          <span>
            <Tech name={example.icon} size={15} />@{example.resource}
          </span>{' '}
          {example.question}
        </div>
        <div className="byline">
          <Specialist type={example.type} />
          <div>
            {example.role} specialist<small>{example.tools}</small>
          </div>
        </div>
        <p>{example.finding}</p>
        <div className="checks">
          {example.evidence.map(([label, detail], i) => (
            <div key={label}>
              <button
                aria-expanded={open === i}
                aria-controls={`question-evidence-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <Check />
                {label}
                <ChevronDown />
              </button>
              <Reveal id={`question-evidence-${i}`} open={open === i}>
                <code>{detail}</code>
              </Reveal>
            </div>
          ))}
        </div>
        <button
          className="follow"
          aria-expanded={continued}
          aria-controls="question-reply"
          onClick={() => setContinued(!continued)}
        >
          {example.follow}
          {continued ? <RotateCcw /> : <ArrowUp />}
        </button>
        <Reveal id="question-reply" open={continued}>
          <div className="reply">
            <div className="byline">
              <Mark size={18} />
              AI Engineer
            </div>
            <p>{example.reply}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export function Questions() {
  const [active, setActive] = useState(0);
  return (
    <div className="band team" id="questions">
      <section className="section questions">
        <div>
          <div className="kicker">Engineering conversations</div>
          <h2>Ask a specialist.</h2>
          <p>
            Mention a host or incident. A specialist can compare release
            history, logs and traffic with read-only tools. Inspect the
            evidence behind a finding, ask what’s still uncertain or resume
            the conversation on your next shift.
          </p>
          <div className="question-choices">
            {conversations.map(({ question, type, role }, i) => (
              <button
                key={question}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                <Specialist type={type} />
                <span>
                  <small>{role}</small>
                  {question}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <Conversation key={active} example={conversations[active]} />
        </div>
      </section>
    </div>
  );
}

const steps = [
  [
    'Awaiting approval',
    'Restart catalog.service once on web-02 within 10 minutes. In-flight requests may fail.',
    'Simulate approval',
  ],
  [
    'Approved by operator',
    'Only the proposed restart is authorized. The service is still stopped.',
    'Simulate restart',
  ],
  [
    'Restart executed',
    'The restart command succeeded. Service health is still unverified.',
    'Check recovery',
  ],
  [
    'Recovery verified',
    'Two consecutive checks found catalog.service active and /health returning HTTP 200.',
    'Reset demo',
  ],
];

export function ServiceCheck() {
  const [index, setIndex] = useState(0);
  const [title, text, action] = steps[index];
  return (
    <div className="sample-panel service-check">
      <div className="sample-heading">
        <Radio /> Service check{' '}
        <span className="synthetic">Synthetic data</span>
      </div>
      <div className="check-body">
        <div>
          <CircleAlert />
          <div>
            <b>Health check failed</b>
            <p>web-02 · /health refused the connection.</p>
          </div>
        </div>
        <div>
          <Server />
          <div>
            <b>Investigation finding</b>
            <p>
              The catalog service stopped after a database timeout. PostgreSQL
              is reachable again.
            </p>
          </div>
        </div>
        <div role="status" key={index}>
          {index === 3 ? <CircleCheck /> : <LockKeyhole />}
          <div>
            <b>{title}</b>
            <p>{text}</p>
          </div>
        </div>
        <button
          className="btn compact"
          onClick={() => setIndex((index + 1) % steps.length)}
        >
          {action}
        </button>
      </div>
    </div>
  );
}
