import { ArrowDown, ArrowRight } from 'lucide-react';
import { FeatureTitle, Pilot } from '../feature';
import { pageMetadata } from '../metadata';
import Specialists from './specialists';
import { Questions, ServiceCheck } from './examples';
import Maintenance from './maintenance';
import './engineer.css';

export const metadata = pageMetadata(
  '/ai-engineer/',
  'AI Engineer for Linux Troubleshooting | Sentrune',
  'Use AI-assisted root cause analysis to investigate Linux service failures. Compare logs, traces and recent changes, then review likely causes and proposed fixes.',
);

export default function EngineerPage() {
  return (
    <>
      <section className="section engineer-lead team">
        <div>
          <FeatureTitle label="AI Engineer">
            Ask your
            <br /> infrastructure
          </FeatureTitle>
          <p className="feature-lead">
            What changed overnight? Why are orders stuck? Sentrune brings in
            specialists to check your Linux hosts, application logs and
            connected databases, then shows you what it found.
          </p>
          <div className="actions">
            <a className="btn primary" href="#questions">
              Try a question <ArrowDown />
            </a>
            <a className="feature-link" href="#proactive">
              Proactive checks <ArrowRight />
            </a>
          </div>
        </div>
        <Specialists />
      </section>
      <Questions />
      <Maintenance />
      <section className="section proactive" id="proactive">
        <div>
          <div className="kicker">Proactive investigations</div>
          <h2>Start before the first question.</h2>
          <p className="feature-lead">
            A failed check on a Linux service or its health endpoint can open an
            incident and start an investigation within your workspace’s policies
            and limits.
          </p>
          <p>
            Pick up the findings in a conversation.{' '}
            <a className="guide-link" href="/docs/ai-engineer/#ask-a-follow-up">Ask a follow-up</a>,
            inspect the evidence and decide whether to act. Consequential changes need human
            authorization. Where execution is enabled, Sentrune records the
            action and checks for recovery separately.
          </p>
          <a className="feature-link" href="/proactive-operations/">
            Explore proactive operations <ArrowRight />
          </a>
        </div>
        <ServiceCheck />
      </section>
      <Pilot next="Explore the Console" href="/product/" />
    </>
  );
}
