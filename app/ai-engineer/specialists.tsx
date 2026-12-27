import { Bus, Specialist } from '../art';

function Station({
  x,
  y,
  type,
  scale = 1,
}: {
  x: number;
  y: number;
  type: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-88 27L0 -17L88 27L0 71Z"
        fill="var(--art-shadow)"
        stroke="none"
      />
      <path d="M-82 0V23L0 64L82 23V0" fill="var(--paper)" />
      <path d="M0 41V64L82 23V0" fill="var(--edge)" />
      <path d="M-82 6L0 47L82 6V11L0 52L-82 11Z" fill="var(--signal)" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${9 + i * 4} ${50 - i * 2}v6`} />
      ))}
      <path d="M-72 21l22 11m5 2l5 2" strokeWidth="3" />
      <path d="M-82 0L0 -41L82 0L0 41Z" fill="var(--paper)" />
      <path d="M-72 0L0 -36L72 0L0 36Z" fill="var(--edge)" />
      <ellipse rx="41" ry="14" fill="var(--paper)" />
      <ellipse rx="32" ry="9" fill="var(--signal)" />
      <g transform="translate(-64 -107)">
        <Specialist type={type} width={128} />
      </g>
    </g>
  );
}

export default function Specialists() {
  return (
    <svg
      className="stations"
      viewBox="0 0 600 442"
      aria-hidden="true"
      fill="none"
      stroke="var(--ink)"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id="station-grid"
          width="64"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 16L32 0 64 16 32 32Z" strokeWidth=".6" />
          <circle cx="32" cy="0" r="1.5" fill="var(--ink)" />
        </pattern>
      </defs>
      <path
        d="M-30 180L300 15 630 180V286L300 451 -30 286Z"
        opacity=".24"
        stroke="none"
        fill="url(#station-grid)"
      />
      {[
        [90, 66],
        [185, 32],
        [464, 55],
        [536, 83],
        [171, 328],
        [446, 347],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-6 0H6M0 -6V6" />
          <path d="M0 9V48" strokeDasharray="2 4" />
          <circle cy="50" r="3" fill="var(--signal)" stroke="none" />
        </g>
      ))}
      <Bus d="M99 220L300 119 501 220" count={3} />
      <Station type={1} x={300} y={105} />
      <Bus d="M99 220L300 321 501 220" count={4} />
      <Station type={2} x={99} y={205} />
      <Station type={0} x={501} y={205} />
      <Station type={3} x={300} y={308} scale={1.6} />
    </svg>
  );
}
