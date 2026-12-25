const keyShape =
  'M0 -70A70 70 0 1 0 68 25H90V35H119V18H138V46H162V26H184V39H211V18H232V57H254V23H288L313 0 288 -21H68A70 70 0 0 0 0 -70Z';
const ticks = Array.from({ length: 72 }, (_, i) => i);

export default function ScopeLock() {
  return (
    <svg
      className="cap-ink scope-lock"
      viewBox="0 0 620 430"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="lock-grid"
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="7" cy="7" r="1" fill="var(--ink)" stroke="none" />
        </pattern>
        <pattern
          id="lock-knurl"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 6L6 0" strokeWidth="1" />
        </pattern>
      </defs>
      <path
        d="M10 135H136V42H315V10H570V105H610V290H518V372H315V324H143V279H10Z"
        fill="url(#lock-grid)"
        stroke="none"
        opacity=".36"
      />
      <path
        d="M12 186H608M425 4V410M244 37 596 389M599 37 245 390"
        strokeDasharray="7 6"
        opacity=".4"
      />
      <g transform="translate(425 211)">
        <circle r="184" strokeDasharray="2 6" />
        <circle cy="11" r="160" fill="var(--art-shadow)" stroke="none" />
        <circle cx="7" cy="5" r="160" fill="var(--edge)" />
        <circle r="160" fill="var(--paper)" strokeWidth="2" />
        <circle r="149" fill="url(#lock-knurl)" />
        <circle r="141" fill="var(--paper)" />
        {ticks.map((i) => (
          <path
            key={i}
            transform={`rotate(${5 * i})`}
            d={i % 6 === 0 ? 'M0 -139V-120' : 'M0 -139V-132'}
            strokeWidth={i % 6 === 0 ? 2 : 1}
          />
        ))}
        <circle r="117" fill="var(--edge)" />
        <circle r="109" fill="var(--paper)" />
        {[45, 135, 225, 315].map((a) => (
          <g key={a} transform={`rotate(${a}) translate(0 -94)`}>
            <circle r="8" fill="var(--edge)" />
            <path d="M-5 0H5" strokeWidth="2.5" />
          </g>
        ))}
        <path
          d="M-18 -162H18L0 -136Z"
          fill="var(--signal)"
          stroke="var(--wire-edge)"
        />
        <path
          d="M0 -117A117 117 0 0 1 117 0"
          stroke="var(--signal)"
          strokeWidth="7"
        />
        <circle r="76" fill="var(--edge)" />
        <circle r="66" fill="var(--paper)" />
        <path d="M-14 -2a24 24 0 1 1 28 0l8 39h-44Z" fill="#252523" />
        <path
          d="M-6 -34a16 16 0 0 1 18 4"
          stroke="var(--ink)"
          strokeWidth="2.5"
        />
      </g>
      {/* Each cut in the key corresponds to one part of the authorization. */}
      <g transform="translate(95 204)">
        <path
          d={keyShape}
          transform="translate(1 8)"
          fill="var(--edge)"
          strokeWidth="2"
        />
        <path
          d={keyShape}
          fill="var(--signal)"
          stroke="var(--wire-edge)"
          strokeWidth="2"
        />
        <path
          d="M66 -11H280L294 0H66"
          fill="#ff996d"
          stroke="var(--wire-edge)"
        />
        <path d="M82 10H280" stroke="var(--wire-edge)" strokeWidth="2" />
        <circle r="57" stroke="var(--wire-edge)" />
        <circle r="46" fill="var(--paper)" stroke="var(--wire-edge)" />
        <circle r="37" fill="var(--canvas)" />
        <path
          d="M-49 -30A58 58 0 0 1 28 -51M75 -16H280"
          stroke="#ffd2b8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect
          x="71"
          y="-32"
          width="17"
          height="66"
          rx="5"
          fill="var(--paper)"
        />
        <path d="M76 -24V26M82 -24V26" />
      </g>
      {[
        { x: 199, y: 244, end: 117, label: 'Action' },
        { x: 246, y: 255, end: 222, label: 'Host' },
        { x: 338, y: 266, end: 327, label: 'Window' },
      ].map(({ x, y, end, label }) => (
        <g key={label}>
          <path d={`M${x} ${y}V292L${end} 346V373`} />
          <circle cx={x} cy={y} r="4" fill="var(--paper)" />
          <circle cx={end} cy="373" r="3" fill="var(--ink)" />
          <text
            x={end}
            y="403"
            textAnchor="middle"
            stroke="none"
            fontFamily="var(--mono)"
            fontSize="19"
            fill="var(--secondary)"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
