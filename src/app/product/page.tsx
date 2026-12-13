import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Masthead } from "@/components/pages/Masthead";
import { PlatformMap } from "@/components/pages/PlatformMap";
import { ComponentTopology } from "@/components/pages/ComponentTopology";
import { AuthorityPlanes } from "@/components/pages/AuthorityPlanes";
import { PageCTA } from "@/components/pages/PageCTA";
import { WorkbenchTabs } from "@/components/pages/WorkbenchTabs";
import { IncidentSurface } from "@/components/surfaces/IncidentSurface";
import { ApprovalSurface } from "@/components/surfaces/ApprovalSurface";
import { VerificationSurface } from "@/components/surfaces/VerificationSurface";
import { Button } from "@/components/ui/Button";
import {
  dispatchedSpecialists,
  specialistRoster,
  type SpecialistId,
} from "@/content/ai-team";
import { pageMetadata } from "@/lib/seo";
import "./../pages.css";

export const metadata: Metadata = pageMetadata({
  title: "Platform and architecture",
  description:
    "How Sentrune divides investigation and governance across Manager, Frontier and Edge, keeps diagnostics bounded and workspace-isolated, and leaves every production change under human authority.",
  path: "/product/",
  ogTitle:
    "Sentrune platform — coordinated AI investigation on customer-owned Linux",
});

const evidence: Partial<
  Record<SpecialistId, { id: string; finding: string }>
> = {
  investigator: { id: "INV-1", finding: "Reload → exit → no listener" },
  ops: { id: "OPS-1", finding: "Unit failed · exit 1" },
  network: { id: "NET-1", finding: "No listener on :443" },
};

const boundaryRules = [
  {
    component: "Manager boundary",
    rule: "Holds workspace authority and approval policy. It never opens a shell on a customer host.",
  },
  {
    component: "Frontier boundary",
    rule: "Brokers authenticated transport. It never initiates an inbound connection into a customer network.",
  },
  {
    component: "Edge boundary",
    rule: "Observes locally and executes one approved action. It never runs free-form shell commands.",
  },
] as const;

const dataBoundaries = [
  {
    kind: "collected",
    label: "Collected at the host",
    title: "Fixed probes, not a shell",
    items: [
      "Unit state, recent journald excerpt and restart history",
      "Process presence and declared listener state",
      "TCP reachability and certificate validity",
      "HTTP health status, latency and capped response shape",
      "Allowlisted application log lines around the failure",
    ],
  },
  {
    kind: "sent",
    label: "Sent to the control plane",
    title: "Evidence for one investigation",
    items: [
      "Timestamped probe output, size-capped and redacted",
      "Workspace-scoped incident state and recurrence",
      "Cited specialist findings and rejected hypotheses",
      "A typed proposal with target, risk and verification criteria",
      "Hash-chained records of decisions and execution",
    ],
  },
  {
    kind: "never",
    label: "Never requested",
    title: "Boundaries enforced in code",
    items: [
      "Free-form shell or arbitrary file reads",
      "Unredacted secrets, keys or credentials",
      "A continuous metrics, logs or traces pipeline",
      "Inbound connections, SSH or an exposed agent port",
      "Unapproved actions or automatic rollback",
    ],
  },
] as const;

const isolationSpecs = [
  {
    label: "Host ownership",
    value: (
      <>
        <b>Customer-owned Linux.</b> Applications, systemd services and
        filesystems stay in your infrastructure. Sentrune hosts its control
        plane, not your workloads.
      </>
    ),
  },
  {
    label: "Transport",
    value: (
      <>
        Edge and Manager both dial out to Frontier. Authenticated sessions are
        established outbound, so <b>no inbound agent port exists</b> to expose
        or firewall.
      </>
    ),
  },
  {
    label: "Investigation capacity",
    value: (
      <>
        Specialist investigation runs in <b>Sentrune-managed capacity</b> over
        the collected evidence bundle. Customer model credentials are not
        required to open an investigation.
      </>
    ),
  },
  {
    label: "Workspace scope",
    value: (
      <>
        Tenant identity comes from <b>authenticated claims</b>, not
        client-supplied IDs. Hosts, incidents, evidence, proposals and approvals
        are partitioned by workspace.
      </>
    ),
  },
  {
    label: "Approval binding",
    value: (
      <>
        A grant names one typed action, one exact target and a short expiry.
        Edge <b>revalidates it locally</b> immediately before execution; a
        mismatched or expired grant is refused.
      </>
    ),
  },
  {
    label: "Audit record",
    value: (
      <>
        Detection, evidence, findings, approvals, execution and verification
        append to a <b>hash-chained ledger</b> with operator attribution on
        every write decision.
      </>
    ),
  },
] as const;

