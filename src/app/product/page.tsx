import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity, ArrowDown, ArrowLeftRight, ArrowRight, AudioLines, Binary, Check,
  Cloud, Database, Fingerprint, GitBranch, HardDrive, Layers3, LockKeyhole,
  Network, Server, ShieldCheck, SquareTerminal, Workflow,
} from "lucide-react";
import { WorkbenchTabs } from "@/components/pages/WorkbenchTabs";
import { IncidentSurface } from "@/components/surfaces/IncidentSurface";
import { ApprovalSurface } from "@/components/surfaces/ApprovalSurface";
import { VerificationSurface } from "@/components/surfaces/VerificationSurface";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import "./product.css";

export const metadata: Metadata = pageMetadata({
  title: "Platform and architecture",
  description: "Explore the Sentrune workbench and the architecture behind it. Manager governs access, Frontier brokers secure transport, and Edge operates on customer-owned Linux hosts.",
  path: "/product/",
  ogTitle: "The Sentrune platform for customer-owned Linux",
});

const components = [
  {
    name: "Manager",
    role: "Control plane",
    description: "Coordinates investigations and keeps workspace identity, policy, approvals and audit in one place.",
    Icon: Layers3,
  },
  {
    name: "Frontier",
    role: "Transport broker",
    description: "Binds authenticated connections to the right workspace and host. Manager and Edge each initiate an outbound connection.",
    Icon: Network,
  },
  {
    name: "Edge",
    role: "Linux host agent",
    description: "Collects bounded diagnostics and locally checks the signed grant before executing a supported action.",
    Icon: SquareTerminal,
  },
] as const;

const scopes = [
  { label: "Evidence collection", items: ["Unit state and recent journal excerpts", "Declared listeners, TLS and HTTP health", "Allowlisted application log excerpts"], Icon: Server },
  { label: "Workspace record", items: ["Timestamped, capped and redacted evidence", "Specialist findings and cited hypotheses", "Proposal, approval and verification history"], Icon: Database },
] as const;

function ArchitectureMap() {
  return (
    <figure className="product-map">
      <div className="product-map-legend">
        <span><Cloud aria-hidden="true" /> Sentrune cloud</span>
        <span><Server aria-hidden="true" /> Your Linux infrastructure</span>
      </div>
      <div className="product-map-grid">
        {components.map(({ name, role, description, Icon }) => (
          <div className="product-map-node" data-node={name.toLowerCase()} key={name}>
            <div className="product-map-device" aria-hidden="true">
              <div className="product-map-device-face"><Icon /></div>
              <div className="product-map-device-rack"><i /><i /><i /></div>
            </div>
            <div className="product-map-node-copy">
              <span>{role}</span>
              <h2>{name}</h2>
              <p>{description}</p>
            </div>
          </div>
        ))}
        <div className="product-map-link product-map-link-out" aria-hidden="true"><ArrowRight /></div>
        <div className="product-map-link product-map-link-in" aria-hidden="true"><ArrowRight /></div>
      </div>
      <figcaption><LockKeyhole aria-hidden="true" /> Authenticated outbound transport. Application workloads stay on your hosts.</figcaption>
    </figure>
  );
}

