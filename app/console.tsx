import { useState, useRef, useEffect } from 'react';
import {
  Activity,
  AppWindow,
  ArrowUp,
  BookOpen,
  Bot,
  Boxes,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  Clock3,
  FileCode2,
  GitBranch,
  History,
  LayoutDashboard,
  Maximize2,
  Minimize2,
  Menu,
  PanelRight,
  Plus,
  Server,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { Mark, Tech } from './ui';
import { Inventory, Observability, Overview, ReleaseReview } from './workspace';

const sections = [
  'Overview',
  'AI Engineer',
  'Infrastructure',
  'Applications',
  'Incidents',
  'Observability',
  'AI Assistants',
  'Releases',
  'Knowledge',
  'Workflows',
  'Integrations',
];
const icons = [
  LayoutDashboard,
  Sparkles,
  Server,
  AppWindow,
  CircleAlert,
  Activity,
  Bot,
  GitBranch,
  BookOpen,
  Workflow,
  Boxes,
];
const views: Record<number, string[]> = {
  4: [
    'Incident history',
    'Elevated checkout latency|Open · 14:08 UTC',
    'Worker queue backlog|Resolved · Yesterday',
    'Redis memory pressure|Resolved · Monday',
  ],
  6: [
    'Configured specialists',
    'SRE|Service health, releases and incident history',
    'Database|PostgreSQL connections and locks',
    'Linux|Process and filesystem diagnostics',
  ],
  8: [
    'Team runbooks',
    'Pool pressure|Compare each replica’s limit with database capacity.',
    'Failed release|Check readiness and review the previous build.',
    'Disk growth|Check log retention before proposing cleanup.',
  ],
  9: [
    'Configured workflows',
    'Daily health report|Every day · 09:00 UTC',
    'Investigate latency|On alert · Read-only',
    'Release validation|Manual · Isolated workspace',
  ],
  10: [
    'Configured sources',
    'Grafana|Service dashboards · Connected',
    'Prometheus|Metrics · Connected',
    'GitLab|checkout-api · Read-only',
    'Slack|#on-call · Notifications',
  ],
};

const cases = [
  {
    question: 'Why is the checkout API slowing down?',
    title: 'Checkout latency',
    match: /slow|latency|checkout|database|postgres|pool|release|change/i,
    answer: (
      <>
        I traced the slowdown to <b>PostgreSQL connection saturation</b> after
        the latest release. Requests are waiting for an available connection.
      </>
    ),
    steps: [
      'Checked checkout-api latency',
      'Inspected PostgreSQL connections',
      'Compared the latest release',
    ],
    evidence: [
      'p95 rose from 210 ms to 1.8 s at 14:03 UTC.',
      'The API holds 91 connections and workers hold seven. Only two slots remain.',
      'v2.4.1 raised the per-replica pool limit from 10 to 25.',
    ],
    fix: 'Restore the pool limit to 10 per replica, then recheck p95 latency and database headroom.',
    metric: 'API latency · p95',
    value: '1.8 s',
    resources: ['checkout-api', 'web-01', 'postgres-prod', 'v2.4.1'],
  },
  {
    question: 'What is using disk space on web-01?',
    title: 'Disk usage',
    match: /disk|linux|storage|host|web-01/i,
    answer: (
      <>
        The largest directory is <b>/var/log/nginx</b>. Access logs have grown
        by 8 GB since rotation stopped on Monday.
      </>
    ),
    steps: [
      'Measured filesystem usage',
      'Inspected log sizes',
      'Checked rotation history',
    ],
    evidence: [
      'Root volume: 84 GB used of 100 GB.',
      'Nginx access logs account for 34 GB.',
      'The rotation timer was disabled on Monday.',
    ],
    fix: 'Review retention with the service owner and propose restoring the rotation timer.',
    metric: 'Root volume used',
    value: '84%',
    resources: ['nginx', 'web-01', 'access.log', 'logrotate'],
  },
  {
    question: 'Why are Python jobs backing up?',
    title: 'Job backlog',
    match: /python|worker|jobs|backlog|queue|redis/i,
    answer: (
      <>
        Two <b>order workers</b> stopped after a Redis timeout. The queue is
        growing while only one process consumes jobs.
      </>
    ),
    steps: [
      'Reviewed job throughput',
      'Read worker exceptions',
      'Tested Redis health',
    ],
    evidence: [
      'The queue grew by 400 jobs in 10 minutes.',
      'Two processes exited after a read timeout.',
      'Redis now responds to health checks.',
    ],
    fix: 'Request a scoped restart of the stopped workers and verify that the queue drains.',
    metric: 'Queued jobs',
    value: '620',
    resources: ['order-worker', 'worker-01', 'redis-prod', 'orders'],
  },
  {
    title: 'Daily changes',
    question: 'What changed today?',
    match: /changed|today|deploy/i,
    answer: (
      <>
        Two production changes stand out. The team refreshed the{' '}
        <b>Nginx certificate</b> at 08:40 UTC and released{' '}
        <b>checkout-api v2.4.1</b> at 14:02.
      </>
    ),
    steps: [
      'Checked the host change log',
      'Compared release revisions',
      'Matched the latency increase',
    ],
    evidence: [
      'Nginx reloaded successfully. Health checks stayed stable.',
      'a81fe24 raised the pool limit from 10 to 25 per replica.',
      'The first timeout arrived at 14:03, one minute after the release.',
    ],
    fix: 'Start with the pool change. The certificate refresh was over five hours earlier, with no matching errors.',
    resources: ['checkout-api', 'web-01', 'postgres-prod', 'v2.4.1'],
    metric: 'API latency · p95',
    value: '1.8 s',
  },
  {
    title: 'Database dependencies',
    question: 'Which services use PostgreSQL?',
    match: /depend|which services|use postgres|uses postgres|share/i,
    answer: (
      <>
        I found two active clients on <b>postgres-prod</b>. The checkout API
        holds 91 sessions and the order workers hold seven. Both would be
        affected by database maintenance.
      </>
    ),
    steps: [
      'Grouped sessions by application',
      'Matched processes to hosts',
      'Checked maintenance guidance',
    ],
    evidence: [
      '91 checkout-api + 7 order-worker = 98 active connections.',
      'web-01 serves checkout. worker-01 processes orders.',
      'The team runbook reserves 20 slots for other services.',
    ],
    fix: 'Coordinate with both service owners. Drain the workers and schedule a checkout maintenance window before any database restart.',
    resources: ['checkout-api', 'worker-01', 'postgres-prod', 'pool.md'],
    metric: 'Connections in use',
    value: '98 / 100',
  },
  {
    title: 'Memory usage',
    question: 'What’s using memory on worker-01?',
    match: /memory|\bram\b|resident/i,
    answer: (
      <>
        Redis is the largest process on <b>worker-01</b> at 3.2 GB. The Python
        workers use 1.2 GB together. Host memory has held near 61% for the last
        half hour.
      </>
    ),
    steps: [
      'Ranked processes by memory',
      'Checked Redis memory stats',
      'Compared the last 30 minutes',
    ],
    evidence: [
      'redis-server · 3.2 GB RSS. Three Python processes · 400 MB each.',
      'Used memory is below the 4 GB limit. No evictions recorded.',
      'Host usage varied from 59% to 62% of 8 GB.',
    ],
    fix: 'No immediate change indicated. Include Redis growth and evictions in the next daily report.',
    resources: ['order-worker', 'worker-01', 'redis-prod', 'daily-report'],
    metric: 'Memory in use',
    value: '61%',
  },
];

function Timeline({ index }: { index: number }) {
  return (
    <svg
      className="timeline"
      viewBox="0 0 210 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wash" x2="0" y2="1">
          <stop stopColor="var(--brand)" stopOpacity=".22" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[12, 32, 52].map((y) => (
        <path
          key={y}
          d={`M0 ${y}h210`}
          stroke="var(--line)"
          strokeDasharray="3 3"
        />
      ))}
      {(() => {
        const line = [
          'M0 53l7 -3 6 4 8 -2 6 1 8 -5 6 4 7 -1 9 2 5 -3 7 2 7 -4 7 5 5 -1 6 -3 6 2 6 -14 5 4 7 -25 5 6 6 -12 7 8 5 -2 5 6 7 -13 4 5 7 -3 5 7 8 -10 6 6 6 -3 6 8 6 -5 9 -1',
          'M0 17L50 16 100 15 130 15 180 14 210 14',
          'M0 55L80 54 92 40 110 41 119 30 130 32 150 18 190 10 210 5',
          'M0 28L30 27 62 29 90 26 114 28 144 25 170 27 194 26 210 27',
        ][index];
        return (
          <>
            <path d={`${line}V64H0Z`} fill="url(#wash)" />
            <path
              d={line}
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </>
        );
      })()}
    </svg>
  );
}

