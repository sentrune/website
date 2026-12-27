import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Specialist } from '../art';
import { FeatureTitle } from '../feature';
import { pageMetadata } from '../metadata';
import { AccessButton } from '../site';
import Billing from './billing';
import './solutions.css';

export const metadata = pageMetadata(
  '/solutions/',
  'AI SRE for Linux Servers and Applications | Sentrune',
  'See how teams use Sentrune to plan Linux maintenance, investigate application failures and database locks, and verify recovery after approved changes.',
);

const questions = [
  {
    topic: 'Linux maintenance',
    question: 'Can we take this host offline?',
    answer:
      'Check active processes, listening ports and service dependencies on the host. If a worker is still processing imports, plan the drain with its owner before maintenance.',
    link: 'Plan maintenance',
    href: '/ai-engineer/#maintenance',
  },
  {
    topic: 'Application errors',
    question: 'Why do only large uploads fail?',
    answer:
      'Group matching errors in configured logs. If Nginx returns 413 before the API sees a request, review the upload limit at the proxy first. A worker restart would miss the problem.',
    link: 'Investigate error bursts',
    href: '/applications/#errors',
  },
  {
    topic: 'Source investigation',
    question: 'Did the release break search?',
    answer:
      'With indexed source and read-only Git access, follow a slow HTTP route to a changed query. Compare the diff with traces and test a proposed patch in isolation. Your team publishes the fix and separately approves any qualified deployment.',
    link: 'Follow a repair',
    href: '/source-releases/#lifecycle',
  },
];

function Dispatch() {
  return (
    <svg
      aria-hidden="true"
      className="cap-ink team response-flight"
      viewBox="0 0 520 205"
      strokeWidth="1.5"
    >
      <path
        d="M100 146C175 179 356 137 291 91C236 52 193 176 348 111L430 66"
        stroke="var(--brand)"
        strokeWidth="2.5"
        strokeDasharray="6 7"
      />
      <path
        d="M17 182H190M45 189H106M282 43h22m-11-11v22M453 148h16m-8-8v16"
        opacity=".6"
      />
      <g transform="translate(361 38) rotate(-12)">
        <path d="M-26 10 123 0 50 87 35 53Z" fill="var(--paper)" />
        <path d="M123 0 24 43 9 71 39 53Z" fill="var(--edge)" />
        <path
          d="M123 0 16 34 9 71 31 48Z"
          stroke="var(--wire-edge)"
          fill="var(--signal)"
        />
        <path
          d="M-5 42 -34 50m39 3-55 17M-6 69l-20 6"
          stroke="var(--brand)"
          strokeWidth="2"
        />
      </g>
      <g transform="translate(16 47)">
        <Specialist type={1} width={169} />
      </g>
    </svg>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className="section billing-story" id="billing">
        <div className="cap-heading">
          <FeatureTitle label="Solutions">
            Know where to look first
          </FeatureTitle>
          <p className="feature-lead">
            When a service stalls, Sentrune helps your team follow the evidence
            across Linux hosts, applications and databases. See why adding
            workers won’t clear a backlog of invoices.
          </p>
          <span className="demo-label">
            PostgreSQL adapter connected · Synthetic data
          </span>
        </div>
        <Billing />
      </section>
      <div className="band" id="on-call">
        <section className="section incident-shift">
          <div>
            <div className="kicker">Proactive incident response</div>
            <h2>Start the call with evidence.</h2>
            <p className="feature-lead">
              Sentrune continuously monitors the Linux services and applications
              you configure. When a{' '}
              <a className="guide-link" href="/docs/proactive-operations/#define-a-service-check">service check</a>{' '}
              fails, AI Engineer can investigate
              eligible incidents before anyone asks.
            </p>
            <Dispatch />
          </div>
          <div className="incident-path">
            <div>Image processing · Synthetic example</div>
            <ol>
              <li>
                <time>01:32</time>
                <h3>Thumbnails stop appearing.</h3>
                <p>
                  A scheduled check finds the image service inactive. Its local
                  health endpoint refuses connections.
                </p>
              </li>
              <li>
                <time>01:34</time>
                <h3>On-call gets a next step.</h3>
                <p>
                  The journal shows a storage timeout just before the exit. The
                  dependency responds again. A configured notification brings
                  the finding and a proposed restart to the team.
                </p>
              </li>
              <li>
                <time>01:40</time>
                <h3>Check that work resumes.</h3>
                <p>
                  With execution enabled, Sentrune can restart the service on
                  that host after human approval, then check its health
                  independently. Confirm new thumbnails arrive before closing
                  the incident.
                </p>
              </li>
            </ol>
            <a className="feature-link" href="/proactive-operations/">
              Explore proactive operations <ArrowRight />
            </a>
          </div>
        </section>
      </div>
      <section className="section everyday" id="everyday">
        <div className="kicker">Everyday engineering</div>
        <h2>Questions worth asking before a change.</h2>
        <div className="everyday-list">
          {questions.map(({ topic, question, answer, link, href }) => (
            <div key={topic}>
              <div>
                <span>{topic}</span>
                <h3>{question}</h3>
              </div>
              <p>{answer}</p>
              <a className="feature-link" href={href}>
                {link} <ArrowUpRight />
              </a>
            </div>
          ))}
        </div>
      </section>
      <div className="band">
        <section className="section shared-shift">
          <div className="team shift-specialists" aria-hidden="true">
            <Specialist type={2} />
            <Specialist type={3} />
            <Specialist type={0} />
          </div>
          <div>
            <div className="kicker">A guided pilot</div>
            <h2>Start with one service your team owns.</h2>
            <p className="feature-lead">
              Give SREs and application engineers a common incident history so
              neither team has to start over. Without a dedicated SRE team, use
              your runbooks to show the developer on call what to check and when
              to escalate.
            </p>
            <div className="actions">
              <AccessButton />
              <a className="feature-link" href="/security/">
                Review access controls <ArrowRight />
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