function ProductWorkbench() {
  return (
    <section className="product-workbench" id="workbench" aria-labelledby="workbench-title">
      <div className="container-x">
        <div className="product-workbench-heading">
          <div>
            <p className="astra-label">Manager workbench</p>
            <h2 className="astra-title" id="workbench-title">One incident, three records.</h2>
          </div>
          <p className="astra-lead">Open the investigation, inspect a proposal awaiting approval, then compare the possible outcomes after an approved restart.</p>
        </div>
        <WorkbenchTabs
          label="Product workbench"
          queryKey="view"
          panels={[
            { id: "incident", label: "Incident", hint: "Evidence and diagnosis", icon: <Activity aria-hidden="true" />, content: <IncidentSurface /> },
            { id: "approval", label: "Approval", hint: "Human authorization", icon: <Fingerprint aria-hidden="true" />, content: <ApprovalSurface /> },
            {
              id: "verification", label: "Verification", hint: "Recovery and audit", icon: <ShieldCheck aria-hidden="true" />,
              content: (
                <WorkbenchTabs
                  label="Verification outcome"
                  queryKey="outcome"
                  variant="outcomes"
                  panels={[
                    { id: "verified", label: "Verified recovery", content: <VerificationSurface /> },
                    { id: "failed", label: "Failed check", content: <VerificationSurface state="failed" /> },
                  ]}
                />
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

export default function ProductPage() {
  return (
    <div className="product-page">
      <section className="product-hero" aria-labelledby="platform-title">
        <div className="container-x">
          <div className="product-hero-copy">
            <p className="astra-label">Platform architecture</p>
            <h1 className="astra-display" id="platform-title">A control plane for your Linux infrastructure.</h1>
            <p className="astra-lead">Sentrune brings evidence, decisions and recovery into one workspace. The cloud coordinates the work while Edge runs alongside the applications on your servers.</p>
            <div className="product-actions">
              <Button href="#workbench" size="lg">Open the workbench <ArrowDown size={17} aria-hidden="true" /></Button>
              <Button href="/how-it-works/" size="lg" variant="secondary">Follow an incident <ArrowRight size={17} aria-hidden="true" /></Button>
            </div>
          </div>
          <ArchitectureMap />
        </div>
      </section>

      <ProductWorkbench />

      <section className="product-routing container-x" aria-labelledby="routing-title">
        <div className="product-routing-copy">
          <p className="astra-label">Investigation architecture</p>
          <h2 id="routing-title" className="astra-title">The coordinator routes work by evidence.</h2>
          <p className="astra-lead">The AI coordinator selects the specialists relevant to the incident and reconciles their findings. When a critical diagnosis calls for scrutiny, a critic checks the reasoning against the evidence.</p>
          <Link href="/how-it-works/#stage-critique" className="product-link">See the evidence handoffs <ArrowRight aria-hidden="true" /></Link>
        </div>
        <figure className="product-routing-diagram">
          <div className="product-routing-coordinator"><Workflow aria-hidden="true" /> Coordinator</div>
          <div className="product-routing-branches" aria-hidden="true"><span /><span /><span /></div>
          <div className="product-routing-roles">
            <div><SquareTerminal aria-hidden="true" /> Incident investigation</div>
            <div><Activity aria-hidden="true" /> SRE &amp; observability</div>
            <div><Server aria-hidden="true" /> Operations &amp; services</div>
            <div><Binary aria-hidden="true" /> Compute</div>
            <div><Network aria-hidden="true" /> Network</div>
            <div><HardDrive aria-hidden="true" /> Disk &amp; storage</div>
          </div>
          <figcaption>Specialist domains available for conditional routing</figcaption>
        </figure>
      </section>

      <section className="product-data" aria-labelledby="data-title">
        <div className="container-x product-data-layout">
          <div className="product-data-intro">
            <p className="astra-label">Data boundaries</p>
            <h2 className="astra-title" id="data-title">A bounded evidence bundle.</h2>
            <p className="astra-lead">Edge collects the diagnostics relevant to an incident. Log excerpts and probe results are treated as untrusted evidence.</p>
            <p className="product-data-note"><LockKeyhole aria-hidden="true" /> Data collection excludes unrestricted shell access, arbitrary file reads and a continuous metrics, logs or traces pipeline.</p>
          </div>
          <div className="product-data-records">
            {scopes.map(({label, items, Icon}) => (
              <div className="product-data-scope" key={label}>
                <h3><Icon aria-hidden="true" />{label}</h3>
                <ul>{items.map(item => <li key={item}><Check aria-hidden="true" /> {item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-security container-x" aria-labelledby="authority-title">
        <div>
          <p className="astra-label">Platform safeguards</p>
          <h2 id="authority-title" className="astra-title">Authority is bound to the workspace.</h2>
          <Link href="/security/" className="product-link">Read the security model <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="product-safeguards">
          <article>
            <GitBranch aria-hidden="true" />
            <h3>Workspace isolation</h3>
            <p>Authenticated identity scopes hosts, incidents, evidence and approvals. A caller cannot choose its workspace by changing a resource ID.</p>
          </article>
          <article>
            <ArrowLeftRight aria-hidden="true" />
            <h3>Separate authority</h3>
            <p>Specialists work with read-only diagnostics. A separate reviewer checks the proposed action. An eligible human authorizes a typed action for a specific target and window.</p>
          </article>
          <article>
            <AudioLines aria-hidden="true" />
            <h3>Audit and verification</h3>
            <p>Manager records decisions and execution in the audit trail. An independent verifier gathers fresh evidence after execution and has read-only access.</p>
          </article>
        </div>
      </section>

      <section className="product-end container-x" aria-labelledby="product-next-title">
        <div>
          <p className="astra-label">See the workflow</p>
          <h2 className="astra-title" id="product-next-title">From the first signal to verified recovery.</h2>
          <div className="product-actions">
            <Button href="/how-it-works/" size="lg">Follow an incident <ArrowRight size={17} aria-hidden="true" /></Button>
            <Button href="/features/" size="lg" variant="secondary">Browse capabilities</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
