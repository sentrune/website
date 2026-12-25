import {
  Activity,
  FileDiff,
  Package,
  ShieldCheck,
  HeartPulse,
} from 'lucide-react';

const stages = [
  {
    Icon: Activity,
    title: 'Trace the change',
    body: 'Compare commits, diffs and file contents. See who changed a line, then check whether the timing fits the incident.',
  },
  {
    Icon: FileDiff,
    title: 'Review a repair',
    body: 'AI Engineer proposes a patch. Run approved checks in isolation. Your team decides what to commit and publish.',
  },
  {
    Icon: Package,
    title: 'Build a candidate',
    body: 'A configured runner builds and tests the published revision in isolation. Builds require a public repository or a configured local fixture.',
  },
  {
    Icon: ShieldCheck,
    title: 'Approve deployment',
    body: 'Two reviewers approve one package, host and window. Dispatch is off by default and requires separate pilot qualification.',
  },
  {
    Icon: HeartPulse,
    title: 'Verify recovery',
    body: 'A receipt records execution. Repeated HTTP checks test recovery. By default, rollback needs fresh approval for the prior verified candidate.',
  },
];

export default function Lifecycle() {
  return (
    <div className="band" id="lifecycle">
      <section className="section release-journey">
        <div className="kicker">Engineering lifecycle</div>
        <h2>From a symptom to a verified release.</h2>
        <div className="release-track">
          <svg
            viewBox="0 0 1000 124"
            preserveAspectRatio="none"
            aria-hidden="true"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.5"
          >
            <path d="M0 38H1000" strokeDasharray="4 5" />
            <path
              d="M0 38H100Q150 38 171 63T240 88H700Q750 88 771 63T840 38H900"
              stroke="var(--brand)"
              strokeWidth="3"
            />
            <path d="M300 38V66M500 38V66M700 38V66" strokeDasharray="3 4" />
            {[42, 300, 500, 700, 958].map((x) => (
              <circle key={x} cx={x} cy="38" r="5" fill="var(--paper)" />
            ))}
            <path
              d="M194 74l6 9-11 2M392 82l9 6-9 6M592 82l9 6-9 6M789 40l11 3-7 9"
              stroke="var(--brand-text)"
              strokeWidth="2"
            />
          </svg>
          <ol>
            {stages.map(({ Icon, title, body }) => (
              <li key={title}>
                <span aria-hidden="true">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
