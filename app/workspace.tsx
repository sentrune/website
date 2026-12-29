import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  FileCode,
  GitCommitHorizontal,
  Layers,
  LockKeyhole,
  MessageSquareCode,
  Server,
} from 'lucide-react';
import { Mark, Tech } from './ui';

export type Navigation = {
  go: (section: number) => void;
  ask: (topic: number) => void;
  trace: () => void;
};

const machines = [
  {
    name: 'web-01',
    icon: 'ubuntu',
    version: 'Ubuntu 24.04',
    usage: [36, 58, 84],
    process: 'Nginx · checkout-api × 4',
    finding: 'Access logs account for 34 GB. Log rotation stopped on Monday.',
    topic: 1,
  },
  {
    name: 'db-01',
    icon: 'debian',
    version: 'Debian 12',
    usage: [28, 76, 51],
    process: 'PostgreSQL 16 · postgres-prod',
    finding:
      '98 sessions are open. Check which services share this database before resizing the pool.',
    topic: 4,
  },
  {
    name: 'worker-01',
    icon: 'ubuntu',
    version: 'Ubuntu 24.04',
    usage: [18, 61, 37],
    process: 'Python 3.12 · Redis 7',
    finding:
      'Three workers are running. Redis is the largest process by resident memory.',
    topic: 5,
  },
];
const workloads = [
  {
    name: 'checkout-api',
    icon: 'nodejs',
    version: 'Node.js 22',
    host: 0,
    stat: '1.8 s p95',
    path: ['nginx', 'nodejs', 'postgresql'],
    labels: ['Nginx', 'checkout-api', 'postgres-prod'],
    finding:
      'The query itself took 85 ms. Waiting for a connection took 1.6 s.',
    topic: 0,
  },
  {
    name: 'order-worker',
    icon: 'python',
    version: 'Python 3.12',
    host: 2,
    stat: '3 running',
    path: ['redis', 'python', 'postgresql'],
    labels: ['Redis', 'order-worker', 'postgres-prod'],
    finding:
      'Three processes consume the orders queue and persist results in PostgreSQL.',
    topic: 4,
  },
  {
    name: 'postgres-prod',
    icon: 'postgresql',
    version: 'PostgreSQL 16',
    host: 1,
    stat: '98 / 100',
    path: ['nodejs', 'python', 'postgresql'],
    labels: ['API · 91', 'Workers · 7', '98 sessions'],
    finding:
      'The API holds 91 sessions across four replicas. Workers share the remaining capacity.',
    topic: 4,
  },
];

