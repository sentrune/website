import { ArrowRight } from 'lucide-react';
import { FeatureTitle, Pilot } from '../feature';
import { pageMetadata } from '../metadata';
import { Workloads, DataServices, Environments } from './workloads';
import './applications.css';

export const metadata = pageMetadata(
  '/applications/',
  'AI Application Troubleshooting & Database Analysis | Sentrune',
  'Troubleshoot slow Linux applications with Sentrune AI Engineer. Compare worker backlogs, database performance and query waits with application logs and traces.',
);

export default function ApplicationsPage() {
  return (
    <>
      <section className="section app-lead" id="workloads">
        <div className="cap-heading">
          <FeatureTitle
            label="Application & database intelligence"
            punctuation="?"
          >
            Where did the time go
          </FeatureTitle>
          <p className="feature-lead">
            A healthy server can still serve a slow request. Sentrune follows
            the evidence across your application, its workers and the data
            services they depend on.
          </p>
        </div>
        <Workloads />
      </section>
      <DataServices />
      <section className="section error-story cap-pair" id="errors">
        <div className="error-strip">
          <div className="error-caption">
            order-worker <span className="synthetic">Synthetic data</span>
          </div>
          <div
            className="error-plot"
            aria-label="A burst of 34 connection errors in five minutes"
            role="img"
          >
            {[
              0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              0, 0, 0, 0, 0, 0, 0, 0, 2, 6, 12, 9, 5,
            ].map((n, i) => (
              <i key={i} style={{ height: `${4 + n * 8}%` }} />
            ))}
          </div>
          <div className="error-times">
            <span>08:30</span>
            <span>09:00</span>
            <span>09:05</span>
          </div>
          <h3>34 errors. One pattern.</h3>
          <p>
            Redis connection timeouts started when two Python workers restarted.
            The queue is growing again.
          </p>
          <div className="error-route">
            Grouped by error <ArrowRight /> Investigation queued
          </div>
        </div>
        <div>
          <div className="kicker">Application signals</div>
          <h2>Catch the pattern before the next ticket.</h2>
          <p className="feature-lead">
            Sentrune continuously checks configured file and journal logs for{' '}
            <a className="guide-link" href="/docs/applications/#investigate-repeated-failures">recurring errors</a>. A burst can trigger a background investigation and
            send findings and a suggested response to your team’s channel.
          </p>
          <p>
            Application error investigations produce recommendations for review.
            They don’t change code or restart services.
          </p>
          <a className="feature-link cap-link" href="/proactive-operations/">
            Follow a background investigation <ArrowRight />
          </a>
        </div>
      </section>
      <Environments />
      <Pilot
        next="Explore proactive operations"
        href="/proactive-operations/"
      />
    </>
  );
}
