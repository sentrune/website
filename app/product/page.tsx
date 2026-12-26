import { publisher, StructuredData } from '../structured-data';
import { origin } from '../metadata';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Radio,
  Server,
} from 'lucide-react';
import { FeatureTitle, Pilot } from '../feature';
import { pageMetadata } from '../metadata';
import ProductTour from './tour';
import Discovery from './discovery';
import Platform from './platform';
import './product.css';

export const metadata = pageMetadata(
  '/product/',
  'Sentrune Console — AI SRE Workspace for Linux',
  'Explore the Sentrune Console. See how AI Engineer connects Linux hosts, applications, database evidence, incidents and releases in one workspace.',
);

const teams = [
  [
    Server,
    'Platform teams',
    'Plan maintenance',
    'Check which services still depend on a host. See what needs to drain and who should review the change before a restart.',
    '/ai-engineer/#maintenance',
  ],
  [
    Radio,
    'On-call engineers',
    'Investigate a failed check',
    'Let a configured health check start an investigation. Review the evidence before authorizing a service change.',
    '/proactive-operations/#response',
  ],
  [
    CodeXml,
    'Application teams',
    'Review a repair',
    'Trace a regression to connected source and test a proposed patch in isolation. Release workflows require qualification and deployment needs separate approval.',
    '/source-releases/#repair',
  ],
] as const;

export default function ProductPage() {
  return (
    <>
      <StructuredData data={{
        '@type': 'SoftwareApplication', name: 'Sentrune',
        url: origin + '/product/', description: metadata.description,
        applicationCategory: 'DeveloperApplication', publisher,
      }} />
      <section className="product-lead section">
        <FeatureTitle label="Product overview">
          Your AI SRE
          <br /> workspace
        </FeatureTitle>
        <div>
          <p className="feature-lead">
            Connect your Linux servers to Sentrune. Ask about a service, have AI
            Engineer investigate a failed check, or review a proposed repair
            with your team in the Console.
          </p>
          <div className="product-links">
            <a className="feature-link" href="#platform">
              Explore the platform <ArrowDown />
            </a>
            <a className="feature-link" href="/ai-engineer/">
              Meet AI Engineer <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <ProductTour />
      <p className="demo-note">
        Interactive Console <span>·</span> All examples on this page use
        synthetic data.
      </p>
      <Platform />
      <Discovery />
      <section className="section solutions" id="solutions">
        <div className="kicker">Solutions by team</div>
        <h2>Where your team can start.</h2>
        <div>
          {teams.map(([Icon, team, title, body, href]) => (
            <a href={href} key={team}>
              <div>
                <Icon />
                {team}
              </div>
              <h3>
                {title} <ArrowUpRight />
              </h3>
              <p>{body}</p>
            </a>
          ))}
        </div>
      </section>
      <Pilot next="Explore solutions" href="/solutions/" />
    </>
  );
}
