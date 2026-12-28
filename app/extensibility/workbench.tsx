'use client';

import { useState } from 'react';
import { BookOpen, Check, Plug, Plus, RotateCcw, Play } from 'lucide-react';
import { DemoLabel, DemoResult, Finding } from '../capabilities';
import { Mark } from '../ui';
import Desk from './desk';

function advice(book: boolean, lookup: boolean) {
  if (book && lookup)
    return 'Maintenance ends at 10:30. Watch the queue until 10:45. If it’s still growing then, page Fulfillment before considering a restart.';
  if (book)
    return 'The runbook allows 15 minutes for the queue to drain after maintenance. Find the end time before paging Fulfillment.';
  if (lookup)
    return 'The carrier is in maintenance until 10:30. Watch for consumption to resume, then check your team’s escalation policy.';
  return 'Check the maintenance schedule before restarting the worker. The process is healthy, but the carrier is refusing requests.';
}

export function Workbench() {
  const [book, setBook] = useState(false);
  const [lookup, setLookup] = useState(false);
  return (
    <div className="studio-case">
      <Desk book={book} lookup={lookup} />
      <div>
        <div className="studio-caption">
          <span>10:22 UTC</span>
          <DemoLabel />
        </div>
        <h2>Should we restart the shipping worker?</h2>
        <p>
          An Edge plugin reports 620 waiting jobs. Add context to the
          investigation.
        </p>
        <div className="studio-options">
          <button aria-pressed={book} onClick={() => setBook(!book)}>
            <BookOpen />
            <span>
              Runbook{' '}
              <small>
                {book
                  ? 'Wait 15 min after maintenance'
                  : 'Shipping escalation policy'}
              </small>
            </span>
            {book ? <Check /> : <Plus />}
          </button>
          <button aria-pressed={lookup} onClick={() => setLookup(!lookup)}>
            <Plug />
            <span>
              MCP lookup{' '}
              <small>
                {lookup
                  ? 'Maintenance ends at 10:30'
                  : 'Carrier maintenance calendar'}
              </small>
            </span>
            {lookup ? <Check /> : <Plus />}
          </button>
        </div>
        <div className="studio-advice" aria-live="polite">
          <b>
            <Mark size={21} />
            AI Engineer recommends
          </b>
          <p key={`${book}-${lookup}`}>{advice(book, lookup)}</p>
        </div>
      </div>
    </div>
  );
}

const profiles = [
  {
    name: 'On-call engineer',
    type: 2,
    instruction: 'Check the worker before suggesting a restart.',
    tools: 'Service status · Journal · Queue depth',
    result:
      'The process is running. Carrier requests return HTTP 503. Check the provider’s maintenance window and watch the queue.',
  },
  {
    name: 'Database reviewer',
    type: 0,
    instruction: 'Check whether database pressure is slowing the worker.',
    tools: 'PostgreSQL sessions · Lock waits',
    result:
      'No blocked sessions and 42 connections free. Leave the pool settings alone and check the worker’s outbound requests.',
  },
];

export function Assistants() {
  const [index, select] = useState(0);
  const profile = profiles[index];
  return (
    <div className="assistant-example">
      <div
        className="cap-tabs"
        role="group"
        aria-label="Compare assistant instructions"
      >
        {profiles.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="sample-panel" aria-live="polite">
        <div className="sample-heading">
          Shipping backlog <span className="synthetic">Synthetic data</span>
        </div>
        <div key={profile.name}>
          <dl>
            <dt>Instructions</dt>
            <dd>{profile.instruction}</dd>
            <dt>Allowed tools</dt>
            <dd>{profile.tools}</dd>
          </dl>
          <Finding type={profile.type} label={profile.name}>
            {profile.result}
          </Finding>
        </div>
      </div>
      <p>
        These examples assume configured, read-only access to the listed
        sources.
      </p>
    </div>
  );
}

export function QueueCheck() {
  const [checked, run] = useState(false);
  return (
    <div className="queue-check">
      <div className="studio-caption">
        <span>shipping.jobs</span>
        <DemoLabel />
      </div>
      <svg
        className="cap-ink"
        viewBox="0 0 490 96"
        aria-hidden="true"
        strokeWidth="1.3"
      >
        <rect
          x="3"
          y="60"
          width="484"
          height="27"
          rx="13.5"
          fill="var(--edge)"
        />
        {Array.from({ length: 20 }, (_, i) => (
          <g key={i} transform={`translate(${17 + i * 24} 73.5)`}>
            <circle r="9" fill="var(--paper)" />
            <circle r="2" fill="var(--ink)" />
          </g>
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`translate(${9 + 48 * i} 17)`}>
            <g className={checked && i > 2 ? 'queue-cleared' : ''}>
              <rect width="40" height="40" rx="3" fill="var(--paper)" />
              <path
                d="M14 0H26V16L20 12 14 16Z"
                fill="var(--signal)"
                stroke="var(--wire-edge)"
              />
              <path d="M5 30H16M5 34H22" />
            </g>
          </g>
        ))}
      </svg>
      <DemoResult state={String(checked)}>
        <b>{checked ? '10:45 · 180 waiting' : '10:22 · 620 waiting'}</b>
        <p>
          {checked
            ? 'The backlog fell by 440 jobs. Keep monitoring until it clears.'
            : 'One reading tells us the size of the queue. Take another after maintenance.'}
        </p>
      </DemoResult>
      <button className="feature-link" onClick={() => run(!checked)}>
        {checked ? <RotateCcw /> : <Play />}
        {checked ? 'Reset check' : 'Run example skill'}
      </button>
    </div>
  );
}
