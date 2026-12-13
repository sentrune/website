import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Masthead } from "@/components/pages/Masthead";
import { StageLedger } from "@/components/pages/StageLedger";
import { PageCTA } from "@/components/pages/PageCTA";
import { ApprovalSurface } from "@/components/surfaces/ApprovalSurface";
import { VerificationSurface } from "@/components/surfaces/VerificationSurface";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import "./../pages.css";

export const metadata: Metadata = pageMetadata({
  title: "Incident workflow",
  description:
    "Follow one Linux service failure through ten recorded stages: bounded evidence, coordinator-led specialist investigation, critic and reviewer checks, human approval, restricted execution and independent verification.",
  path: "/how-it-works/",
  ogTitle: "How Sentrune works — from failed check to verified recovery",
});

const caseFacts = [
  ["Incident", "INC-2481"],
  ["Service", "nginx.service"],
  ["Host", "web-edge-03"],
  ["Severity", "Critical"],
  ["Detected", "14:32:08 UTC"],
  ["Verified", "14:36:14 UTC"],
] as const;

const chain = [
  "Monitor",
  "Investigate",
  "Remediate",
  "Govern",
  "Verify",
  "Operate",
] as const;

const roles = [
  {
    role: "Coordinator",
    scope: "Orchestration",
    may: "Classify the incident, dispatch only the specialists it needs and reconcile cited findings into one investigation.",
    mayNot:
      "Approve a change, execute an action or widen a specialist’s tool access.",
  },
  {
    role: "Specialists",
    scope: "Read-only evidence",
    may: "Run allowlisted diagnostic probes and return findings with evidence identifiers.",
    mayNot: "Mutate a host, share a mutable tool surface or authorize anything.",
  },
  {
    role: "Critic",
    scope: "Diagnosis audit",
    may: "Audit a critical-severity causal chain against the evidence already supplied and report gaps.",
    mayNot: "Fetch new host data or review a proposed production change.",
  },
  {
    role: "Reviewer",
    scope: "Change safety",
    may: "Check a proposal’s action, exact target, blast radius and rollback consequence before human approval.",
    mayNot: "Bypass the human gate or execute the change.",
  },
  {
    role: "Human approver",
    scope: "Authorization",
    may: "Review the evidence and sign a scoped, short-lived grant for one action and one window.",
    mayNot:
      "Approve a proposal they authored. The proposer and approver must be different people.",
    human: true,
  },
  {
    role: "Edge",
    scope: "Restricted execution",
    may: "Revalidate the signed grant locally and execute only the approved action inside its runner.",
    mayNot: "Run free-form shell commands or any action that was not approved.",
  },
  {
    role: "Verifier",
    scope: "Recovery",
    may: "Re-check service state, port binding and endpoint health with fresh probes.",
    mayNot: "Mutate the host, roll back on its own or close an incident whose checks fail.",
  },
] as const;

