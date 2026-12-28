'use client';

import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { DemoLabel, Finding } from '../capabilities';
import { Reveal, Tech } from '../ui';

const cases = [
  {
    label: 'Node.js',
    icon: 'nodejs',
    path: [
      ['nginx', 'Nginx'],
      ['nodejs', 'checkout-api'],
      ['postgresql', 'PostgreSQL'],
    ],
    issue: 'Checkout takes 1.8 seconds',
    detail:
      'The trace shows 1.6 seconds waiting for a connection. The query itself took 85 ms. Four API replicas can consume all 100 database slots.',
    source:
      'Tempo trace · pool.acquire 1,600 ms\ncheckout-api · 4 replicas × 25 connections\nPostgreSQL · 98 of 100 in use',
    next: 'Review the pool increase in the last release before tuning the query.',
    focus: 1,
  },
  {
    label: 'Python',
    icon: 'python',
    path: [
      ['redis', 'Redis'],
      ['python', 'order-worker'],
      ['postgresql', 'PostgreSQL'],
    ],
    issue: 'Orders are waiting in the queue',
    detail:
      'Two Python workers exited after Redis timed out. PostgreSQL is accepting writes, but only one process is left to drain the queue.',
    source:
      'order-worker · TimeoutError reading from Redis\nsystemd · 2 failed units · 1 active\nQueue depth · 620 pending jobs',
    next: 'Check Redis health before requesting a worker restart. Watch the backlog after recovery.',
    focus: 1,
  },
  {
    label: 'PHP',
    icon: 'php',
    path: [
      ['apache', 'Apache'],
      ['php', 'PHP-FPM'],
      ['mysql', 'MySQL'],
    ],
    issue: 'The shop returns intermittent 503s',
    detail:
      'Apache reports backend timeouts. The PHP-FPM journal shows workers reaching their limit while MySQL connection usage stays flat.',
    source:
      'Apache error log · backend timeout\nPHP-FPM journal · reached pm.max_children\nMySQL exporter · 24 of 150 connections',
    next: 'Check slow PHP requests and host memory before raising the worker limit.',
    focus: 1,
  },
  {
    label: 'Java',
    icon: 'java',
    path: [
      ['apachekafka', 'Kafka'],
      ['java', 'invoice-worker'],
      ['mongodb', 'MongoDB'],
    ],
    issue: 'Invoices stop processing mid-batch',
    detail:
      'The Java process approaches its memory limit and the JVM reports a heap error. Consumer lag rises after the worker exits.',
    source:
      'invoice-worker · OutOfMemoryError: Java heap space\nLinux · 1.9 GB resident · 2 GB limit\nKafka adapter · consumer lag rising',
    next: 'Compare batch size with the previous run. Test smaller batches before adding memory.',
    focus: 1,
  },
  {
    label: 'Go',
    icon: 'go',
    path: [
      ['nginx', 'Nginx'],
      ['go', 'catalog-api'],
      ['redis', 'Redis'],
    ],
    issue: 'Catalog requests miss their deadline',
    detail:
      'Nginx logs upstream timeouts. The Go service reports a deadline exceeded while waiting for Redis. Slow cache commands overlap the same requests.',
    source:
      'Nginx · upstream timed out\ncatalog-api · context deadline exceeded\nRedis slow log · 340 ms command',
    next: 'Inspect slow commands and large keys before increasing the API timeout.',
    focus: 2,
  },
];

