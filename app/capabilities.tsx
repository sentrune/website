import { Specialist } from './art';

export function Finding({
  type,
  label,
  children,
}: {
  type: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="team specialist-note">
      <Specialist type={type} />
      <div>
        <b>{label}</b>
        <p>{children}</p>
      </div>
    </div>
  );
}

// Animate only the changed result. Keep the live region and controls mounted.
export function DemoResult({
  state,
  children,
}: {
  state: React.Key;
  children: React.ReactNode;
}) {
  return (
    <div role="status">
      <div key={state} className="demo-result">{children}</div>
    </div>
  );
}

export function DemoLabel() {
  return (
    <span className="demo-label">
      Interactive demo <span>·</span> Synthetic data
    </span>
  );
}

export function Plinth({
  x,
  y,
  width = 180,
}: {
  x: number;
  y: number;
  width?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${width / 200})`}>
      <path
        d="M-105 22L0 -30 105 22 0 75Z"
        fill="var(--art-shadow)"
        stroke="none"
      />
      <path d="M-100 0V17L0 67L100 17V0" fill="var(--paper)" />
      <path d="M0 50V67L100 17V0" fill="var(--edge)" />
      <path d="M-100 0L0 -50 100 0 0 50Z" fill="var(--paper)" />
      <path d="M-88 0L0 -44 88 0 0 44Z" fill="var(--edge)" />
      <path d="M-90 14l25 12m5 2 6 3" stroke="var(--signal)" strokeWidth="4" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M${14 + i * 4} ${47 - i * 2}v8`} />
      ))}
    </g>
  );
}
