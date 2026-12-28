import { useState } from 'react';
import {
  ArrowRight,
  BatteryFull,
  BookOpen,
  Check,
  ChevronDown,
  CircleCheck,
  CircleDot,
  Clock,
  CircleAlert,
  ArrowUpRight,
  LockKeyhole,
  MessagesSquare,
  Plug,
  Radio,
  RotateCcw,
  Server,
  ShieldCheck,
  Signal,
  SlidersHorizontal,
  Webhook,
  Wifi,
  Workflow,
  Zap,
} from 'lucide-react';
import { Machine, Specialist } from './art';
import { Mark, Reveal, Tech, Wordmark } from './ui';
import { ReleaseReview, Waterfall } from './workspace';

const tasks = [
  [
    'Database',
    'postgresql',
    'What’s blocking orders?',
    'A migration holds an exclusive lock on orders. Six reads are queued behind the same session.',
    'pg_locks · PID 3842 · AccessExclusiveLock',
    'Check migration progress with the owner before requesting cancellation.',
  ],
  [
    'Networking',
    'nginx',
    'Why the 502s?',
    'Nginx still routes traffic to an old upstream. The new API listens on port 8081.',
    'nginx.conf · upstream 8080 · connection refused',
    'Test an updated upstream configuration before reloading Nginx.',
  ],
  [
    'Linux',
    'ubuntu',
    'Will the disk fill up?',
    'At the current write rate, web-01 has about two days of space left. Access logs account for most of the growth.',
    '/var/log/nginx · +8 GB/day · 16 GB free',
    'Restore log rotation and review retention with the service owner.',
  ],
  [
    'Application',
    'nodejs',
    'Why did Node restart?',
    'The importer read the whole CSV into memory. Node hit its heap limit before the first batch finished.',
    'worker.log · JavaScript heap out of memory',
    'Stream the input in smaller batches and replay the job in isolation.',
  ],
];

const evidenceDetails = [
  [
    'Lock chain',
    'Migration · 3842',
    '6 blocked reads',
    'Lock age 04:17 · orders',
    'SELECT · 6 sessions waiting on relation orders',
  ],
  [
    'Upstream check',
    'Nginx · :8080',
    'Node · :8081',
    'TCP connection refused',
    'GET /health on :8081 returned 200 OK',
  ],
  [
    'Disk forecast',
    '84 GB used',
    '16 GB free',
    '100 GB volume',
    'At +8 GB/day, the remaining 16 GB lasts ~48 hours.',
  ],
  [
    'Heap before restart',
    '512 MB limit',
    '509 MB peak',
    'Last 60 seconds',
    'import.js · readFileSync loads the full input before parsing.',
  ],
];

function Diagnostic({ index }: { index: number }) {
  const [detail, show] = useState(false);
  const [title, a, b, caption, more] = evidenceDetails[index];
  return (
    <div className="diagnostic">
      <div className="diagnostic-top">
        <Tech name={tasks[index][1]} size={22} />
        {title}
        <small>{caption}</small>
      </div>
      <svg
        viewBox="0 0 360 101"
        fill="none"
        aria-hidden="true"
        strokeWidth="1.7"
        stroke="var(--ink)"
      >
        {index === 0 ? (
          <>
            <path d="M54 51H306" />
            <path d="M54 51H306" className="running-signal" />
            <rect
              x="12"
              y="29"
              width="46"
              height="44"
              rx="10"
              fill="var(--surface)"
            />
            <path d="M29 48v-5a6 6 0 0 1 12 0v5" />
            <rect
              x="25"
              y="48"
              width="20"
              height="15"
              rx="3"
              stroke="var(--brand)"
              fill="var(--tint)"
            />
            {Array.from({ length: 6 }, (_, n) => (
              <g key={n} transform={`translate(${112 + n * 41} 32)`}>
                <rect width="31" height="38" rx="5" fill="var(--surface)" />
                <path d="M7 10h17M7 17h17M7 24h10" />
                <path d="M10 46h11" stroke="var(--brand)" />
              </g>
            ))}
          </>
        ) : index === 1 ? (
          <>
            <path d="M22 51h90c55 0 38-30 95-30h105M112 51c55 0 38 30 95 30h105" />
            <path
              d="M22 51h90c55 0 38-30 95-30h105"
              className="running-signal"
            />
            <circle cx="24" cy="51" r="10" fill="var(--surface)" />
            <path
              d="M312 12l18 18m0-18-18 18"
              stroke="var(--negative)"
              strokeWidth="3"
            />
            <circle
              cx="321"
              cy="81"
              r="10"
              fill="var(--success)"
              stroke="var(--positive)"
            />
          </>
        ) : index === 2 ? (
          <>
            {Array.from({ length: 50 }, (_, n) => (
              <rect
                key={n}
                x={7 + n * 7}
                y="24"
                height="53"
                width="4"
                rx="2"
                fill={n < 42 ? 'var(--brand)' : 'var(--line)'}
                stroke="none"
              />
            ))}
            <path d="M7 15h292m-2-5 5 5-5 5" />
          </>
        ) : (
          <>
            <path strokeDasharray="5 4" d="M4 15H355" />
            {[
              15, 21, 20, 29, 32, 31, 41, 44, 40, 49, 57, 62, 61, 68, 73, 79,
              83, 7, 9, 12,
            ].map((h, n) => (
              <rect
                key={n}
                x={6 + n * 17.5}
                y={98 - h}
                width="12"
                height={h}
                rx="2"
                stroke="none"
                fill={n > 13 && n < 17 ? 'var(--brand)' : 'var(--ink)'}
              />
            ))}
          </>
        )}
      </svg>
      <div className="diagnostic-key">
        <span>{a}</span>
        <span>{b}</span>
      </div>
      <button onClick={() => show(!detail)} aria-expanded={detail}>
        {detail ? 'Back to summary' : 'Inspect evidence'}
        <ArrowRight />
      </button>
      <code key={String(detail)} className={detail ? 'expanded' : ''}>
        {detail ? more : tasks[index][4]}
      </code>
    </div>
  );
}