export default function Console() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, expand] = useState(false);
  const [section, setSection] = useState(1);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(-1);
  const [panel, setPanel] = useState('');
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const [question, setQuestion] = useState(cases[0].question);
  const [history, setHistory] = useState([0]);
  const [context, setContext] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);
  const current = cases[index];
  const select = (i: number, q = cases[i].question) => {
    setSection(1);
    setQuestion(q);
    setIndex(i);
    setHistory((old) => [i, ...old.filter((j) => j !== i)]);
    setPanel('');
    setStep(-1);
    setMessage('');
    setQuery('');
    scroller.current?.scrollTo(0, 0);
  };
  const go = (n: number) => {
    setSection(n);
    setPanel('');
  };
  const navigation = { go, ask: select };
  const chart = [0, 1, 2, 0, 0, 3][index];
  useEffect(() => {
    if (!panel) return;
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPanel('');
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [panel]);
  const toggle = (name: string) => setPanel(panel === name ? '' : name);
  const nav = (
    <>
      {sections.map((s, i) => {
        const Icon = icons[i];
        return (
          <button
            key={s}
            aria-current={i === section ? 'page' : undefined}
            onClick={() => {
              setSection(i);
              setPanel('');
            }}
          >
            <Icon />
            {s}
            {i === 4 && <span className="count">1</span>}
          </button>
        );
      })}
    </>
  );
  const contextInfo = (
    <>
      <h4>Context</h4>
      <div className="resources">
        {current.resources.map((r, i) => (
          <div key={r}>
            {i === 0 ? (
              <Tech name={['nodejs', 'nginx', 'python', 'python'][chart]} />
            ) : i === 1 ? (
              <Server />
            ) : i === 2 ? (
              <Tech name={['postgresql', 'linux', 'redis', 'redis'][chart]} />
            ) : (
              <GitBranch />
            )}
            {r}
            {i < 3 && <i className="dot" />}
          </div>
        ))}
      </div>
      <div className="metric">
        {current.metric}
        <strong>{current.value}</strong>
        <Timeline index={chart} />
        <div>
          30 min ago <span>Now</span>
        </div>
      </div>
      <div className="daily">
        <h4>Everyday questions</h4>
        {[
          'What changed today?',
          'Who uses PostgreSQL?',
          'Check worker memory',
        ].map((q, n) => (
          <button key={q} onClick={() => select(n + 3)}>
            {q}
            <ChevronRight />
          </button>
        ))}
      </div>
    </>
  );
  return (
    <div className="console-slot">
      <dialog
        ref={dialog}
        role={expanded ? 'dialog' : 'presentation'}
        aria-label={expanded ? 'Expanded Console preview' : undefined}
        onCancel={(e) => {
          if (panel) {
            e.preventDefault();
            setPanel('');
          }
        }}
        onClose={() => expand(false)}
        className="console-dialog"
      >
        <section
          id="console"
          aria-label="Interactive Console demo"
          className="console"
        >
          <aside className="rail">
            <div className="console-brand">
              <Mark size={23} />
              Sentrune
            </div>
            <nav aria-label="Console views">{nav}</nav>
            <div className="workspace">
              <span>A</span>Atlas Labs
            </div>
          </aside>
          <div className="workarea">
            <div className="toolbar">
              <button
                className="icon rail-toggle"
                aria-label="Console menu"
                aria-expanded={panel === 'menu'}
                onClick={() => toggle('menu')}
              >
                <Menu />
              </button>
              <strong>{sections[section]}</strong>
              {section === 1 && (
                <>
                  <ChevronRight className="crumb" />
                  <button className="thread" onClick={() => toggle('history')}>
                    {current.title}
                    <ChevronDown />
                  </button>
                </>
              )}
              <span className="synthetic">Synthetic data</span>
              {section === 1 && (
                <>
                  <button
                    className="icon"
                    aria-label="Conversation history"
                    onClick={() => toggle('history')}
                  >
                    <History />
                  </button>
                  <button
                    className="icon context-toggle"
                    aria-label="Toggle context"
                    onClick={() =>
                      window.matchMedia('(max-width: 900px)').matches
                        ? toggle('context')
                        : setContext(!context)
                    }
                  >
                    <PanelRight />
                  </button>
                </>
              )}
              <button
                className="icon"
                aria-label={expanded ? 'Collapse Console' : 'Expand Console'}
                title={expanded ? 'Collapse Console' : 'Expand Console'}
                onClick={() => {
                  if (expanded) dialog.current?.close();
                  else {
                    dialog.current?.showModal();
                    expand(true);
                  }
                }}
              >
                {expanded ? <Minimize2 /> : <Maximize2 />}
              </button>
            </div>
            {section === 1 ? (
              <div className="engineer">
                <div className="dialogue">
                  <div className="conversation" ref={scroller}>
                    <div className="user-line">
                      <div>{question}</div>
                      <span>JD</span>
                    </div>
                    <div className="answer" key={index} aria-live="polite">
                      <div className="byline">
                        <Mark size={21} />
                        AI Engineer <small>14:10</small>
                      </div>
                      <p>{current.answer}</p>
                      <div className="checks">
                        {current.steps.map((s, i) => (
                          <div key={s}>
                            <button
                              onClick={() => setStep(step === i ? -1 : i)}
                              aria-expanded={step === i}
                            >
                              <Check />
                              {s}
                              <ChevronDown />
                            </button>
                            {step === i && <p>{current.evidence[i]}</p>}
                          </div>
                        ))}
                      </div>
                      <button
                        className="proposal"
                        onClick={() => toggle('proposal')}
                      >
                        <FileCode2 />
                        {index >= 3
                          ? 'View recommendation'
                          : 'Review proposed fix'}
                        <ChevronRight />
                      </button>
                      <button
                        className="more-questions"
                        onClick={() => toggle('new')}
                      >
                        Try another question
                      </button>
                    </div>
                  </div>
                  <form
                    className="composer"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const text = query.trim();
                      if (!text) {
                        toggle('new');
                        return;
                      }
                      if (/fix|next|recommend|solution/i.test(text)) {
                        setPanel('proposal');
                        setQuery('');
                        return;
                      }
                      const match = [4, 5, 3, 1, 2, 0].find((i) =>
                        cases[i].match.test(text),
                      );
                      if (match === undefined) {
                        setMessage(
                          'This local demo uses sample answers. Choose a question to explore.',
                        );
                        setPanel('new');
                        return;
                      }
                      select(match, text);
                    }}
                  >
                    <button
                      type="button"
                      className="icon"
                      aria-label="Example questions"
                      onClick={() => toggle('new')}
                    >
                      <Plus />
                    </button>
                    <input
                      maxLength={130}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Ask AI Engineer…"
                      aria-label="Ask AI Engineer"
                    />
                    <button className="icon send" aria-label="Send question">
                      <ArrowUp />
                    </button>
                  </form>
                </div>
                {context && <aside className="context">{contextInfo}</aside>}
              </div>
            ) : section === 0 ? (
              <Overview {...navigation} />
            ) : section === 2 || section === 3 ? (
              <Inventory key={section} apps={section === 3} {...navigation} />
            ) : section === 5 ? (
              <Observability {...navigation} />
            ) : section === 7 ? (
              <div className="desk release-desk">
                <ReleaseReview />
              </div>
            ) : (
              <div className="view" key={section}>
                <h3>{views[section][0]}</h3>
                {views[section].slice(1).map((row) => {
                  const [name, value] = row.split('|');
                  return (
                    <div key={name}>
                      <b>{name}</b>
                      <span>{value}</span>
                    </div>
                  );
                })}
                <button
                  className="proposal"
                  onClick={() => {
                    setSection(1);
                    setPanel('new');
                  }}
                >
                  <Sparkles />
                  Ask AI Engineer
                  <ChevronRight />
                </button>
              </div>
            )}
            {panel && (
              <>
                <button
                  className="dismiss"
                  aria-label="Dismiss panel"
                  onClick={() => setPanel('')}
                />
                <div className={`flyout ${panel}`}>
                  <button
                    autoFocus
                    className="close icon"
                    onClick={() => setPanel('')}
                    aria-label="Close panel"
                  >
                    <X />
                  </button>
                  {panel === 'menu' ? (
                    <nav aria-label="Console views">{nav}</nav>
                  ) : panel === 'context' ? (
                    contextInfo
                  ) : panel === 'proposal' ? (
                    <>
                      <h4>{index >= 3 ? 'Recommendation' : 'Proposed fix'}</h4>
                      <p>{current.fix}</p>
                      <p>Review only · No changes made</p>
                      <button
                        className="proposal"
                        onClick={() => go([7, 2, 4, 7, 3, 2][index])}
                      >
                        {
                          [
                            'Inspect release',
                            'View hosts',
                            'Incident history',
                            'Inspect release',
                            'View workloads',
                            'View hosts',
                          ][index]
                        }
                        <ChevronRight />
                      </button>
                    </>
                  ) : (
                    <>
                      <h4>
                        {panel === 'history'
                          ? 'Recent investigations'
                          : 'Try a question'}
                      </h4>
                      {message && <p>{message}</p>}
                      {(panel === 'history' ? history : [3, 4, 5, 1, 2, 0]).map(
                        (i) => (
                          <button
                            className="choice"
                            key={i}
                            onClick={() => select(i)}
                          >
                            {panel === 'history' ? <Clock3 /> : <Sparkles />}
                            {cases[i].question}
                          </button>
                        ),
                      )}
                      {panel === 'history' && (
                        <button
                          className="proposal"
                          onClick={() => setPanel('new')}
                        >
                          <Plus />
                          New investigation
                        </button>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      </dialog>
    </div>
  );
}