const failureSteps = [
  {
    label: "Verification fails",
    title: "The incident stays open",
    detail:
      "One failed check is enough. A single successful request never closes an incident.",
  },
  {
    label: "Record retained",
    title: "Evidence and result are appended",
    detail:
      "The execution result and every verification pass remain attached to the incident record.",
  },
  {
    label: "Human review",
    title: "The next step is a decision, not a retry loop",
    detail:
      "An operator reviews the evidence and decides whether to investigate further or propose another scoped action.",
  },
  {
    label: "No silent recovery",
    title: "Automatic rollback is not claimed",
    detail:
      "A failed verification is reported as an open incident. It is not dressed up as recovered.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <div className="pg">
      <Masthead
        className="pg-mast--workflow"
        eyebrow="Workflow · illustrative incident"
        title={
          <>
            <span>From a failed check</span>{" "}
            <span>to a verified recovery.</span>
          </>
        }
        lead="Follow INC-2481 through ten recorded stages. Detection and evidence stay deterministic, specialists investigate read-only, a reviewer and a human authorize the change, and a separate verifier decides whether the service actually recovered."
        actions={
          <>
            <Button href="/product/" size="lg">
              Explore the platform
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/features/" size="lg" variant="secondary">
              Browse capabilities
            </Button>
          </>
        }
        aside={
          <div>
            <p className="pg-aside-label">Case file</p>
            <div className="pg-dossier">
              <div className="pg-dossier-top">
                <span>nginx HTTPS failure</span>
                <b>Verified</b>
              </div>
              <dl>
                {caseFacts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="pg-dossier-foot">
                Illustrative case · synthetic data · no live customer telemetry.
              </p>
            </div>
          </div>
        }
        rail={
          <ol className="pg-chain" aria-label="Operational chain">
            {chain.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{step}</b>
              </li>
            ))}
          </ol>
        }
      />

      <section className="pg-sec pg-sec--warm" aria-labelledby="record-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>01</b>
              Record
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="record-title">
                  Ten stages. One accountable thread.
                </h2>
                <p className="pg-lead">
                  Each stage appends a distinct class of record. A diagnosis
                  never becomes an action by itself, and execution never closes
                  an incident on its own.
                </p>
              </div>

              <StageLedger />
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec" aria-labelledby="roles-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>02</b>
              Roles
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="roles-title">
                  Who is allowed to do what.
                </h2>
                <p className="pg-lead">
                  Separation of duties is structural, not a guideline. The
                  proposer cannot approve, the critic cannot fetch new evidence
                  and the verifier cannot mutate a host.
                </p>
              </div>

              <table className="pg-roles">
                <caption className="sr-only">
                  Responsibilities and limits of each role in the incident
                  workflow
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Role</th>
                    <th scope="col">May</th>
                    <th scope="col">May not</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.map((role) => (
                    <tr
                      key={role.role}
                      data-human={"human" in role && role.human ? "true" : undefined}
                    >
                      <td>
                        <b>{role.role}</b>
                        <span>{role.scope}</span>
                      </td>
                      <td data-label="May">{role.may}</td>
                      <td data-label="May not">{role.mayNot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--warm" aria-labelledby="approval-record-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>03</b>
              Signature
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="approval-record-title">
                  The signature is its own record.
                </h2>
                <p className="pg-lead">
                  The proposal becomes an authorization envelope. Policy, critic
                  and reviewer results are recorded before a human decision; a
                  pending signature leaves execution blocked.
                </p>
              </div>

              <div className="pg-surfaces">
                <div className="pg-surface">
                  <div className="pg-surface-label">
                    <b>03</b>
                    <span>Approval envelope</span>
                    <span>One action · one target · one window</span>
                  </div>
                  <ApprovalSurface />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--instrument" aria-labelledby="failure-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>04</b>
              Failure
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="failure-title">
                  When verification fails, nothing is quietly closed.
                </h2>
                <p className="pg-lead">
                  A zero exit code is a fact about a command, not proof of
                  recovery. If any verification pass fails, the incident stays
                  open with its evidence intact.
                </p>
              </div>

              <div className="pg-surfaces">
                <div className="pg-surface">
                  <div className="pg-surface-label">
                    <b>04</b>
                    <span>Verification ledger · failed pass</span>
                    <span>3 of 5 passes · incident stays open</span>
                  </div>
                  <VerificationSurface state="failed" />
                </div>
              </div>

              <ul className="pg-fail-notes">
                {failureSteps.map((step, index) => (
                  <li key={step.label}>
                    <em>
                      {String(index + 1).padStart(2, "0")} · {step.label}
                    </em>
                    <b>{step.title}</b>
                    <span>{step.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        eyebrow="Workflow"
        title="Give failures an accountable path."
        description="See how the platform separates investigation from execution, or check the full capability reference before you connect a Linux host."
        primaryHref="/product/"
        primaryLabel="Explore the platform"
        secondaryHref="/features/"
        secondaryLabel="Browse capabilities"
      />
    </div>
  );
}
