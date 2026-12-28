'use client';

import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CircleAlert,
  FileCode,
  GitCommitHorizontal,
  LockKeyhole,
  Package,
  RotateCcw,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { FeatureTitle } from '../feature';
import { DemoLabel, DemoResult, Finding } from '../capabilities';
import { Tech } from '../ui';

const commits = [
  {
    hash: '384c7be',
    name: 'Receipt copy',
    file: 'src/receipt.ts',
    before: 'Paid',
    after: 'Sent',
    title: 'The receipt comes later',
    detail:
      'This edit changes the confirmation message after payment. The trace shows the delay before the query starts. Keep looking.',
  },
  {
    hash: 'a81fe24',
    name: 'Pool limit',
    file: 'src/db.ts',
    before: 'max: 10',
    after: 'max: 25',
    title: 'Four replicas can now take all 100 slots',
    detail:
      'The limit rose from 10 to 25 per replica. Check that against the connection budget before changing PostgreSQL.',
  },
  {
    hash: '71cf428',
    name: 'Log format',
    file: 'src/log.ts',
    before: 'text',
    after: 'json',
    title: 'A change in how timeouts appear',
    detail:
      'The log format changed, but Tempo also recorded longer waits. The slowdown is visible independently of the log parser.',
  },
];

function SourceLens({ commit }: { commit: (typeof commits)[number] }) {
  return (
    <svg
      viewBox="0 0 560 352"
      className="cap-ink source-lens"
      aria-hidden="true"
      strokeWidth="1.4"
    >
      <defs>
        <pattern
          id="source-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.2" fill="var(--ink)" stroke="none" />
        </pattern>
      </defs>
      <rect
        x="4"
        y="16"
        width="548"
        height="310"
        fill="url(#source-grid)"
        opacity=".34"
        stroke="none"
      />
      <path d="M0 104H64Q82 104 82 122V240Q82 258 100 258H160M50 104C78 104 64 50 100 50H180M365 76H556M382 76C426 76 405 130 457 130H528" />
      {[
        [36, 104],
        [82, 169],
        [82, 218],
        [445, 76],
        [504, 130],
      ].map(([x, y], i) => (
        <g key={x + y} transform={`translate(${x} ${y})`}>
          <circle r="10" fill="var(--paper)" />
          <circle r="5" fill={i === 1 ? 'var(--signal)' : 'var(--edge)'} />
        </g>
      ))}
      <g transform="rotate(-7 256 165)">
        <path
          d="M146 42H355L399 86V326H146Z"
          fill="var(--art-shadow)"
          stroke="none"
        />
        <path d="M140 30H343L387 74V315H140Z" fill="var(--edge)" />
        <path d="M132 22H338L382 66V307H132Z" fill="var(--paper)" />
        <path d="M338 22V66H382M132 78H382M174 78V307" />
        <path
          d="M159 43l-9 8 9 8m23-16 9 8-9 8m-8-19-7 22"
          strokeWidth="3"
          stroke="var(--brand)"
        />
        <text
          x="207"
          y="57"
          fontFamily="var(--mono)"
          fontSize="16"
          fill="var(--text)"
          stroke="none"
        >
          {commit.file}
        </text>
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i} transform={`translate(151 ${97 + i * 19})`}>
            <path d="M0 0h7" strokeWidth="3" />
            <path
              d={`M${i % 4 === 0 ? 38 : 54} 0h${[118, 140, 65, 105, 76][i % 5]}`}
              stroke={i === 5 ? 'var(--signal)' : 'var(--edge)'}
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
      <g transform="translate(331 178)">
        <g transform="rotate(-47)">
          <rect x="-10" y="91" width="20" height="50" fill="var(--edge)" />
          <rect
            x="-19"
            y="120"
            width="38"
            height="107"
            rx="15"
            fill="var(--edge)"
          />
          <rect
            x="-19"
            y="128"
            width="38"
            height="88"
            rx="9"
            fill="var(--signal)"
            stroke="var(--wire-edge)"
          />
          <path
            d="M-11 137V205"
            stroke="#ffbc98"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              d={`M4 ${143 + 6 * i}h14`}
              stroke="var(--wire-edge)"
            />
          ))}
        </g>
        <circle cy="7" r="105" fill="var(--edge)" />
        <circle r="105" fill="var(--paper)" />
        <circle r="97" fill="var(--edge)" />
        <circle r="90" fill="var(--paper)" />
        <path
          d="M-72 -34A78 78 0 0 1-19-77"
          strokeWidth="6"
          stroke="var(--edge)"
          strokeLinecap="round"
        />
        <rect
          x="-74"
          y="3"
          width="148"
          height="37"
          rx="4"
          fill="var(--tint)"
          stroke="none"
        />
        <g
          key={commit.hash}
          className="lens-diff"
          fontFamily="var(--mono)"
          stroke="none"
          textAnchor="middle"
          fontSize="24"
          fontWeight="560"
        >
          <text y="-13" fill="var(--secondary)">
            − {commit.before}
          </text>
          <text y="29" fill="var(--brand-text)">
            + {commit.after}
          </text>
        </g>
      </g>
    </svg>
  );
}

