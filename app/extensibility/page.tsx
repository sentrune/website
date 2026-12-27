import { ArrowRight } from 'lucide-react';
import { FeatureTitle } from '../feature';
import { AccessButton } from '../site';
import Context from './context';
import { pageMetadata } from '../metadata';
import { Workbench, Assistants, QueueCheck } from './workbench';
import './extensibility.css';

export const metadata = pageMetadata(
  '/extensibility/',
  'Extensibility: MCP, Skills & Runbooks | Sentrune',
  'Connect MCP tools, Git-backed runbooks and Edge plugins to Sentrune AI Engineer. Configure scoped assistants, reusable skills and supported workflows.',
);

export default function ExtensibilityPage() {
  return (
    <>
      <section className="section extension-studio" id="workbench">
        <div className="studio-heading">
          <FeatureTitle label="Extensibility">
            Your team’s playbook
          </FeatureTitle>
          <p className="feature-lead">
            Give AI Engineer the{' '}
            <a className="guide-link" href="/docs/extensibility/">tools and runbooks</a>{' '}
            your team uses on call.
            Choose which checks assistants can run, reuse skills across shifts
            and keep operational decisions in your hands.
          </p>
        </div>
        <Workbench />
      </section>
      <Context />
      <div id="assistants">
        <section className="section cap-pair assistant-story">
          <div>
            <div className="kicker">Configurable assistants</div>
            <h2>Same incident. Different questions.</h2>
            <p className="feature-lead">
              Give the on-call assistant access to service logs. Let the
              database reviewer check for blocked queries. Each follows your
              instructions with the diagnostic tools you choose.
            </p>
            <p>
              Assistants stay within the operator’s permissions. Sentrune’s own
              MCP server also checks access on every tool call. Connecting a
              tool never grants approval to restart a service.
            </p>
            <a className="feature-link cap-link" href="/ai-engineer/#questions">
              Ask a specialist <ArrowRight />
            </a>
          </div>
          <Assistants />
        </section>
      </div>
      <div className="band" id="tools">
        <section className="section extension-scope">
          <div>
            <div className="kicker">Skills & workflows</div>
            <h2>Make the next check repeatable.</h2>
            <p className="feature-lead">
              Is the queue draining? Run the same check at the end of each
              maintenance window so the next shift knows what changed.
            </p>
            <p>
              <strong>Skills</strong> let the team reuse a check like comparing
              two queue readings. An administrator installs the signed skill
              from a supported package.
            </p>
            <p>
              <strong>Workflows</strong> connect supported steps and show the
              status of each run. Available steps and automatic triggers are
              limited. Consequential actions still need human authorization.
            </p>
          </div>
          <QueueCheck />
        </section>
      </div>
      <section className="section extension-pilot">
        <div>
          <h2>Bring your on-call playbook.</h2>
          <p>
            In a guided pilot, we’ll check which tools and procedures fit your
            environment.
          </p>
        </div>
        <div className="actions">
          <AccessButton />
          <a className="feature-link" href="/integrations/">
            Explore integrations <ArrowRight />
          </a>
        </div>
      </section>
    </>
  );
}
