import { Specialist } from '../art';

function Manual({ open }: { open: boolean }) {
  return (
    <g transform="translate(167 237) rotate(7)">
      <path
        d="M-97 10L-2 26 92 5 109 97 9 121 -110 104Z"
        fill="var(--art-shadow)"
        stroke="none"
      />
      <path
        d="M-95 0L0 14 96 0 111 90 2 111 -110 90Z"
        fill="var(--signal)"
        stroke="var(--wire-edge)"
      />
      <path d="M-95 0L0 14 96 0 105 84 1 104 -104 84Z" fill="var(--edge)" />
      <path
        d="M-91 -6Q-31 -6 0 13Q38 -6 90 -6L102 77Q37 77 0 98Q-36 77 -101 77Z"
        fill="var(--paper)"
      />
      <path d="M0 13V98M-102 80Q-48 81 -6 99M6 99Q53 80 102 80" />
      <path d="M58 -3V32l8-9 8 6V-5Z" fill="var(--signal)" />
      <path d="M-74 12l47 8M-76 19l25 4" strokeWidth="4" />
      <path
        d="M-82 48l70 12v12l-72-12Z"
        fill={open ? 'var(--signal)' : 'var(--edge)'}
        stroke="none"
      />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(0 ${i * 8})`}>
          <path d={`M${-76 - i} 31l${i === 5 ? 32 : 57} ${i === 5 ? 5 : 10}`} />
          <path d={`M19 42l${i === 5 ? 42 : 62} ${i === 5 ? -7 : -11}`} />
        </g>
      ))}
      <g
        className="desk-pen"
        style={{ transform: open ? 'translate(-38px, 18px)' : 'none' }}
      >
        <path d="M95 1L108 13 45 77 24 84 30 64Z" fill="var(--edge)" />
        <path d="M99 5L34 70 42 77 106 12" fill="var(--signal)" />
        <path d="M30 64L45 77M88 9l13 12M24 84l10-3-7-6Z" fill="var(--ink)" />
      </g>
    </g>
  );
}

function Terminal({ connected }: { connected: boolean }) {
  return (
    <g transform="translate(398 184) rotate(-5)">
      <path
        d="M-36 122H132L150 155H-8Z"
        fill="var(--art-shadow)"
        stroke="none"
      />
      <path d="M5 102H137L110 151H-32V142Z" fill="var(--edge)" />
      <path d="M4 100H139L111 143H-32Z" fill="var(--paper)" />
      <path
        d="M4 107l-17 20H111L125 107ZM39 131h37l-5 8H34Z"
        fill="var(--edge)"
      />
      <path d="M-2 114H118M-8 121H114" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${15 + i * 12} 107l-14 20`} />
      ))}
      <rect x="6" y="-5" width="146" height="110" rx="10" fill="var(--edge)" />
      <rect width="146" height="105" rx="10" fill="var(--paper)" />
      <rect x="8" y="9" width="130" height="84" rx="6" fill="#252524" />
      <circle cx="73" cy="5" r="1" />
      <path d="M20 22l7 6-7 6m13 0h10" stroke="var(--signal)" strokeWidth="3" />
      <path
        d="M19 46H122M19 54H91M19 62H102"
        stroke="#95958f"
        strokeWidth="3"
      />
      {connected ? (
        <text
          x="20"
          y="84"
          stroke="none"
          fill="#ff9265"
          fontSize="20"
          fontFamily="var(--mono)"
        >
          10:30
        </text>
      ) : (
        <path d="M20 80H34" stroke="var(--signal)" strokeWidth="4" />
      )}
      <circle
        cx="130"
        cy="99"
        r="3"
        fill={connected ? 'var(--positive)' : 'var(--edge)'}
      />
    </g>
  );
}

export default function Desk({
  book,
  lookup,
}: {
  book: boolean;
  lookup: boolean;
}) {
  return (
    <svg
      viewBox="0 0 620 400"
      className="cap-ink team studio-desk"
      aria-hidden="true"
      strokeWidth="1.5"
    >
      <defs>
        <pattern
          id="bench-lines"
          patternUnits="userSpaceOnUse"
          width="8"
          height="8"
        >
          <path d="M0 8L8 0" opacity=".28" />
        </pattern>
      </defs>
      <path
        d="M41 310L165 208H498L605 310 475 366H134Z"
        fill="url(#bench-lines)"
        stroke="none"
      />
      <path d="M24 312H600V330H24Z" fill="var(--edge)" />
      <path d="M8 310L90 213H535L616 310 522 350H96Z" fill="var(--paper)" />
      <path
        d="M8 310L96 350H522L616 310V328L522 368H96L8 328Z"
        fill="var(--edge)"
      />
      <path d="M96 350V368M522 350V368M270 358H350" strokeWidth="2" />
      <path
        d="M214 241V205Q214 162 262 162H343Q385 162 385 205V241Z"
        fill="var(--edge)"
      />
      <rect
        x="232"
        y="170"
        width="139"
        height="96"
        rx="24"
        fill="var(--paper)"
      />
      <path d="M266 213h70v30h-70Z" fill="var(--edge)" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${278 + i * 8} 221v14`} strokeWidth="3" />
      ))}
      <g transform="translate(177 0)">
        <Specialist type={2} width={248} />
      </g>
      <path
        d="M215 204Q176 185 148 229M385 207Q429 176 448 232"
        stroke="var(--ink)"
        strokeWidth="29"
      />
      <path
        d="M215 204Q176 185 148 229M385 207Q429 176 448 232"
        stroke="var(--edge)"
        strokeWidth="25"
      />
      <rect
        x="122"
        y="216"
        width="63"
        height="41"
        rx="18"
        fill="var(--paper)"
      />
      <path d="M138 229v19m13-19v19m13-19v19" />
      <path d="M340 245V281Q340 303 362 303H425" strokeWidth="7" />
      <path
        d="M340 245V281Q340 303 362 303H425"
        strokeWidth="4"
        stroke={lookup ? 'var(--signal)' : 'var(--paper)'}
      />
      <Manual open={book} />
      <Terminal connected={lookup} />
      {[
        [75, 159],
        [155, 73],
        [440, 62],
        [555, 138],
        [312, 319],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 6} ${y}h12m-6 -6v12`} />
      ))}
      <path
        d="M198 94l-20-10m25-6-12-16m218 28 17-15m-11 27 24-5"
        strokeWidth="3"
        stroke="var(--signal)"
        strokeLinecap="round"
      />
    </svg>
  );
}
