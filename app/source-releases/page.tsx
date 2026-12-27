import { ArrowRight } from 'lucide-react';
import { AccessButton } from '../site';
import Lifecycle from './lifecycle';
import { pageMetadata } from '../metadata';
import { History, Repair, Candidate } from './review';
import './source.css';

export const metadata = pageMetadata(
  '/source-releases/',
  'Git Investigation & Release Approvals | Sentrune',
  'Trace a service regression through read-only Git history. Review proposed repairs, test in isolation and approve qualified deployments separately.',
);

export default function SourcePage() {
  return (
    <>
      <History />
      <Lifecycle />
      <div id="repair">
        <section className="section cap-pair repair-story">
          <div>
            <div className="kicker">Review-only repair</div>
            <h2>Test the fix away from production.</h2>
            <p className="feature-lead">
              AI Engineer proposes restoring the previous pool limit. Your
              runbook reserves 20 of 100 database connections for other
              services. Would the patch still work if checkout scaled up?
            </p>
            <p>
              With four replicas, the new limit leaves 60 connections free. With
              nine, only 10 remain. Test both cases before your team decides
              whether to adopt the change in Git.
            </p>
            <a className="feature-link cap-link" href="/extensibility/">
              Bring in your runbooks <ArrowRight />
            </a>
          </div>
          <Repair />
        </section>
      </div>
      <section className="section release-story" id="candidate">
        <div className="cap-heading">
          <div className="kicker">Release candidates</div>
          <h2>Approve the exact package and destination.</h2>
          <p className="feature-lead">
            Approval alone leaves production untouched. Where deployment is
            enabled, Sentrune rechecks the{' '}
            <a className="guide-link" href="/docs/source-releases/#authorize-a-deployment">approved revision, package and
            time window</a> before sending the build to the specified Edge host.
          </p>
        </div>
        <Candidate />
      </section>
      <div className="band">
        <section className="section release-pilot">
          <div>
            <div className="kicker">GitHub & GitLab</div>
            <h2>Start with a release you know.</h2>
            <p className="feature-lead">
              Configured webhooks can receive push, tag and release events. In a
              guided pilot, trace a regression back to a revision and review a
              proposed fix. Git access stays read-only.
            </p>
          </div>
          <div className="actions">
            <AccessButton />
            <a className="feature-link" href="/integrations/">
              Explore connected evidence <ArrowRight />
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
