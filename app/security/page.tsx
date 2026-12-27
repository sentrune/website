import {
  ArrowDown,
  ArrowRight,
  Building2,
  Fingerprint,
  LockKeyhole,
  KeyRound,
  ExternalLink,
  Cpu,
} from 'lucide-react';
import { FeatureTitle } from '../feature';
import { pageMetadata } from '../metadata';
import { AccessButton } from '../site';
import Approval from './approval';
import EvidencePath from './evidence';
import ScopeLock from './lock';
import './security.css';

export const metadata = pageMetadata(
  '/security/',
  'Security & Governance | Sentrune AI SRE',
  'Review outbound Linux connectivity, workspace isolation, data sharing with external AI providers and human approvals for operational changes in Sentrune.',
);

export default function SecurityPage() {
  return (
    <>
      <section className="section trust-intro">
        <div>
          <FeatureTitle label="Security & governance">
            Your servers.
            <br /> Your rules
          </FeatureTitle>
          <p className="feature-lead">
            Your team owns the Linux infrastructure and controls the workloads.
            Install Sentrune Edge on the hosts you choose, then decide which
            evidence AI Engineer can use and which actions it can take.
          </p>
          <a className="feature-link" href="#data">
            See where your data goes <ArrowDown />
          </a>
        </div>
        <ScopeLock />
        <div className="trust-entry">
          <div>
            <h2>Edge connects out.</h2>
            <p>
              A short-lived, single-use token binds Edge to the host. Edge opens
              an authenticated outbound tunnel. Standard enrollment needs no
              inbound management port or SSH credentials.
            </p>
          </div>
          <div>
            <h2>You choose the tools.</h2>
            <p>
              Limit AI Engineer to read-only checks like service status and
              journal entries. SSH for predefined commands requires separate
              configuration. Interactive shells require privileged access.
            </p>
          </div>
        </div>
      </section>
      <div className="band">
        <section className="section cap-pair trust-data" id="data">
          <div>
            <div className="kicker">Operational data & external AI</div>
            <h2>Know what leaves the host.</h2>
            <p className="feature-lead">
              Edge sends configured evidence, such as service metrics and
              application logs, to your Sentrune workspace. Choose the sources
              for each workload before enabling collection.
            </p>
            <EvidencePath />
            <p className="data-caption">
              <a className="guide-link" href="/docs/security/#review-where-data-travels">External processing</a>{' '}
              depends on the AI tools you enable.
            </p>
          </div>
          <div>
            <h3>
              <ExternalLink /> What reaches an AI provider?
            </h3>
            <p>
              An external provider processes the prompts and evidence sent to
              its models outside your infrastructure. Review sensitive log
              content and the provider’s retention terms before connecting
              production sources.
            </p>
            <h3>
              <KeyRound /> How are credentials handled?
            </h3>
            <p>
              The enrollment secret appears once and expires. Configured
              database exporters use credentials managed on Edge. Review each
              connector’s access and credential requirements separately.
            </p>
            <h3>
              <Cpu /> Whose key, whose compute?
            </h3>
            <p>
              With BYOK, your Company supplies the provider key. With BYOW, you
              run the investigation worker on your own Linux infrastructure and
              keep its key there. Both options require pilot validation with
              your provider. External model calls still send data off-host.
            </p>
          </div>
        </section>
      </div>
      <section className="section cap-pair trust-team" id="workspaces">
        <div>
          <div className="kicker">Company & workspaces</div>
          <h2>Separate access by workspace.</h2>
          <p className="feature-lead">
            Your Company sets AI policy across workspaces. Sentrune uses
            verified membership to keep each customer’s data separate. Workspace
            roles determine who can see hosts, review incidents and approve
            changes.
          </p>
          <p>
            Choose which checks and background investigations to enable. Set
            daily investigation limits and per-job budgets. Consequential
            changes require human approval. Only low-risk operations explicitly
            allowed by policy can qualify for automatic authorization, subject
            to local checks on the host.
          </p>
        </div>
        <div className="workspace-proof">
          <div className="company-scope">
            <Building2 /> Company <span>Shared AI policy</span>
          </div>
          <div className="access-branches">
            <div>
              <Fingerprint />
              <h3>Staging</h3>
              <p>Workspace admin</p>
              <b>Manage members</b>
            </div>
            <div>
              <LockKeyhole />
              <h3>Production</h3>
              <p>Viewer</p>
              <b>Read-only access</b>
            </div>
          </div>
          <p>
            One engineer, two roles. Staging permissions stay in staging. A
            Company billing role alone grants no operational access.
          </p>
          <span className="demo-label">Illustrative workspace permissions</span>
        </div>
      </section>
      <div className="band">
        <section className="section cap-pair trust-approval" id="approvals">
          <div>
            <div className="kicker">Human authorization</div>
            <h2>One approval has a precise limit.</h2>
            <p className="feature-lead">
              AI Engineer can recommend a restart. A separate, authorized person
              must approve the exact action, target and maintenance window. A
              different host or a later window needs a new decision.
            </p>
            <p>
              Proposers can’t approve their own changes. Deployment requires two
              reviewers, and risk policy can require independent signers for
              destructive operations.
            </p>
            <a
              className="feature-link cap-link"
              href="/source-releases/#candidate"
            >
              Review a release candidate <ArrowRight />
            </a>
          </div>
          <Approval />
        </section>
      </div>
      <section className="section trust-record" id="verification">
        <div>
          <div className="kicker">Audit & recovery</div>
          <h2>Did the service recover?</h2>
          <p className="feature-lead">
            Follow the proposal, reviewer decision, tool execution and result in
            the audit records. After an approved restart, separate probes{' '}
            <a className="guide-link" href="/docs/recovery/#verify-recovery-independently">check the service repeatedly</a>.
          </p>
          <div className="actions">
            <AccessButton />
            <a className="feature-link" href="/proactive-operations/#response">
              Try a recovery check <ArrowRight />
            </a>
          </div>
        </div>
        <div className="probe-log">
          <div>
            search.service · api-02 <span>Synthetic data</span>
          </div>
          <svg viewBox="0 0 500 110" className="cap-ink" aria-hidden="true">
            <path d="M0 22H500M0 86H500" strokeDasharray="3 5" opacity=".6" />
            <path
              d="M0 86H60L64 74 71 95 80 86H142L160 22H277L295 86H393L412 22H500"
              stroke="var(--brand)"
              strokeWidth="3"
            />
            {[
              [70, 86],
              [217, 22],
              [345, 86],
              [460, 22],
            ].map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="6"
                fill="var(--paper)"
                stroke="var(--brand)"
                strokeWidth="3"
              />
            ))}
          </svg>
          <ol>
            <li>Restarted</li>
            <li>HTTP 200</li>
            <li>HTTP 503</li>
            <li>HTTP 200</li>
          </ol>
          <p>
            <b>Recovery unverified.</b> The restart succeeded, but the endpoint
            still fails intermittently. Keep the incident open.
          </p>
        </div>
      </section>
    </>
  );
}
