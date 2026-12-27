import { ArrowRight } from 'lucide-react';
import { FeatureTitle } from '../feature';
import { AccessButton } from '../site';
import { pageMetadata } from '../metadata';
import { Watch, Delivery, Response } from './watch';
import './operations.css';

export const metadata = pageMetadata(
  '/proactive-operations/',
  'Proactive Monitoring & AI Investigations for Linux | Sentrune',
  'Monitor configured Linux services continuously. See how Sentrune investigates eligible alerts, shares evidence and checks recovery after approved changes.',
);

export default function OperationsPage() {
  return (
    <>
      <section className="section shift">
        <div className="shift-intro">
          <FeatureTitle label="Proactive AI operations">
            Before anyone
            <br /> has to ask
          </FeatureTitle>
          <p className="feature-lead">
            Sentrune continuously monitors configured applications and services
            on Linux. <a className="guide-link" href="/docs/proactive-operations/#review-a-failed-check">Failed health checks</a>,
            bursts of matching errors and metric
            alerts can prompt AI Engineer to investigate and recommend a
            response.
          </p>
        </div>
        <Watch />
      </section>
      <div className="band" id="notifications">
        <section className="section cap-pair dispatch-story">
          <div>
            <div className="kicker">Investigation updates</div>
            <h2>Give on-call a head start.</h2>
            <p className="feature-lead">
              When a service stops responding, Sentrune can check the journal,
              test a dependency and send the evidence and a proposed next step
              to your team’s configured channel.
            </p>
            <p>
              Sentrune groups duplicate alerts into one incident. Open it in the
              Console to review the history, acknowledge the issue or request
              another investigation.
            </p>
            <a className="feature-link cap-link" href="/ai-engineer/#questions">
              Continue with AI Engineer <ArrowRight />
            </a>
          </div>
          <Delivery />
        </section>
      </div>
      <Response />
      <div className="band">
        <section className="section shift-handoff">
          <div>
            <div className="kicker">Scheduled reports</div>
            <h2>Hand over the night shift.</h2>
            <p className="feature-lead">
              Schedule a morning report of overnight changes and open issues.
              The next engineer can review the incident history, resolve what’s
              recovered and follow up on the rest.
            </p>
            <div className="actions">
              <AccessButton />
              <a href="/product/" className="feature-link">
                Explore the Console <ArrowRight />
              </a>
            </div>
          </div>
          <div className="handoff-note">
            <div>09:00 UTC · Synthetic example</div>
            <h3>Morning handoff</h3>
            <p>
              <b>Catalog</b> — Check the latest health probes before closing the
              incident.
            </p>
            <p>
              <b>Imports</b> — The file is missing an account ID. Ask the sender
              for a corrected copy.
            </p>
            <p>
              <b>Disk pressure</b> — Nginx logs grew by 8 GB. Review the
              disabled rotation timer before cleanup.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
