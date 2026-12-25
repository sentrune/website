import { ArrowRight } from 'lucide-react';
import { FeatureTitle } from '../feature';
import { pageMetadata } from '../metadata';
import Investigation from './illustration';
import './about.css';

export const metadata = pageMetadata(
  '/about/',
  'About Sentrune | Autonomous AI Infrastructure Engineering',
  'Why we’re building Sentrune, an AI infrastructure engineer for teams running applications and services on their own Linux servers.',
);

export default function AboutPage() {
  return (
    <>
      <section className="section cap-heading about-intro">
        <FeatureTitle label="About Sentrune">
          An engineer for every service
        </FeatureTitle>
        <p className="feature-lead">
          We’re building an autonomous AI infrastructure engineer for teams that
          run applications and services on their own Linux servers.
        </p>
        <Investigation />
      </section>

      <div className="band">
        <section className="section about-story">
          <div>
            <div className="kicker">Why Sentrune exists</div>
            <h2>Six workers running. No invoices.</h2>
          </div>
          <div>
            <p>
              Imagine a billing queue that keeps growing. The servers look
              healthy. The application is running. Only when you look at the
              database do you see all six workers waiting on the same lock.
            </p>
            <p>
              We believe every engineer should be able to follow those clues,
              even when the person who built the service is asleep.
            </p>
            <p>
              That’s why we’re building Sentrune. It can bring application logs,
              host metrics and database activity together, show the evidence
              behind a likely cause and suggest what to check next.
            </p>
            <a className="feature-link" href="/solutions/#billing">
              Explore the billing example <ArrowRight />
            </a>
          </div>
        </section>
      </div>

      <section className="section about-principles">
        <div className="kicker">Our principles</div>
        <h2>What autonomy means to us.</h2>
        <div className="principles">
          <div>
            <h3>Keep control of your stack.</h3>
            <p>
              You own the infrastructure. You choose which hosts, services and
              tools to connect, and which actions your team can authorise.
            </p>
            <a className="feature-link" href="/infrastructure/">
              See how Edge connects <ArrowRight />
            </a>
          </div>
          <div>
            <h3>Look ahead.</h3>
            <p>
              Ask what depends on a host before maintenance. Sentrune can also
              monitor configured services continuously and start investigating
              eligible failures before anyone asks.
            </p>
            <a className="feature-link" href="/proactive-operations/">
              Explore proactive checks <ArrowRight />
            </a>
          </div>
          <div>
            <h3>Check the outcome.</h3>
            <p>
              Risky changes need human approval. Sentrune can check recovery
              independently after a change. For billing, the question is whether
              invoices are moving again.
            </p>
            <a className="feature-link" href="/security/#verification">
              See how verification works <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <section className="pilot-strip">
        <div className="section">
          <div>
            <h2>
              Start with one service<span>.</span>
            </h2>
            <p>
              Our guided pilots are invitation-only. We work with your team to
              choose one workload and a question worth answering. Email us a
              brief description without credentials or private logs.
            </p>
          </div>
          <a className="btn primary" href="mailto:hello@sentrune.com">
            hello@sentrune.com <ArrowRight />
          </a>
        </div>
      </section>
    </>
  );
}