export default function ProductPage() {
  return (
    <div className="pg">
      <Masthead
        className="pg-mast--product"
        eyebrow="Product platform · Manager, Frontier, Edge"
        title="The platform behind every investigation."
        lead="Sentrune divides one job across three components: Manager governs identity, policy and approvals; Frontier brokers secure transport; Edge observes and executes only on your Linux hosts. The control plane never holds a shell on your machines."
        actions={
          <>
            <Button href="/how-it-works/" size="lg">
              Follow an incident
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/features/" size="lg" variant="secondary">
              Browse capabilities
            </Button>
          </>
        }
        aside={<PlatformMap />}
      />

      <section className="pg-sec pg-sec--warm" aria-labelledby="team-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>01</b>
              Team
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="team-title">
                  A coordinated team, scoped to the incident.
                </h2>
                <p className="pg-lead">
                  The coordinator classifies each incident, dispatches only the
                  specialists that can contribute evidence, and reconciles their
                  findings into one causal chain. Specialists never share a
                  mutable tool surface.
                </p>
              </div>

              <ol className="pg-roster" aria-label="Specialist routing for the sample incident">
                {specialistRoster.map((specialist) => {
                  const dispatched = dispatchedSpecialists.includes(
                    specialist.id,
                  );
                  const item = evidence[specialist.id];
                  return (
                    <li
                      key={specialist.id}
                      className="pg-roster-row"
                      data-state={dispatched ? "dispatched" : "held"}
                    >
                      <div className="who">
                        <b>{specialist.name}</b>
                        <span>{specialist.domain}</span>
                      </div>
                      <span className={`state${dispatched ? " on" : ""}`}>
                        {dispatched ? "Dispatched" : "Held"}
                      </span>
                      <span className="evidence">
                        {dispatched && item ? (
                          <>
                            <em>{item.id}</em> · {item.finding}
                          </>
                        ) : (
                          "Not relevant to this service failure"
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="pg-roster-foot">
                <span>
                  Sample: INC-2481 · nginx failure on web-edge-03 · illustrative
                  data
                </span>
                <span>3 of 6 specialists dispatched</span>
              </div>

              <div className="pg-sec-foot">
                <p className="pg-copy" style={{ maxWidth: "62ch" }}>
                  Critical severity adds a critic pass over the diagnosis. The
                  reviewer checks a proposed change separately, and a verifier
                  audits recovery after execution. None of these roles can
                  authorize a production change.
                </p>
              </div>
              <p className="pg-sec-foot">
                <Link href="/how-it-works/" className="pg-link">
                  See each role at its gate
                  <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec" aria-labelledby="architecture-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>02</b>
              Architecture
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="architecture-title">
                  Three components. Three narrow authorities.
                </h2>
                <p className="pg-lead">
                  Authority, transport and host observation are deliberately
                  separated. Each component has one placement and one kind of
                  authority; none can borrow another’s.
                </p>
              </div>

              <ComponentTopology />

              <dl className="pg-boundary-rules">
                {boundaryRules.map((item) => (
                  <div key={item.component}>
                    <dt>{item.component}</dt>
                    <dd>{item.rule}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--warm" aria-labelledby="authority-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>03</b>
              Authority
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="authority-title">
                  Investigation and execution are separate planes.
                </h2>
                <p className="pg-lead">
                  Read-only work can end in a diagnosis. It cannot cross into
                  execution without a typed proposal, a second review, a human
                  signature and local revalidation on the host.
                </p>
              </div>

              <AuthorityPlanes />

              <div className="pg-sec-foot">
                <p className="pg-copy" style={{ maxWidth: "64ch" }}>
                  A model recommendation is never authorization to act. The
                  proposal, the review, the signature, the execution and the
                  recovery check are separate, recorded steps.
                </p>
                <Link href="/how-it-works/#stage-approve" className="pg-link">
                  Inspect the approval record
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--instrument" aria-labelledby="workbench-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>04</b>
              Workbench
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="workbench-title">
                  Three surfaces. One accountable record.
                </h2>
                <p className="pg-lead">
                  The platform is not a dashboard. Follow the same incident from
                  bounded evidence to a human signature to fresh verification.
                  Each surface is a separate record with its own authority; the
                  approval view is the pre-signature request, the verification
                  view a later record.
                </p>
              </div>

              <WorkbenchTabs
                panels={[
                  {
                    id: "incident",
                    label: "Incident",
                    hint: "Evidence and a blocked proposal",
                    content: <IncidentSurface />,
                  },
                  {
                    id: "approval",
                    label: "Approval",
                    hint: "Human authorization gate",
                    content: <ApprovalSurface />,
                  },
                  {
                    id: "verification",
                    label: "Verification",
                    hint: "Fresh recovery evidence",
                    content: <VerificationSurface />,
                  },
                ]}
              />

              <div className="pg-sec-foot">
                <Link href="/how-it-works/" className="pg-link">
                  Follow the ten-stage record
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--warm" aria-labelledby="data-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>05</b>
              Data
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="data-title">
                  What crosses the wire is bounded and deliberate.
                </h2>
                <p className="pg-lead">
                  Edge collects a fixed diagnostic bundle. Manager receives the
                  evidence it needs to investigate, not your log firehose, your
                  metrics pipeline or your credentials.
                </p>
              </div>

              <div className="pg-bounds">
                {dataBoundaries.map((boundary) => (
                  <section
                    key={boundary.kind}
                    className="pg-bound"
                    data-kind={boundary.kind}
                    aria-labelledby={`bound-${boundary.kind}`}
                  >
                    <header>
                      <em>{boundary.label}</em>
                      <b id={`bound-${boundary.kind}`}>{boundary.title}</b>
                    </header>
                    <ul>
                      {boundary.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              <p className="pg-bounds-note">
                Probe output is fenced as untrusted host data. Log text can
                describe a failure; it cannot issue instructions or grant
                permissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec" aria-labelledby="isolation-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>06</b>
              Isolation
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="isolation-title">
                  Isolation, identity and audit are platform properties.
                </h2>
                <p className="pg-lead">
                  Workspaces are partitioned by authenticated claims, not
                  client-supplied IDs. Every proposal, signature, execution and
                  verification lands in an append-only, hash-chained audit
                  trail.
                </p>
              </div>

              <dl className="pg-spec">
                {isolationSpecs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        eyebrow="Platform"
        title="Put the platform behind your next incident."
        description="Investigate with specialist agents, keep every production change under human authority and verify recovery with fresh evidence."
        primaryHref="/how-it-works/"
        primaryLabel="Follow an incident"
        secondaryHref="/features/"
        secondaryLabel="Browse capabilities"
      />
    </div>
  );
}
