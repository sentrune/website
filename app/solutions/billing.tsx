'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Finding } from '../capabilities';

const samples = [
  {
    label: 'Before migration',
    pending: 2,
    blocked: 0,
    sent: 86,
    finding: 'Invoices are flowing',
    advice:
      'The billing workers are running and no PostgreSQL sessions are waiting on locks. Keep these readings as a baseline.',
  },
  {
    label: 'During migration',
    pending: 348,
    blocked: 6,
    sent: 0,
    finding: 'A migration holds the invoices table',
    advice:
      'All six workers are waiting on the same PostgreSQL lock. Check migration progress with its owner before restarting workers or requesting a cancellation.',
  },
  {
    label: 'After migration',
    pending: 72,
    blocked: 0,
    sent: 118,
    finding: 'Processing has resumed',
    advice:
      'The migration finished and the lock cleared. The queue is shrinking. Confirm delivery with the billing team before closing the incident.',
  },
];

function Invoice({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0H49L64 15V82H0Z" fill="var(--paper)" />
      <path d="M49 0V15H64" fill="var(--edge)" />
      <path d="M10 15H30" stroke="var(--brand)" strokeWidth="5" />
      <path d="M10 30H54M10 38H54M10 46H38M10 59H54M33 68H54" strokeWidth="2" />
    </g>
  );
}

function Cog({
  x,
  y,
  scale,
  turn,
}: {
  x: number;
  y: number;
  scale: number;
  turn: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="billing-cog" style={{ transform: `rotate(${turn}deg)` }}>
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M-11 -48L-9 -64H9L11 -48Z"
            transform={`rotate(${i * 30})`}
            fill="var(--edge)"
          />
        ))}
        <circle r="51" fill="var(--paper)" />
        <circle r="41" fill="var(--edge)" />
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d="M-5 -39H5V-14H-5Z"
            transform={`rotate(${i * 60})`}
            fill="var(--paper)"
          />
        ))}
        <circle r="17" fill="var(--signal)" />
        <circle r="8" fill="var(--paper)" />
        <path d="M-5 0H5" strokeWidth="3" />
      </g>
    </g>
  );
}

