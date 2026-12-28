'use client';

import { useState } from 'react';
import { CircleCheck, LockKeyhole, ShieldCheck } from 'lucide-react';
import { DemoResult } from '../capabilities';

const attempts = [
  {
    label: 'As approved',
    host: 'api-02',
    time: '02:15',
    outcome: 'Within scope',
    detail:
      'The action, host and time match. Edge still checks local policy before execution.',
  },
  {
    label: 'Different host',
    host: 'api-03',
    time: '02:15',
    outcome: 'Host outside scope',
    detail:
      'Approval for api-02 cannot authorize a restart on api-03. Request a separate review.',
  },
  {
    label: 'After expiry',
    host: 'api-02',
    time: '02:40',
    outcome: 'Window closed',
    detail:
      'The window ended at 02:30 UTC. The team must review a new proposal before a restart.',
  },
];

export default function Approval() {
  const [index, select] = useState(1);
  const attempt = attempts[index];
  return (
    <div className="scope-check sample-panel">
      <div className="sample-heading">
        <ShieldCheck /> Approved restart{' '}
        <span className="synthetic">Synthetic data</span>
      </div>
      <div className="scope-test">
        <dl>
          <div>
            <dt>Service</dt>
            <dd>search.service</dd>
          </div>
          <div>
            <dt>Host</dt>
            <dd>api-02</dd>
          </div>
          <div>
            <dt>Window</dt>
            <dd>02:00–02:30 UTC</dd>
          </div>
        </dl>
        <div
          className="cap-tabs"
          role="group"
          aria-label="Compare restart requests"
        >
          {attempts.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <DemoResult state={index}>
          <div>
            <code>
              Restart on {attempt.host} · {attempt.time} UTC
            </code>
            <b className={index === 0 ? 'in-scope' : ''}>
              {index === 0 ? <CircleCheck /> : <LockKeyhole />}{' '}
              {attempt.outcome}
            </b>
          </div>
          <p>{attempt.detail}</p>
        </DemoResult>
      </div>
    </div>
  );
}
