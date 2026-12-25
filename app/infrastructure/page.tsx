import { ArrowRight, KeyRound, ShieldCheck, Terminal } from 'lucide-react';
import { Pilot } from '../feature';
import { pageMetadata } from '../metadata';
import { Enrollment, Fleet } from './host';
import './infrastructure.css';

export const metadata = pageMetadata(
  '/infrastructure/',
  'Linux Infrastructure & Service Discovery | Sentrune',
  'Connect your Linux servers through Sentrune Edge. Discover services, inspect processes and resource usage, and keep remote actions under your control.',
);

export default function InfrastructurePage() {
  return (
    <>
      <Enrollment />
      <Fleet />
      <section className="section cap-pair host-control">
        <div>
          <div className="kicker">Remote operations</div>
          <h2>You decide what can change.</h2>
          <p className="feature-lead">
            Your servers stay in your account, on your network. Give engineers
            access to the workspaces they need and keep each host’s operating
            policy in effect.
          </p>
          <a className="feature-link" href="/security/#approvals">
            See how approvals work <ArrowRight />
          </a>
        </div>
        <div>
          <div>
            <Terminal />
            <div>
              <h3>Start with a read-only check</h3>
              <p>
                Trace an outage with DNS, TCP and HTTP probes. For failed
                uploads, check whether the volume has run out of inodes
                despite having space left. Shell access is separate.
              </p>
            </div>
          </div>
          <div>
            <KeyRound />
            <div>
              <h3>Use SSH where configured</h3>
              <p>
                For specific operational workflows, an administrator can
                configure an SSH adapter to run predefined commands. Standard
                Edge enrollment needs no SSH credentials.
              </p>
            </div>
          </div>
          <div>
            <ShieldCheck />
            <div>
              <h3>Authorize a specific action</h3>
              <p>
                Review the service, host and time window before approving a
                restart. Check the result and verify service health
                independently.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Pilot next="Explore applications" href="/applications/" />
    </>
  );
}
