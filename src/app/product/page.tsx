import Link from "next/link";
import { ArrowDown, ArrowRight, Check, LockKeyhole } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { ProductWorkspace, SpecialistExplorer } from "@/platform/ProductExperience";
import { ProductDiscovery } from "@/platform/ProductDiscovery";
import "@/platform/product.css";
import "@/platform/product-refinement.css";

export const metadata = pageMetadata({
  title: "Product",
  description:
    "Explore Sentrune’s AI Engineer: Linux service discovery, evidence-led investigation, specialist coordination and human-approved changes in one workspace.",
  path: "/product/",
});

function PlatformRouteLink({
  outbound = false,
  label,
  detail,
}: {
  outbound?: boolean;
  label: string;
  detail: string;
}) {
  return (
    <div className="product-route-link" data-outbound={outbound ? "true" : undefined}>
      <span className="product-route-link-label">{label}</span>
      <svg viewBox="0 0 180 56" fill="none" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((line) => (
          <path
            key={line}
            d={`M178 ${18 + line * 4.5} C122 ${18 + line * 4.5} 102 ${26 + line * 4.5} 14 ${26 + line * 4.5}`}
            stroke="var(--diagram-rest)"
            strokeWidth="1"
            opacity={0.28 + line * 0.12}
          />
        ))}
        <path
          d="M174 28 C118 28 98 28 10 28"
          stroke={outbound ? "var(--diagram-selected)" : "var(--diagram-flow)"}
          strokeWidth="2"
          strokeDasharray={outbound ? "4 5" : undefined}
        />
        <path
          d="m22 20-12 8 12 8"
          stroke={outbound ? "var(--diagram-selected)" : "var(--diagram-flow)"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <small>{detail}</small>
    </div>
  );
}

function PlatformRoute() {
  return (
    <figure className="product-route" aria-label="Edge on customer-owned Linux infrastructure initiates the outbound connection through Frontier in Sentrune’s control plane. Manager coordinates evidence, policy and approvals.">
      <div className="product-route-ownership">
        <span>Sentrune control plane</span>
        <span>Your Linux infrastructure</span>
      </div>
      <div className="product-route-flow">
        <div className="product-route-node" data-zone="control">
          <span className="product-route-role">Control &amp; approvals</span>
          <strong>Manager</strong>
          <p>Identity, evidence,<br /> policy and approvals</p>
        </div>
        <PlatformRouteLink label="Authenticated routing" detail="Workspace-scoped" />
        <div className="product-route-node" data-zone="control">
          <span className="product-route-role">Tunnel broker</span>
          <strong>Frontier</strong>
          <p>Authenticated tunnel broker.<br /> No inbound host port.</p>
        </div>
        <PlatformRouteLink outbound label="Outbound TLS" detail="Initiated by Edge" />
        <div className="product-route-node" data-zone="customer">
          <span className="product-route-role">Host agent</span>
          <strong>Edge</strong>
          <p>Bounded diagnostics.<br /> Local policy enforcement.</p>
        </div>
      </div>
      <figcaption><span>Edge initiates the outbound connection.</span><span>Approval stays in Manager. Enforcement stays on the host.</span></figcaption>
    </figure>
  );
}