export function Overview({ go, ask }: Navigation) {
  return (
    <div className="desk">
      <div className="desk-title">
        <h3>Production</h3>
        <small>Atlas Labs · 14:10 UTC</small>
      </div>
      <div className="totals">
        {[
          ['Hosts', '3', 2],
          ['Workloads', '3', 3],
          ['Open issues', '1', 4],
        ].map(([label, count, view]) => (
          <button key={label} onClick={() => go(Number(view))}>
            <span>
              {label}
              <ChevronRight />
            </span>
            <strong>{count}</strong>
          </button>
        ))}
      </div>
      <div className="briefing">
        <b>
          <Mark size={19} />
          Engineer briefing
        </b>
        <p>
          Checkout requests slowed after v2.4.1. The database has just two free
          connections. A pool adjustment is ready for review.
        </p>
        <button className="jump" onClick={() => ask(0)}>
          Open investigation <ArrowRight />
        </button>
      </div>
      <h4>Ask about production</h4>
      <div className="shortcuts">
        {[
          'What changed today?',
          'Which services use PostgreSQL?',
          'What’s using memory?',
        ].map((q, i) => (
          <button key={q} onClick={() => ask(3 + i)}>
            {q}
            <ArrowRight />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Inventory({
  apps,
  trace,
  ask,
}: Navigation & { apps: boolean }) {
  const [selected, set] = useState(0);
  const app = workloads[selected];
  const host = machines[apps ? app.host : selected];
  return (
    <div className="desk">
      <div className="desk-title">
        <h3>{apps ? 'Workloads' : 'Linux hosts'}</h3>
        <small>Production · {apps ? '3 tracked' : '3 connected'}</small>
      </div>
      <div className="inventory-table">
        {(apps ? workloads : machines).map((item, i) => (
          <button
            key={item.name}
            aria-label={`Inspect ${item.name}`}
            aria-pressed={i === selected}
            onClick={() => set(i)}
          >
            <Tech name={item.icon} />
            <b>{item.name}</b>
            <span>{item.version}</span>
            <small>
              {apps ? (
                workloads[i].stat
              ) : (
                <>
                  <i className="dot" />
                  Connected
                </>
              )}
            </small>
            <ChevronRight />
          </button>
        ))}
      </div>
      <div className="inspection" key={selected}>
        <b>
          <Server />
          {apps ? `${app.name} · ${host.name}` : host.process}
        </b>
        {apps ? (
          <div className="dependencies">
            {app.labels.map((name, i) => (
              <div key={name}>
                {i > 0 &&
                  (selected === 2 && i === 1 ? <span>+</span> : <ArrowRight />)}
                <div>
                  <Tech name={app.path[i]} size={23} />
                  {name}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="usage">
            {host.usage.map((n, i) => (
              <div key={i}>
                {['CPU', 'Memory', 'Disk'][i]} <b>{n}%</b>
                <meter
                  min="0"
                  max="100"
                  value={n}
                  aria-label={['CPU', 'Memory', 'Disk'][i]}
                />
              </div>
            ))}
          </div>
        )}
        <p>{apps ? app.finding : host.finding}</p>
        <div className="inspection-actions">
          <button
            className="jump"
            onClick={() => ask(apps ? app.topic : host.topic)}
          >
            <MessageSquareCode />
            Ask AI Engineer
          </button>
          {apps && selected === 0 && (
            <button className="jump" onClick={trace}>
              Trace request <ArrowRight />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function Waterfall() {
  return (
    <div className="waterfall">
      {[
        ['POST /checkout', 0, 100, '1.8 s'],
        ['Pool wait', 4, 89, '1.6 s'],
        ['SQL query', 93, 5, '85 ms'],
      ].map(([label, left, width, time]) => (
        <div key={label}>
          <span>{label}</span>
          <div>
            <i style={{ left: left + '%', width: width + '%' }} />
          </div>
          <code>{time}</code>
        </div>
      ))}
    </div>
  );
}

export function Observability({
  go,
  ask,
  initialTab,
}: Navigation & { initialTab: number }) {
  const [tab, set] = useState(initialTab);
  return (
    <div className="desk">
      <div className="desk-title">
        <h3>checkout-api</h3>
        <small>14:00 – 14:10 UTC</small>
      </div>
      <div className="segmented">
        {['Metrics', 'Logs', 'Traces'].map((s, i) => (
          <button key={s} aria-pressed={tab === i} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
      <div className="telemetry" key={tab}>
        <b>
          {
            [
              'Prometheus · active connections',
              'Loki · checkout-api',
              'Tempo · trace 6ae19f',
            ][tab]
          }
        </b>
        {tab === 0 ? (
          <>
            <div
              className="samples"
              aria-label="PostgreSQL connections rose from 41 to 98 out of 100"
            >
              <span>100</span>
              {[
                41, 39, 42, 40, 39, 45, 61, 73, 89, 93, 94, 97, 98, 95, 98, 99,
                97, 98, 98, 97, 98,
              ].map((n, i) => (
                <i
                  key={i}
                  style={{ height: n + '%' }}
                  title={`${n} connections`}
                />
              ))}
            </div>
            <div className="chart-key">
              14:00 <span>v2.4.1 at 14:02</span>14:10
            </div>
          </>
        ) : tab === 1 ? (
          <div className="log-lines">
            {[
              '14:02:11  INFO   started v2.4.1',
              '14:02:12  INFO   pool.max=25',
              '14:03:08  WARN   pool.acquire timeout',
              '14:03:11  WARN   trace=6ae19f wait=1600ms',
            ].map((s) => (
              <code key={s}>{s}</code>
            ))}
          </div>
        ) : (
          <Waterfall />
        )}
      </div>
      <div className="briefing">
        <b>
          <Mark size={19} />
          Connection pressure
        </b>
        <p>
          Four replicas can request all 100 connections. The previous release
          limited them to 40 in total.
        </p>
        <div className="inspection-actions">
          <button className="jump" onClick={() => go(7)}>
            Inspect release <ArrowRight />
          </button>
          <button className="jump" onClick={() => ask(0)}>
            Ask AI Engineer
          </button>
        </div>
      </div>
    </div>
  );
}

export function ReleaseReview({ initial = 0 }: { initial?: number }) {
  const [tab, set] = useState(initial);
  const [checked, validate] = useState(false);
  return (
    <div className="editor">
      <div className="editor-head">
        <Tech name="git" />
        checkout-api <span>/</span>v2.4.1
      </div>
      <div className="review-tabs">
        {['Commit', 'Proposed patch', 'Candidate'].map((s, i) => (
          <button key={s} aria-pressed={tab === i} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
      {tab === 2 ? (
        <div className="candidate" role="status">
          <b>
            {checked ? (
              <>
                <Check />
                Isolated checks passed
              </>
            ) : (
              <>
                <Clock3 />
                Validation pending
              </>
            )}
          </b>
          <p>
            {checked
              ? 'Pool limit test and checkout smoke test passed in isolation. No Git writes.'
              : 'Review the change and simulate isolated tests before previewing a release candidate.'}
          </p>
          {checked && (
            <>
              <div className="review-row">
                <Layers />
                v2.4.2-rc.1 · Immutable build
              </div>
              <div className="review-row">
                <LockKeyhole />
                web-01 · Deployment not authorized
              </div>
              <p>
                Configured release workflows require separate approval to
                deploy.
              </p>
            </>
          )}
          <button
            onClick={() => {
              if (checked) validate(false);
              set(1);
            }}
          >
            {checked ? 'Reset demo' : 'Review patch'}
          </button>
        </div>
      ) : (
        <>
          <div className="commit">
            <GitCommitHorizontal />
            a81fe24 · Increase pool size
          </div>
          <div className="patch">
            <div>
              <FileCode />
              src/db.ts <span>{tab ? 'Review only' : '14:02 UTC'}</span>
            </div>
            <pre>{'  const pool = new Pool({'}</pre>
            <pre className="minus">− max: {tab ? 25 : 10},</pre>
            <pre className="plus">+ max: {tab ? 10 : 25},</pre>
            <pre>{'  });'}</pre>
          </div>
          <div className="validate">
            <span>{tab ? 'No Git writes' : '4 replicas × 25'}</span>
            <button
              onClick={() => {
                if (tab) validate(true);
                set(tab + 1);
              }}
            >
              {tab
                ? checked
                  ? 'View checks'
                  : 'Simulate validation'
                : 'Compare repair'}
              <ArrowRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