function RequestPath({
  path,
  focus,
}: Pick<(typeof cases)[number], 'path' | 'focus'>) {
  return (
    <div className="request-path">
      <svg
        className="request-stream"
        viewBox="0 0 1000 172"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {Array.from({ length: 13 }, (_, i) => {
          const y = (i - 6) * 11;
          return (
            <path
              key={i}
              d={`M0 ${86 + y} C90 ${86 + y} 94 ${86 + y * 0.2} 167 ${86 + y * 0.2} C300 ${86 + y * 0.2} 344 ${86 - y} 500 ${86 + y * 0.2} C620 ${86 + y} 706 ${86 - y} 833 ${86 + y * 0.2} S932 ${86 + y} 1000 ${86 + y}`}
              stroke={i === 6 ? 'var(--signal)' : 'var(--ink)'}
              strokeWidth={i === 6 ? 3 : 1}
              opacity={i === 6 ? 1 : 0.47}
            />
          );
        })}
        {[280, 670, 948].map((x, i) => (
          <g key={x} transform={`translate(${x} 86)`}>
            <rect
              x="-22"
              y="-6"
              width="44"
              height="12"
              rx="6"
              fill="var(--signal)"
              stroke="var(--wire-edge)"
            />
            <path d="M-16 -2H13" stroke="#ffd9bc" strokeWidth="2" />
            <path d="M30 -5l7 5-7 5" stroke="var(--brand)" strokeWidth="2" />
          </g>
        ))}
      </svg>
      {path.map(([icon, name], i) => (
        <div key={name} className={focus === i ? 'bottleneck' : ''}>
          <div className="request-gate">
            <svg
              className="cap-ink"
              viewBox="0 0 160 166"
              aria-hidden="true"
              strokeWidth="1.25"
            >
              <path
                d="M26 27L46 14h82l15 15v103l-20 17H43L26 132Z"
                fill="var(--edge)"
              />
              <path
                d="M16 37L33 20h82l17 17v101l-17 16H33l-17-16Z"
                fill="var(--paper)"
              />
              <path
                d="M23 40l14-13h74l14 13v95l-14 12H37l-14-12Z"
                fill="var(--edge)"
              />
              <circle cx="74" cy="84" r="43" fill="var(--paper)" />
              <circle cx="74" cy="84" r="38" />
              <path d="M132 37l11-8m-11 109 11-6M115 20l13-6" />
              {Array.from({ length: 15 }, (_, j) => (
                <path key={j} d={`M135 ${45 + j * 5}l5-4`} />
              ))}
              {[
                [35, 39],
                [113, 39],
                [35, 134],
                [113, 134],
              ].map(([x, y]) => (
                <circle key={x + y} cx={x} cy={y} r="2.5" fill="var(--paper)" />
              ))}
              <rect
                className="gate-light"
                x="55"
                y="132"
                width="38"
                height="5"
                rx="2"
              />
            </svg>
            <Tech name={icon} size={44} />
          </div>
          <b>{name}</b>
        </div>
      ))}
    </div>
  );
}

export function Workloads() {
  const [index, choose] = useState(0);
  const [show, reveal] = useState(false);
  const item = cases[index];
  return (
    <div className="workload-demo">
      <div className="cap-tabs" role="group" aria-label="Choose an application">
        {cases.map(({ label, icon }, i) => (
          <button
            key={label}
            aria-pressed={index === i}
            onClick={() => {
              choose(i);
              reveal(false);
            }}
          >
            <Tech name={icon} size={23} />
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" key={index}>
        <RequestPath {...item} />
        <div className="workload-result">
          <div>
            <h2>{item.issue}</h2>
            <p>{item.detail}</p>
            <button
              className="feature-link"
              aria-expanded={show}
              aria-controls="workload-evidence"
              onClick={() => reveal(!show)}
            >
              {show ? 'Hide evidence' : 'Inspect evidence'}
              <ChevronDown />
            </button>
            <Reveal id="workload-evidence" open={show}>
              <code>{item.source}</code>
            </Reveal>
          </div>
          <Finding type={3} label="AI Engineer recommends">
            {item.next}
          </Finding>
        </div>
      </div>
      <DemoLabel />
    </div>
  );
}

const databases = [
  {
    name: 'PostgreSQL',
    icon: 'postgresql',
    title: 'Six reads behind one migration',
    mode: 'Direct adapter',
    question: 'What’s blocking orders?',
    answer:
      'Session 3842 holds an exclusive lock on orders. Check migration progress with its owner before considering cancellation.',
  },
  {
    name: 'MySQL',
    icon: 'mysql',
    title: '146 of 150 connections in use',
    mode: 'Exporter metrics',
    question: 'Are we running out of connections?',
    answer:
      'Only four slots remain. Compare this rise with recent worker scaling and application pool settings. These metrics don’t identify the individual queries.',
  },
  {
    name: 'Redis',
    icon: 'redis',
    title: 'Cache memory at 96%',
    mode: 'Direct adapter + exporter',
    question: 'Why are cache hits falling?',
    answer:
      'The exporter shows rising evictions. A direct key inspection found one large product feed. Check its size and expiration policy before adding capacity.',
  },
  {
    name: 'MongoDB',
    icon: 'mongodb',
    title: 'Client connections tripled',
    mode: 'Exporter metrics',
    question: 'What changed after the rollout?',
    answer:
      'Connections rose from 60 to 180 as three application replicas came online. Compare pool settings across replicas before assuming a leak.',
  },
];

function DatabaseChart({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="lock-chart">
        <div>
          3842 <span>AccessExclusiveLock</span>
        </div>
        <svg
          viewBox="0 0 420 66"
          preserveAspectRatio="none"
          aria-hidden="true"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="1.6"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={`M210 0C210 40 ${35 + i * 70} 24 ${35 + i * 70} 66`}
            />
          ))}
        </svg>
        <div>
          {[4012, 4014, 4032, 4051, 4053, 4060].map((id) => (
            <span key={id}>{id}</span>
          ))}
        </div>
        <small>Waiting sessions · orders</small>
      </div>
    );
  const values = [
    [],
    [51, 48, 50, 63, 59, 71, 68, 84, 90, 102, 117, 121, 138, 134, 146],
    [66, 66, 67, 72, 76, 75, 81, 85, 89, 89, 95, 97, 96, 97, 96],
    [60, 58, 60, 61, 60, 59, 60, 105, 117, 125, 158, 184, 180, 178, 180],
  ][index];
  return (
    <div className="db-plot">
      <div aria-hidden="true">
        {values.map((v, i) => (
          <i
            key={i}
            style={{ height: `${(v / [1, 150, 100, 200][index]) * 100}%` }}
          />
        ))}
      </div>
      <small>
        {
          [
            '',
            'Connections · limit 150',
            'Used memory · % of limit',
            'Connected clients',
          ][index]
        }{' '}
        · last 30 minutes
      </small>
    </div>
  );
}