export function History() {
  const [index, select] = useState(1);
  const commit = commits[index];
  return (
    <section className="section revision" id="history">
      <div>
        <FeatureTitle label="Source & releases" punctuation="?">
          What slowed
          <br /> checkout
        </FeatureTitle>
        <p className="feature-lead">
          A trace points to <code>POST /checkout</code>. With read-only access
          to a configured Git repository, AI Engineer can compare recent commits
          with the code behind that route.
        </p>
        <div className="revision-label">
          <Tech name="git" />
          checkout-api <span>/</span> v2.4.1
        </div>
        <div
          className="revision-list"
          role="group"
          aria-label="Inspect commit history"
        >
          {commits.map(({ hash, name }, i) => (
            <button
              key={hash}
              onClick={() => select(i)}
              aria-pressed={i === index}
            >
              <GitCommitHorizontal />
              <span>{name}</span>
              <code>{hash}</code>
            </button>
          ))}
        </div>
        <DemoLabel />
      </div>
      <div className="revision-evidence">
        <SourceLens commit={commit} />
        <div aria-live="polite">
          <Finding key={commit.hash} type={3} label={commit.title}>
            <code>{commit.file}</code> · {commit.detail}
            <span className="sr-only">
              {' '}
              Change: {commit.before} to {commit.after}.
            </span>
          </Finding>
        </div>
      </div>
      <div className="revision-foot">
        <p>
          With indexed source metadata, an HTTP route, PostgreSQL query, Redis
          command or Kubernetes image can point to a commit, file and line.
          Check that lead against logs and traces before drawing a conclusion.
        </p>
        <a href="#repair" className="feature-link">
          Review the pool repair <ArrowDown />
        </a>
      </div>
    </section>
  );
}

export function Repair() {
  const [count, setCount] = useState(4);
  const [checked, validate] = useState(false);
  const connections = count * 10;
  const passed = connections <= 80;
  return (
    <div className="sample-panel patch-test">
      <div className="sample-heading">
        <FileCode />
        src/db.ts<span className="synthetic">Synthetic data</span>
      </div>
      <div className="patch-lines">
        <div>
          Proposed patch <span>Review only</span>
        </div>
        <code>{'  const pool = new Pool({'}</code>
        <code>− max: 25,</code>
        <code>+ max: 10,</code>
        <code>{'  });'}</code>
      </div>
      <div className="patch-check">
        <div className="cap-tabs" role="group" aria-label="Replica count">
          {[4, 9].map((n) => (
            <button
              key={n}
              aria-pressed={count === n}
              onClick={() => {
                if (count !== n) {
                  setCount(n);
                  validate(false);
                }
              }}
            >
              {n} replicas
            </button>
          ))}
        </div>
        <DemoResult state={String(checked)}>
          {checked ? (
            <>
              <b className={passed ? 'within-limit' : 'over-limit'}>
                {passed ? <Check /> : <CircleAlert />}
                {passed ? 'Checks passed' : 'Over budget'}
              </b>
              <p>
                {connections} of 100 connections allocated.{' '}
                {passed
                  ? '60 remain for other services.'
                  : 'Only 10 remain. Lower the limit before scaling.'}
              </p>
            </>
          ) : (
            <p>Check the proposed limit against the 20 reserved connections.</p>
          )}
        </DemoResult>
        <button className="btn primary" onClick={() => validate(!checked)}>
          {checked ? 'Reset validation' : 'Simulate validation'}
          {checked ? <RotateCcw /> : <ArrowRight />}
        </button>
        <small>No Git writes or deployments.</small>
      </div>
    </div>
  );
}

export function Candidate() {
  const [approvals, set] = useState(0);
  return (
    <div className="release-pass">
      <div className="release-ticket">
        <div>
          <div className="release-id">
            <Package />
            v2.4.2-rc.1<span className="synthetic">Synthetic data</span>
          </div>
          <div className="release-target">
            <span>checkout-api</span>
            <i />
            <Server />
            web-01
          </div>
          <p>
            Revision <code>31db92c</code> · Digest <code>7e0a…54d1</code>
          </p>
          <p>Window 16:00–16:30 UTC · Expires 16:30 UTC</p>
        </div>
        <div>
          <div className="approval-marks" aria-hidden="true">
            {[1, 2].map((n) => (
              <span key={n} className={approvals >= n ? 'authorized' : ''}>
                {approvals >= n ? <ShieldCheck /> : n}
              </span>
            ))}
          </div>
          <DemoResult state={approvals}>
            <b>{approvals} of 2 approvals</b>
            <p>
              <LockKeyhole />
              {approvals === 2
                ? 'Dispatch disabled'
                : 'Deployment not authorized'}
            </p>
          </DemoResult>
          <button
            className="feature-link"
            onClick={() => set((approvals + 1) % 3)}
          >
            {
              [
                'Simulate first approval',
                'Simulate second approval',
                'Reset approvals',
              ][approvals]
            }
            {approvals === 2 ? <RotateCcw /> : <ArrowRight />}
          </button>
        </div>
      </div>
      <p>Separate example using an existing build. No package is sent.</p>
    </div>
  );
}