export default function ProductPage() {
  return (
    <div className="product-page">
      <section className="product-hero ink-field" aria-labelledby="product-title">
        <div className="wrap product-intro">
          <h1 id="product-title">Your infrastructure.<br />An AI Engineer on your side.</h1>
          <p>Understand what’s running, investigate what’s changed and decide what happens next. Sentrune connects your Linux services, operational evidence and human decisions in one workspace.</p>
          <div className="product-actions">
            <a href="#product-workspace" className="pill green">Explore the workspace <ArrowDown size={18} aria-hidden="true" /></a>
            <Link href="/docs/platform/ai-engineer/" className="inline">Read the AI Engineer guide <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
        <ProductWorkspace />
        <div className="wrap product-hero-note"><LockKeyhole size={16} aria-hidden="true" /><p>Autonomous investigation. Every change remains human-approved.</p></div>
      </section>

      <section className="wrap product-section product-coverage" aria-labelledby="coverage-title">
        <div className="product-section-heading">
          <h2 id="coverage-title">Start with what’s actually running.</h2>
          <p>Edge discovers applications, systemd services and listening ports on your Linux host. Connect the relevant checks and log sources. Investigate the service in context, from host availability to its HTTP response.</p>
        </div>
        <ProductDiscovery />
        <div className="product-coverage-notes">
          <div><strong>Discover the service</strong><p>Review the inventory before choosing what to monitor. This monitoring example requires a systemd unit, TCP port and local HTTP path. Discovering a background worker does not establish support for portless health checks.</p></div>
          <div><strong>Keep the signals distinct</strong><p>A connected host does not mean the application is healthy. Service, port and endpoint readings each answer a different question.</p></div>
          <div><strong>Follow the evidence</strong><p>Bring available bounded diagnostics, configured logs and change context into an investigation. Missing measurements stay unknown.</p></div>
        </div>
      </section>

      <SpecialistExplorer />

      <section className="product-section wrap product-boundaries" aria-labelledby="boundaries-title">
        <div className="product-section-heading">
          <h2 id="boundaries-title">Intelligence has a role.<br />Authority has a boundary.</h2>
          <p>A specialist, a model, an investigation worker and Edge serve different purposes. None can turn a recommendation into permission to change your infrastructure.</p>
        </div>
        <div className="product-boundary-ledger">
          <div><strong>Persona</strong><p>An instruction and tool profile for a specific job: investigate, challenge, review, verify or report.</p><span>Defines the role</span></div>
          <div><strong>Model</strong><p>Performs inference over the supplied context. Its output is a finding or recommendation, never authorization.</p><span>Reasons over evidence</span></div>
          <div><strong>Investigation worker</strong><p>Compute that leases a scoped investigation job with a target, limits and expiry. Worker support is in development; pilot investigations are team-managed.</p><span>Runs the scoped job</span></div>
          <div><strong>Edge</strong><p>The agent on your Linux host. Collects bounded diagnostics and checks local policy and authorization before a permitted change.</p><span>Enforces at the host</span></div>
        </div>
        <Link href="/docs/platform/architecture/" className="inline">Understand the execution boundary <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>

      <section className="ink-field product-architecture product-section" aria-labelledby="architecture-title">
        <div className="wrap">
          <div className="product-section-heading"><h2 id="architecture-title">Close to your services.<br />Clear about control.</h2><p>Manager coordinates the work. Frontier brokers authenticated communication. Edge connects outbound from a host you own and enforces the host-side boundary.</p></div>
          <PlatformRoute />
          <div className="product-architecture-links"><Link href="/docs/platform/architecture/" className="inline">Explore the architecture <ArrowRight size={18} aria-hidden="true" /></Link><Link href="/how-it-works/" className="inline">Follow an incident through recovery <ArrowRight size={18} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="wrap product-section product-governance" aria-labelledby="governance-title">
        <div className="product-governance-copy"><h2 id="governance-title">A shared workspace.<br />Explicit access.</h2><p>Keep hosts, investigations, approvals and operational history inside their workspace. Company membership does not automatically grant access to its workspaces.</p><Link href="/docs/admin/workspaces/" className="inline">Read about workspace access <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <div className="product-access-record" data-color-context="console">
          <div><strong>Company Account</strong><span>Membership and shared policy</span></div>
          <div className="product-workspace-grant"><LockKeyhole size={18} aria-hidden="true" /><span>Explicit workspace access</span></div>
          <div><strong>Operations workspace</strong><span>Hosts · Evidence · Approvals · Audit</span></div>
          <ul><li><Check size={16} aria-hidden="true" /> Workspace roles govern the work.</li><li><Check size={16} aria-hidden="true" /> Decisions stay connected to their evidence.</li><li><Check size={16} aria-hidden="true" /> Changes require human approval.</li></ul>
        </div>
      </section>

      <section className="product-end wrap"><h2>Bring a service.<br />Ask a real operational question.</h2><p>Explore Sentrune with our team in a guided pilot on a non-production Linux host.</p><Link href="/early-access/" className="pill green">Request a guided pilot <ArrowRight size={18} aria-hidden="true" /></Link></section>
    </div>
  );
}