export function DataServices() {
  const [active, select] = useState(0);
  const db = databases[active];
  return (
    <div className="band" id="databases">
      <section className="section cap-pair data-services">
        <div>
          <div className="kicker">Database intelligence</div>
          <h2>See what the application is waiting for.</h2>
          <p className="feature-lead">
            Configured exporters show how{' '}
            <a className="guide-link" href="/docs/databases/">database load</a>{' '}
            changes over time.
            Separate PostgreSQL and Redis adapters can inspect the sessions,
            locks or keys behind a spike.
          </p>
          <p>
            MySQL and MongoDB analysis uses the metrics your exporters expose.
            Available checks depend on credentials and enabled collectors.
          </p>
          <div className="cap-tabs" role="group" aria-label="Choose a database">
            {databases.map(({ name, icon }, i) => (
              <button
                key={name}
                onClick={() => select(i)}
                aria-pressed={active === i}
              >
                <Tech name={icon} size={22} />
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="sample-panel db-example" aria-live="polite">
          <div className="sample-heading">
            <Tech name={db.icon} />
            {db.mode}
            <span className="synthetic">Synthetic data</span>
          </div>
          <div key={db.name}>
            <h3>{db.title}</h3>
            <DatabaseChart index={active} />
            <Finding type={0} label={db.question}>
              {db.answer}
            </Finding>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Environments() {
  return (
    <section className="section environments">
      <h2>Use the evidence your stack provides.</h2>
      <div>
        {[
          [
            ['nginx', 'apache', 'php'],
            'Web servers & runtimes',
            'Inspect Linux processes, ports, journals and configured logs across runtimes, including Apache and PHP-FPM. Nginx adds dedicated status and configuration checks. Language profilers aren’t required.',
          ],
          [
            ['docker', 'kubernetes'],
            'Containers & clusters',
            'Docker events can reveal a restart around the time errors began. Inspect pods and rollouts through a separately configured Kubernetes adapter or MCP tool, subject to pilot qualification.',
          ],
          [
            ['apachekafka', 'rabbitmq', 'python'],
            'Queues & workers',
            'Compare worker logs with Kafka consumer lag or RabbitMQ backlog through configured adapters. Find out whether work is arriving faster or consumers have stopped.',
          ],
        ].map(([icons, title, body]) => (
          <div key={String(title)}>
            <div>
              {Array.isArray(icons) &&
                icons.map((name) => <Tech key={name} name={name} size={27} />)}
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
      <a className="feature-link cap-link" href="/infrastructure/">
        See how Edge discovers services <ArrowRight />
      </a>
    </section>
  );
}
