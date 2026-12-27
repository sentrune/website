import { ArrowRight, BellRing, MessagesSquare } from 'lucide-react';
import { FeatureTitle } from '../feature';
import { AccessButton } from '../site';
import Ecosystem from './ecosystem';
import { pageMetadata } from '../metadata';
import { Correlation, Trace } from './signals';
import './integrations.css';

export const metadata = pageMetadata(
  '/integrations/',
  'AI SRE Integrations for Metrics, Logs & Traces | Sentrune',
  'Connect Prometheus, Grafana, Loki and Tempo to Sentrune. Follow an Alertmanager incident across metrics, logs and OpenTelemetry traces with AI Engineer.',
);

export default function IntegrationsPage() {
  return (
    <>
      <section className="section signal-lead" id="correlation">
        <div className="cap-heading">
          <FeatureTitle label="Integrations & observability">
            One incident. Every signal
          </FeatureTitle>
          <p className="feature-lead">
            Sentrune connects your{' '}
            <a className="guide-link" href="/docs/integrations/">observability tools</a>{' '}
            to the hosts, databases
            and queues behind each request. See how AI Engineer investigates a
            latency alert across metrics, logs and traces.
          </p>
        </div>
        <Correlation />
      </section>
      <Ecosystem />
      <div id="traces">
        <section className="section cap-pair trace-story">
          <div>
            <div className="kicker">OpenTelemetry & Tempo</div>
            <h2>Inside one slow request.</h2>
            <p className="feature-lead">
              What looks like a slow query can be a long wait for a connection.
              Compare two checkout traces to see where the extra time went.
            </p>
            <p>
              Instrumented services can send OpenTelemetry traces to Edge over
              OTLP. With Tempo connected, AI Engineer can inspect individual
              spans alongside the application’s logs.
            </p>
            <a
              className="feature-link cap-link"
              href="/applications/#databases"
            >
              Check database pressure <ArrowRight />
            </a>
          </div>
          <Trace />
        </section>
      </div>
      <div className="band">
        <section className="section signal-routing">
          <div>
            <div className="kicker">From alert to investigation</div>
            <h2>Give the next person on call a place to start.</h2>
            <p className="feature-lead">
              Sentrune monitors configured signals continuously. An eligible
              incident can start a background investigation under your workspace
              policy and budget.
            </p>
            <div className="actions">
              <AccessButton />
              <a
                className="feature-link"
                href="/proactive-operations/#notifications"
              >
                Preview a notification <ArrowRight />
              </a>
            </div>
          </div>
          <div className="signal-stops">
            <div>
              <BellRing />
              <h3>Catch the change</h3>
              <p>
                Evaluate alert rules against connected Prometheus metrics or
                receive firing alerts through an authenticated Alertmanager
                webhook.
              </p>
            </div>
            <div>
              <span className="tech grafana" aria-hidden="true" />
              <h3>Check the original evidence</h3>
              <p>
                If disk space drops, compare log growth in Loki with the host’s
                free space in Grafana. Check rotation before approving any
                cleanup.
              </p>
            </div>
            <div>
              <MessagesSquare />
              <h3>Share the next step</h3>
              <p>
                Send findings and a proposed response via Slack, Telegram,
                Feishu/Lark, DingTalk, WeCom or a webhook. Configure and test
                outbound delivery during your pilot.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