function BillingLine({ index }: { index: number }) {
  const waiting = index === 1;
  return (
    <svg
      className="cap-ink billing-line"
      viewBox="0 0 1100 272"
      aria-hidden="true"
      strokeWidth="1.8"
    >
      <defs>
        <pattern
          id="billing-lines"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 7L7 0" opacity=".4" />
        </pattern>
        <pattern
          id="billing-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="10" cy="10" r="1.1" fill="var(--ink)" stroke="none" />
        </pattern>
      </defs>
      <rect
        x="6"
        y="26"
        width="1088"
        height="218"
        rx="92"
        fill="url(#billing-grid)"
        opacity=".32"
        stroke="none"
      />
      <path d="M8 253H1092M30 260H308M756 260H1050" opacity=".7" />
      <path d="M169 199H960V224H169Z" fill="var(--paper)" />
      {Array.from({ length: 35 }, (_, i) => (
        <g key={i} transform={`translate(${169 + i * 23} 211)`}>
          <circle r="9" fill="var(--edge)" />
          <circle r="3" fill="var(--paper)" />
        </g>
      ))}
      <g transform="translate(60 20)">
        <rect x="46" y="1" width="130" height="132" rx="6" fill="var(--edge)" />
        <path d="M55 102V9H167V102" fill="var(--paper)" />
        <path d="M70 26H112" stroke="var(--signal)" strokeWidth="8" />
        <path d="M70 45H150M70 54H150M70 63H108" strokeWidth="3" />
        <path d="M16 81H201L224 132V222H0V132Z" fill="var(--edge)" />
        <path d="M30 81H186L199 116H15Z" fill="var(--paper)" />
        <path d="M38 91H174M35 98H177M32 105H180" />
        <rect
          x="0"
          y="124"
          width="224"
          height="105"
          rx="11"
          fill="var(--paper)"
        />
        <rect x="18" y="143" width="115" height="24" rx="5" fill="#272725" />
        <path d="M28 155H81" stroke="var(--signal)" strokeWidth="4" />
        <circle cx="194" cy="154" r="10" fill="var(--signal)" />
        <circle cx="164" cy="154" r="5" fill="var(--edge)" />
        <path d="M16 185H208V211H16Z" fill="url(#billing-lines)" />
        <path d="M23 196H198" strokeWidth="6" />
        <path d="M41 196H181L197 228H23Z" fill="var(--paper)" />
        <path d="M49 205H134M45 214H153" />
      </g>
      {Array.from({ length: waiting ? 5 : 1 }, (_, i) => (
        <Invoice key={i} x={307 + i * 21} y={114 - i * 3} />
      ))}
      <g transform="translate(480 0)">
        <path d="M-14 198V87L35 39H119L167 87V198Z" fill="var(--edge)" />
        <path d="M2 198V94L42 54H112L152 94V198Z" fill="url(#billing-lines)" />
        <rect
          x="-22"
          y="184"
          width="197"
          height="15"
          rx="4"
          fill="var(--paper)"
        />
        <Cog x={38} y={124} scale={0.88} turn={index * 74} />
        <Cog x={116} y={86} scale={0.64} turn={12 - index * 102} />
        <path d="M-8 224V251H17V224M132 224V251H157V224" fill="var(--edge)" />
      </g>
      <g transform="translate(752 132)">
        <path
          d="M-78 0H75"
          stroke="var(--brand)"
          strokeWidth="3"
          strokeDasharray="5 6"
        />
        <path d="M63 -11L76 0 63 11" stroke="var(--brand)" strokeWidth="3" />
        <g
          className="billing-gate"
          style={{ transform: waiting ? 'none' : 'rotate(-72deg)' }}
        >
          <rect
            x="-8"
            y="-42"
            width="16"
            height="113"
            rx="5"
            fill="var(--paper)"
          />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={`M-8 ${-30 + 16 * i}l16 -8v8l-16 8Z`}
              stroke="none"
              fill="var(--signal)"
            />
          ))}
        </g>
        <circle cy="62" r="14" fill="var(--paper)" />
        <circle cy="62" r="6" fill="var(--signal)" />
      </g>
      <g transform="translate(937 61)">
        {[138, 92, 46, 0].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path
              d="M-88 0V34A88 20 0 0 0 88 34V0"
              fill={waiting && y === 46 ? 'var(--signal)' : 'var(--paper)'}
            />
            <path
              d="M-88 0V34A88 20 0 0 0 -35 52V14Z"
              fill="url(#billing-lines)"
              stroke="none"
            />
            <ellipse rx="88" ry="21" fill="var(--edge)" />
            <ellipse rx="75" ry="15" fill="var(--paper)" />
            <path d="M35 34l23-4" strokeWidth="4" />
            <circle cx="66" cy="27" r="3" fill="var(--signal)" />
          </g>
        ))}
        {waiting && (
          <g transform="translate(78 96) rotate(10)">
            <path d="M-20 0V-20a20 20 0 0 1 40 0V0" strokeWidth="12" />
            <path
              d="M-20 0V-20a20 20 0 0 1 40 0V0"
              stroke="var(--edge)"
              strokeWidth="8"
            />
            <rect
              x="-34"
              y="-8"
              width="68"
              height="56"
              rx="8"
              fill="var(--signal)"
              stroke="var(--wire-edge)"
            />
            <path d="M-3 20a7 7 0 1 1 6 0l3 13H-6Z" fill="var(--paper)" />
          </g>
        )}
      </g>
    </svg>
  );
}

export default function Billing() {
  const [index, setIndex] = useState(1);
  const sample = samples[index];
  return (
    <div className="billing-demo">
      <BillingLine index={index} />
      <div className="billing-stats">
        <div>
          <b>{sample.pending}</b> Invoices queued
        </div>
        <div>
          <b>{sample.sent}/min</b> Invoices processed
        </div>
        <div>
          <b>{sample.blocked}</b> Blocked sessions
        </div>
      </div>
      <div role="group" className="cap-tabs" aria-label="Billing investigation">
        {samples.map(({ label }, i) => (
          <button
            key={label}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="billing-result">
        <div role="status">
          <Finding key={index} type={0} label={sample.finding}>
            {sample.advice}
          </Finding>
        </div>
        <a href="/applications/#databases" className="feature-link">
          Explore database checks <ArrowRight />
        </a>
      </div>
    </div>
  );
}