function Team() {
  const [i, set] = useState(0);
  const t = tasks[i];
  return (
    <section className="section team" id="team">
      <div className="center">
        <h2>Meet your AI SRE team.</h2>
        <p>
          Ask what changed overnight, plan maintenance or investigate an
          incident. AI Engineer brings in specialists to check the evidence.
        </p>
        <a className="text-link" href="/ai-engineer/">
          Meet AI Engineer <ArrowRight />
        </a>
      </div>
      <div className="lineup">
        {tasks.map(([name], n) => (
          <button key={name} aria-pressed={n === i} onClick={() => set(n)}>
            <Specialist type={n} />
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      <div className="finding" aria-live="polite">
        <div key={i} className="diagnosis">
          <h3>{t[2]}</h3>
          <p>{t[3]}</p>
          <b>
            <Mark size={18} />
            Recommendation
          </b>
          <p>{t[5]}</p>
        </div>
        <Diagnostic key={t[1]} index={i} />
      </div>
    </section>
  );
}

const stack = [
  [
    'Node.js',
    'nodejs',
    'Which requests wait for the database?',
    'Checkout spends 1.6 s waiting for a pool slot. SQL takes just 85 ms.',
    'Tempo trace · PostgreSQL sessions',
  ],
  [
    'Python',
    'python',
    'Why is the queue growing?',
    'Two workers exited on Redis timeouts. The third still consumes jobs.',
    'Worker logs · process inventory',
  ],
  [
    'PHP',
    'php',
    'Can PHP handle another burst?',
    'All 24 PHP-FPM children are busy. Requests are already waiting.',
    'PHP-FPM status · Nginx logs',
  ],
  [
    'Java',
    'java',
    'What stopped the JVM?',
    'The kernel killed the billing service as memory ran out.',
    'Kernel log · service journal',
  ],
  [
    'Go',
    'go',
    'Which dependency is slow?',
    'The shipping API spends 82% of its time waiting for the carrier.',
    'HTTP checks · trace spans',
  ],
  [
    'Nginx',
    'nginx',
    'Where does /orders go?',
    'The active upstream points to port 8080. The new service listens on 8081.',
    'Nginx configuration · sockets',
  ],
  [
    'Apache',
    'apache',
    'Why are uploads failing?',
    'The proxy returns 413 when files exceed the configured size limit.',
    'Access log · error log',
  ],
  [
    'PostgreSQL',
    'postgresql',
    'Who shares this database?',
    'Four API replicas hold 91 connections. The order workers use seven more.',
    'pg_stat_activity · 98 / 100 sessions',
  ],
  [
    'MySQL',
    'mysql',
    'When do connections peak?',
    'Each nightly import adds 40 sessions while the reporting job runs.',
    'Database exporter · job schedule',
  ],
  [
    'Redis',
    'redis',
    'Why is memory growing?',
    'Cache keys without expiry grew after the catalog import. Evictions remain at zero.',
    'Redis memory analysis · keyspace',
  ],
  [
    'MongoDB',
    'mongodb',
    'Which query slowed down?',
    'The new product filter appears in 18 of the last 20 slow query entries.',
    'MongoDB diagnostic logs',
  ],
  [
    'Kafka',
    'apachekafka',
    'Which consumer is behind?',
    'The analytics group trails by 810 records, all on partition 3.',
    'Configured Kafka lag check',
  ],
  [
    'RabbitMQ',
    'rabbitmq',
    'Are messages reaching workers?',
    'Delivery has paused. The invoice queue has no active consumers.',
    'Configured RabbitMQ queue check',
  ],
  [
    'Linux',
    'linux',
    'What changed on this host?',
    'Log rotation stopped on Monday. Nginx logs now account for 34 GB.',
    'Service journal · disk usage',
  ],
  [
    'Docker',
    'docker',
    'When did this container change?',
    'A new image started at 10:15, just before the first failed health check.',
    'Docker change evidence · HTTP checks',
  ],
  [
    'Kubernetes',
    'kubernetes',
    'Why is the rollout waiting?',
    'Two new pods have failing readiness probes. The previous pods still serve traffic.',
    'Configured cluster · workload events',
  ],
];
function Infrastructure() {
  const [connected, setConnected] = useState(false);
  const [active, setActive] = useState(7);
  return (
    <div className="band">
      <section id="infrastructure" className="section infrastructure">
        <div className="connect split">
          <div>
            <h2>
              Your servers.
              <br />
              Your control.
            </h2>
            <p>
              Connect your Linux hosts with the lightweight Edge agent. Its
              authenticated outbound connection needs no inbound management
              port.
            </p>
            <button
              className="btn dark"
              onClick={() => setConnected(!connected)}
            >
              {connected ? 'Reset demo' : 'Connect demo host'}
              {connected ? <RotateCcw /> : <ArrowRight />}
            </button>
            <a className="text-link" href="/infrastructure/">
              Explore service discovery <ArrowRight />
            </a>
          </div>
          <div className={'discovery' + (connected ? ' found' : '')}>
            <Machine />
            <div className="inventory">
              <b>
                <Tech name="ubuntu" />
                web-01
              </b>
              <small>Production / Ubuntu</small>
              <div aria-live="polite">
                {connected ? (
                  <>
                    <span>
                      <Check />
                      Edge connected
                    </span>
                    <span>
                      <Tech name="nodejs" />
                      checkout-api
                    </span>
                    <span>
                      <Tech name="nginx" />
                      Nginx
                    </span>
                    <span>
                      <Tech name="redis" />
                      Redis
                    </span>
                  </>
                ) : (
                  <>
                    <span>
                      <Server />
                      Linux host
                    </span>
                    <span>
                      <LockKeyhole />
                      Outbound only
                    </span>
                    <span>
                      <CircleDot />
                      Ready to connect
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="stack">
          <div>
            <h3>Ask across your stack.</h3>
            <p>
              Trace application errors and slow requests across services.
              With configured tools, check worker backlogs, database locks
              and connection pressure.
            </p>
            <a className="text-link" href="/applications/">
              Explore applications and databases <ArrowRight />
            </a>
          </div>
          <div>
            <div className="stack-keys">
              {stack.map(([name, icon], i) => (
                <button
                  key={name}
                  aria-label={name}
                  title={name}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                >
                  <Tech name={icon} size={27} />
                </button>
              ))}
            </div>
          </div>
          <div className="example" aria-live="polite">
            <div key={active}>
              <b>
                <Tech name={stack[active][1]} size={23} />
                {stack[active][0]}
              </b>
              <h3>{stack[active][2]}</h3>
              <p>{stack[active][3]}</p>
              <small>{stack[active][4]}</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const evidence = [
  [
    'Grafana',
    'Service dashboard',
    'Only checkout slowed down. Other APIs stayed near baseline.',
  ],
  [
    'Prometheus',
    'Database exporter',
    '98 of 100 PostgreSQL connections are in use.',
  ],
  [
    'Loki',
    'checkout-api logs',
    'Pool acquisition timeouts started at 14:03 UTC.',
  ],
  [
    'Tempo',
    'Checkout trace',
    'The request spent 1.6 seconds waiting for a connection.',
  ],
  [
    'OpenTelemetry',
    'Span attributes',
    'The affected requests ran on checkout-api v2.4.1.',
  ],
  [
    'Alertmanager',
    'Alert webhook',
    'The latency alert fired five minutes after the first timeout.',
  ],
];
const channels = [
  { name: 'Slack', destination: '#on-call' },
  { name: 'Telegram', destination: 'On-call group' },
  { name: 'Feishu / Lark', destination: 'Operations' },
  { name: 'DingTalk', destination: 'On-call group' },
  { name: 'WeCom', destination: 'Operations' },
  { name: 'Webhook', destination: 'POST /alerts' },
];

function NotificationPreview({ channel }: { channel: typeof channels[number] }) {
  const [expanded, expand] = useState(false);
  const webhook = channel.name === 'Webhook';
  return (
    <div className="notice-wrap" data-device={webhook ? 'webhook' : 'phone'}>
      {!webhook && (
        <div className="phone-status" aria-hidden="true">
          <span>09:14</span>
          <Signal />
          <Wifi />
          <BatteryFull />
        </div>
      )}
      <div className="notice">
        <div className="notice-top" aria-live="polite" aria-atomic="true">
          {channel.name === 'Slack' ? (
            <Tech name="slack" />
          ) : webhook ? (
            <Webhook />
          ) : (
            <MessagesSquare />
          )}
          {channel.name}
          <span>{channel.destination}</span>
        </div>
        <div className="notice-main">
          <b><Wordmark /> <small>09:14 UTC</small></b>
          <h3>Orders are piling up</h3>
          <p>
            Two Python workers exited after a Redis timeout. Redis is
            responding again, but 620 jobs are still waiting.
          </p>
          <p>
            <strong>Recommendation</strong> Restart the two workers with
            approval, then check that the backlog falls.
          </p>
          <button
            className="text-link"
            onClick={() => expand(!expanded)}
            aria-expanded={expanded}
            aria-controls="notice-evidence"
          >
            {expanded ? 'Hide evidence' : 'View evidence'} <ChevronDown />
          </button>
          <Reveal id="notice-evidence" open={expanded}>
            <ul>
              <li><time>09:10</time> Queue alert triggered</li>
              <li><span>Logs</span> Two worker exits</li>
              <li><time>09:13</time> Redis health check passed</li>
            </ul>
          </Reveal>
        </div>
      </div>
      <small className="preview-label">
        Illustrative {webhook ? 'webhook summary' : 'notification'}
      </small>
    </div>
  );
}

function SignalSample({ source }: { source: number }) {
  if (source === 3) return <Waterfall />;
  if (source === 1)
    return (
      <div className="pool-sample">
        <strong>
          98 <small>/ 100</small>
        </strong>
        <div>
          {Array.from({ length: 50 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <small>91 API · 7 workers · 2 free</small>
      </div>
    );
  if (source === 0)
    return (
      <div className="compare-sample">
        {['checkout', 'search', 'catalog'].map((s, i) => (
          <div key={s}>
            {s}
            <i style={{ width: ['100%', '12%', '9%'][i] }} />
            <code>{['1.8 s', '213 ms', '161 ms'][i]}</code>
          </div>
        ))}
      </div>
    );
  return (
    <div className="sample-lines">
      {(
        {
          2: [
            '14:02:11  started v2.4.1',
            '14:03:08  pool.acquire timeout',
            '14:03:11  wait=1600ms',
          ],
          4: [
            'service.name     checkout-api',
            'service.version  v2.4.1',
            'db.system        postgresql',
          ],
          5: [
            '14:03  p95 above 1 s',
            '14:08  firing · CheckoutSlow',
            '14:08  investigator triggered',
          ],
        } as Record<number, string[]>
      )[source].map((s) => (
        <code key={s}>{s}</code>
      ))}
    </div>
  );
}

function Signals() {
  const [source, setSource] = useState(1);
  const [channel, setChannel] = useState(channels[0]);
  return (
    <>
      <section id="integrations" className="section signals">
        <div className="center">
          <h2>Keep the tools you trust.</h2>
          <p>
            Follow metrics, logs and traces from connected tools to find the likely cause of a slow request.
          </p>
          <a className="text-link" href="/integrations/">
            Explore integrations <ArrowRight />
          </a>
        </div>
        <div className="evidence">
          <div className="sources">
            {evidence.map(([name], i) => (
              <button
                key={name}
                aria-pressed={source === i}
                onClick={() => setSource(i)}
              >
                {i === 5 ? (
                  <Webhook />
                ) : (
                  <Tech
                    name={
                      [
                        'grafana',
                        'prometheus',
                        'grafana',
                        'grafana',
                        'opentelemetry',
                      ][i]
                    }
                  />
                )}
                {name}
              </button>
            ))}
          </div>
          <div className="trace" aria-live="polite">
            <div key={source}>
              <span className="signal-title">
                <CircleDot />
                {evidence[source][1]}
              </span>
              <SignalSample source={source} />
              <p>{evidence[source][2]}</p>
            </div>
          </div>
          <div className="correlation">
            <svg
              className="bundle"
              aria-hidden="true"
              viewBox="0 0 125 230"
              fill="none"
              preserveAspectRatio="none"
            >
              {evidence.map(([name], n) => (
                <path
                  key={name}
                  d={`M0 ${12 + n * 41} C65 ${12 + n * 41} 60 ${102 + n * 5} 106 ${102 + n * 5} H125`}
                  stroke={n === source ? 'var(--brand)' : 'var(--ink)'}
                  opacity={n === source ? 1 : 0.38}
                  strokeWidth={n === source ? 3 : 1.4}
                />
              ))}
            </svg>
            <Mark />
            <h3>Checkout slowed after v2.4.1</h3>
            <p>
              {
                [
                  'Other APIs stayed steady. Check the checkout release first.',
                  'Four replicas can take all 100 slots. Checkout waits before the query starts.',
                  'Timeouts began one minute after the pool change. The database was already near capacity.',
                  'SQL took just 85 ms. Most of the time went into acquiring a connection from the pool.',
                  'The slow spans point to the release that raised the connection limit per replica.',
                  'The alert arrived five minutes after the first timeout. The earlier release is the better lead.',
                ][source]
              }
            </p>
            <a href="/source-releases/">
              See what changed <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section id="notifications" className="notifications">
        <div className="section split">
          <div>
            <h2>Wake up to answers.</h2>
            <p>
              Sentrune continuously monitors configured applications and
              services. Eligible alerts and failed checks can automatically
              start an investigation under your policies. Send findings and
              next steps to your team’s connected channel.
            </p>
            <a className="text-link" href="/proactive-operations/">
              Follow a proactive investigation <ArrowRight />
            </a>
            <div className="channels" role="group" aria-label="Notification destination">
              {channels.map((option) => (
                <button
                  key={option.name}
                  aria-pressed={channel === option}
                  onClick={() => setChannel(option)}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>
          <NotificationPreview channel={channel} />
        </div>
      </section>
    </>
  );
}

function Source() {
  return (
    <section id="source" className="section source split">
      <div>
        <h2>Trace a slowdown to a line of code.</h2>
        <p>
          Link a running version to its configured Git repository. Review recent
          changes, inspect a proposed repair, and validate it in isolation.
        </p>
        <div className="git">
          <Tech name="github" size={25} />
          <Tech name="gitlab" size={25} />
          GitHub &amp; GitLab webhooks
        </div>
      </div>
      <ReleaseReview initial={1} />
    </section>
  );
}

const extensions = [
  [
    'MCP tools',
    Plug,
    'Who should review this change?',
    'Give the AI Engineer read access to your service directory through a configured MCP server.',
    'service.owner("checkout-api")',
    'Ask Payments in #payments-ops. Their runbook calls for a database review when pool limits change.',
  ],
  [
    'Edge plugins',
    Radio,
    'Measure a custom queue',
    'Add queue depth from an Edge telemetry plugin to the worker investigation.',
    'orders.queue.depth',
    '620 jobs are waiting. The backlog started when two workers stopped consuming orders.',
  ],
  [
    'Skills',
    Zap,
    'Check release readiness',
    'Give the AI Engineer a signed skill package for your team’s standard release checks.',
    'readiness.check',
    'Hold for review. Four replicas could consume all 100 database connections.',
  ],
  [
    'AI assistants',
    SlidersHorizontal,
    'Set up a database reviewer',
    'Configure an assistant with a PostgreSQL persona and read-only diagnostics.',
    'database.review',
    '91 API sessions and seven worker sessions leave just two spare slots.',
  ],
  [
    'Runbooks',
    BookOpen,
    'Bring in team knowledge',
    'Use Git-backed runbooks to inform the recommended response.',
    'runbooks/pool.md',
    'Reserve 20 connections for other services. With four replicas, keep each pool at 20 or fewer.',
  ],
  [
    'Workflows',
    Workflow,
    'Start the day with a report',
    'Schedule a supported workflow to summarize service health and recent changes.',
    'daily-report · 09:00',
    'All three hosts reported in. Check web-01 today: access logs grew by 8 GB overnight.',
  ],
] as const;
function Extend() {
  const [i, set] = useState(0);
  const [ran, run] = useState(false);
  const [, Icon, title, description, tool, result] = extensions[i];
  return (
    <section id="extend" className="section extend">
      <div className="center">
        <h2>Teach it how your team works.</h2>
        <a className="text-link" href="/extensibility/">
          Explore tools and runbooks <ArrowRight />
        </a>
      </div>
      <div className="extensions">
        {extensions.map(([name, Symbol], n) => (
          <button
            key={name}
            onClick={() => {
              set(n);
              run(false);
            }}
            aria-pressed={n === i}
          >
            <Symbol />
            {name}
          </button>
        ))}
      </div>
      <div className="extension-body" key={i}>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
          <button className="text-link" onClick={() => run(!ran)}>
            {ran
              ? 'Reset example'
              : [
                  'Run lookup',
                  'Read queue depth',
                  'Check candidate',
                  'Ask reviewer',
                  'Consult runbook',
                  'Preview report',
                ][i]}
            {ran ? <RotateCcw /> : <ArrowUpRight />}
          </button>
        </div>
        <div className="tool-output">
          <div>
            <Icon />
            <code>{tool}</code>
          </div>
          <b role="status" key={String(ran)}>
            <Mark size={22} />
            {ran
              ? result
              : [
                  'I can check the service owner and review policy for checkout-api.',
                  'I can check the Edge reading against the worker logs.',
                  'I can compare the candidate against your connection budget.',
                  'I can check current sessions on postgres-prod.',
                  'I can check the team’s connection budget.',
                  'I can summarize host health and changes overnight.',
                ][i]}
          </b>
        </div>
      </div>
    </section>
  );
}
function Authority() {
  const [step, set] = useState(0);
  const [stalled, setStalled] = useState(false);
  return (
    <div className="band">
      <section id="authority" className="section split authority">
        <div>
          <h2>
            You authorize <br />
            the change.
          </h2>
          <p>
            Consequential changes require human approval. Your policies can
            require independent reviewers for higher-risk actions. After
            execution, check separately whether the service recovered.
          </p>
          <a className="text-link" href="/security/">
            Review security and approvals <ArrowRight />
          </a>
        </div>
        <div className="approval">
          <b>
            <ShieldCheck />
            Restart two order workers
          </b>
          <code>worker-01 / orders@2, orders@3</code>
          <div className="steps" aria-live="polite">
            {['Scope approved', 'Command succeeded', 'Recovery verified'].map(
              (s, i) => {
                if (i === 2 && step === 2 && stalled)
                  return (
                    <div key={s} className="unverified">
                      <CircleAlert />
                      Recovery not verified
                    </div>
                  );
                const done = i === 2 ? step === 2 : step > 0;
                return (
                  <div key={s} className={done ? 'done' : ''}>
                    {done ? <CircleCheck /> : <Clock />}
                    {done
                      ? s
                      : [
                          'Awaiting approval',
                          'Execution pending',
                          'Recovery pending',
                        ][i]}
                  </div>
                );
              },
            )}
          </div>
          {step === 1 && (
            <div
              className="outcomes"
              role="group"
              aria-label="Simulated queue behavior"
            >
              {['Queue draining', 'Queue still growing'].map((s, i) => (
                <button
                  key={s}
                  aria-pressed={stalled === Boolean(i)}
                  onClick={() => setStalled(Boolean(i))}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <p>
            {
              [
                'Demo · Target limited to two stopped processes.',
                'The restart completed. Choose a queue scenario to verify recovery.',
                stalled
                  ? 'Both processes started, but the queue grew from 620 to 715. Keep the issue open and inspect worker errors.'
                  : 'Both workers are processing jobs. Queue depth fell from 620 to 42.',
              ][step]
            }
          </p>
          <button
            className="btn dark"
            onClick={() => {
              if (step === 2) setStalled(false);
              set((step + 1) % 3);
            }}
          >
            {['Approve in demo', 'Verify recovery', 'Reset demo'][step]}
            {step === 2 ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </section>
    </div>
  );
}

export default function Experiences() {
  return (
    <>
      <Team />
      <Infrastructure />
      <Signals />
      <Source />
      <Extend />
      <Authority />
    </>
  );
}
