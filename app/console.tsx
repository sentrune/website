import { useState, useRef, useLayoutEffect } from 'react';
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
  LockKeyhole,
  Maximize2,
  Minimize2,
  Menu,
  MessageSquareCode,
  PanelRight,
  Plus,
  Puzzle,
  Server,
  Workflow,
  X,
} from 'lucide-react';
import { Mark, Reveal, Tech, Wordmark } from './ui';
import {
  Inventory,
  Observability,
  Overview,
  ReleaseReview,
  type Navigation,
} from './workspace';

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
  MessageSquareCode,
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
    match: /\b(checkout|latency|database|postgres(?:ql)?|db|connection pool|pool limit|slow (?:app|application|api|requests?)|(?:app|application|api) (?:is )?slow)\b/i,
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
    match: /\b(disk|storage|filesystem|log rotation)\b/i,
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
    match: /\b(workers?|jobs?|backlog|queues?|redis)\b/i,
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
    match: /\b(what changed|daily changes|deployments?|recent changes|changes today)\b/i,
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
    match: /\b(who|which services|what services) (?:use[sd]?|depend[s]? on|share[s]?) (?:the |this )?(?:postgres(?:ql)?|database)\b|\bdatabase dependencies\b/i,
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
    match: /\b(memory|ram|resident)\b/i,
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

const recommendation = /\b(fix|next|recommend(?:ations?)?|solutions?|resolve)\b/i;

// Only topic-free follow-ups can reuse the active sample.
const followUps = [
  /^what (?:next|should (?:i|we) do(?: next)?|do you recommend)$/i,
  /^(?:how (?:do|can) (?:i|we) )?fix (?:it|this|that)$/i,
  /^(?:show )?(?:the )?(?:proposed fix|fix|solution|next steps?|recommendations?)$/i,
];

