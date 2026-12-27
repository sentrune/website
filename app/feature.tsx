import { ArrowRight } from 'lucide-react';
import { AccessButton } from './site';
import './feature.css';

export function FeatureTitle({
  label,
  children,
  punctuation = '.',
}: {
  label: string;
  children: React.ReactNode;
  punctuation?: '.' | '?';
}) {
  return (
    <div className="feature-title">
      <div className="kicker">{label}</div>
      <h1>
        {children}
        <span>{punctuation}</span>
      </h1>
    </div>
  );
}

export function Pilot({ next, href }: { next: string; href: string }) {
  return (
    <section className="pilot-strip">
      <div className="section">
        <div>
          <h2>
            Bring a real question<span>.</span>
          </h2>
          <p>
            Explore one service on your Linux infrastructure in an
            invitation-only guided pilot. We’ll confirm which integrations and
            actions fit your environment.
          </p>
        </div>
        <div className="actions">
          <AccessButton />
          <a className="feature-link" href={href}>
            {next} <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