export function Timeline({ index }: { index: number }) {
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

type Panel = 'menu' | 'history' | 'context' | 'new' | 'proposal';

type TourViews = Record<
  'overview' | 'incident' | 'extensions',
  React.ComponentType<Navigation>
>;

export default function Console({ tour }: { tour?: TourViews }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, expand] = useState(false);
  const [section, setSection] = useState(tour ? 0 : 1);
  const [initialTab, setInitialTab] = useState(0);
  const pages = tour ? [...sections, 'Extensions'] : sections;
  const TourView =
    section === 0
      ? tour?.overview
      : section === 4
        ? tour?.incident
        : section === sections.length
          ? tour?.extensions
          : undefined;
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(-1);
  const [panel, setPanel] = useState<Panel | ''>('');
  const returnFocus = useRef<HTMLElement | null>(null);
  const flyout = useRef<HTMLDivElement>(null);
  const composerInput = useRef<HTMLInputElement>(null);
  const sectionTitle = useRef<HTMLElement>(null);
  const [query, setQuery] = useState('');
  const [unsupported, setUnsupported] = useState(false);
  const [question, setQuestion] = useState(cases[0].question);
  const [history, setHistory] = useState([0]);
  const [context, setContext] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);
  const current = cases[index];
  const reviewTitle = index >= 3 ? 'Recommendation' : 'Proposed fix';
  const openPanel = (name: Panel, origin: HTMLElement | null = composerInput.current) => {
    returnFocus.current = origin;
    setPanel(name);
  };
  const closePanel = () => setPanel('');
  const toggle = (name: Panel, origin: HTMLElement) => {
    if (panel === name) closePanel();
    else openPanel(name, origin);
  };
  const select = (i: number, q = cases[i].question) => {
    if (panel) returnFocus.current = sectionTitle.current;
    setSection(1);
    setQuestion(q);
    setIndex(i);
    setHistory((old) => [i, ...old.filter((j) => j !== i)]);
    setPanel('');
    setStep(-1);
    setUnsupported(false);
    setQuery('');
    scroller.current?.scrollTo(0, 0);
  };
  const go = (n: number, tab = 0) => {
    if (panel) returnFocus.current = sectionTitle.current;
    setInitialTab(tab);
    setSection(n);
    setPanel('');
  };
  const navigation = { go, ask: select, trace: () => go(5, 2) };
  const chart = [0, 1, 2, 0, 0, 3][index];
  useLayoutEffect(() => {
    const target = panel ? flyout.current : returnFocus.current;
    if (!target) return;
    if (panel) {
      target.querySelector('button')?.focus({ preventScroll: true });
    } else {
      returnFocus.current = null;
      target.focus({ preventScroll: true });
    }
    if (!dialog.current?.matches(':modal')) {
      target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [panel]);
  const nav = (
    <>
      {pages.map((s, i) => {
        const Icon = icons[i] ?? Puzzle;
        return (
          <button
            key={s}
            aria-current={i === section ? 'page' : undefined}
            onClick={() => go(i)}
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
        aria-label={expanded ? 'Expanded Console preview' : 'Console preview'}
        onCancel={(e) => {
          if (panel) {
            e.preventDefault();
            closePanel();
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
          <h2 className="sr-only">Interactive Console demo</h2>
          <aside className="rail">
            <div className="console-brand">
              <Wordmark />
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
                onClick={(event) => toggle('menu', event.currentTarget)}
              >
                <Menu />
              </button>
              <strong ref={sectionTitle} aria-live="polite" tabIndex={-1}>
                {pages[section]}
              </strong>
              {section === 1 && (
                <>
                  <ChevronRight className="crumb" />
                  <button
                    className="thread"
                    onClick={(event) => toggle('history', event.currentTarget)}
                  >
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
                    onClick={(event) => toggle('history', event.currentTarget)}
                  >
                    <History />
                  </button>
                  <button
                    className="icon context-toggle"
                    aria-label="Toggle context"
                    onClick={(event) =>
                      window.matchMedia('(max-width: 900px)').matches
                        ? toggle('context', event.currentTarget)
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
            {TourView ? (
              <TourView {...navigation} />
            ) : section === 1 ? (
              <div className="engineer">
                <div className="dialogue">
                  <div className="conversation" ref={scroller}>
                    <div className="user-line">
                      <div>{question}</div>
                      <span>JD</span>
                    </div>
                    <div className="answer" key={index} aria-live="polite">
                      <div className="byline">
                        <Mark size="1.05em" />
                        AI Engineer <small>14:10</small>
                      </div>
                      <p>{current.answer}</p>
                      <div className="checks">
                        {current.steps.map((s, i) => (
                          <div key={s}>
                            <button
                              onClick={() => setStep(step === i ? -1 : i)}
                              aria-expanded={step === i}
                              aria-controls={`console-evidence-${i}`}
                            >
                              <Check />
                              {s}
                              <ChevronDown />
                            </button>
                            <Reveal id={`console-evidence-${i}`} open={step === i}>
                              <p>{current.evidence[i]}</p>
                            </Reveal>
                          </div>
                        ))}
                      </div>
                      <button
                        className="proposal"
                        aria-haspopup="dialog"
                        aria-expanded={panel === 'proposal'}
                        onClick={(event) => openPanel('proposal', event.currentTarget)}
                      >
                        <FileCode2 />
                        {index >= 3
                          ? 'View recommendation'
                          : 'Review proposed fix'}
                        <ChevronRight />
                      </button>
                      <button
                        className="more-questions"
                        onClick={(event) => toggle('new', event.currentTarget)}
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
                        openPanel('new');
                        return;
                      }
                      const match = [4, 5, 1, 2, 0, 3].find((i) =>
                        cases[i].match.test(text),
                      );
                      if (match !== undefined) {
                        select(match, text);
                        if (recommendation.test(text)) openPanel('proposal');
                        return;
                      }
                      const prompt = text.replace(/[?.!]+$/, '').trim();
                      if (!unsupported && followUps.some((q) => q.test(prompt))) {
                        setQuery('');
                        openPanel('proposal');
                        return;
                      }
                      setUnsupported(true);
                      openPanel('new');
                    }}
                  >
                    <button
                      type="button"
                      className="icon"
                      aria-label="Example questions"
                      onClick={(event) => toggle('new', event.currentTarget)}
                    >
                      <Plus />
                    </button>
                    <input
                      ref={composerInput}
                      maxLength={130}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Ask about the sample data…"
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
              <Observability initialTab={initialTab} {...navigation} />
            ) : section === 7 ? (
              <div className="desk release-desk">
                <ReleaseReview initial={initialTab} />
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
                    openPanel('new', sectionTitle.current);
                  }}
                >
                  <MessageSquareCode />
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
                  tabIndex={-1}
                  onClick={closePanel}
                />
                <div
                  key={panel}
                  ref={flyout}
                  className="flyout"
                  data-panel={panel}
                  role="dialog"
                  tabIndex={-1}
                  aria-label={{
                    menu: 'Console menu',
                    history: 'Recent investigations',
                    context: 'Context',
                    new: 'Try a question',
                    proposal: reviewTitle,
                  }[panel]}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      event.preventDefault();
                      closePanel();
                    } else if (event.key === 'Tab') {
                      const buttons = event.currentTarget.querySelectorAll('button');
                      const first = buttons[0];
                      const last = buttons[buttons.length - 1];
                      if (
                        event.target === event.currentTarget ||
                        event.target === (event.shiftKey ? first : last)
                      ) {
                        event.preventDefault();
                        (event.shiftKey ? last : first).focus();
                      }
                    }
                  }}
                >
                  <button
                    className="close icon"
                    onClick={closePanel}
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
                      <h3>
                        <FileCode2 /> {reviewTitle}
                      </h3>
                      <div className="review-signal">
                        <span>{current.metric}</span>
                        <strong>{current.value}</strong>
                      </div>
                      <p>{current.fix}</p>
                      <div className="review-status">
                        <LockKeyhole /> Review only · No changes made
                      </div>
                      <button
                        className="btn compact"
                        onClick={() =>
                          go([7, 2, 4, 7, 3, 2][index], index === 0 ? 1 : 0)
                        }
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
                      {unsupported && panel === 'new' && (
                        <p>
                          This demo uses sample answers only. Choose a question below.
                        </p>
                      )}
                      {(panel === 'history' ? history : [3, 4, 5, 1, 2, 0]).map(
                        (i) => (
                          <button
                            className="choice"
                            key={i}
                            onClick={() => select(i)}
                          >
                            {panel === 'history' ? <Clock3 /> : <MessageSquareCode />}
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
