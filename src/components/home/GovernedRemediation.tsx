import { ApprovalSurface } from "@/components/surfaces/ApprovalSurface";

const responsibilities = [
  {
    role: "Investigation worker",
    detail: "Prepares one typed, allowlisted proposal from the evidence.",
  },
  {
    role: "Reviewer",
    detail: "Checks target, scope, blast radius and rollback implications.",
  },
  {
    role: "Human approver",
    detail: "Signs a short-lived grant for this one action and window.",
    human: true,
  },
  {
    role: "Edge",
    detail: "Revalidates the signed grant locally, then executes only that action.",
  },
  {
    role: "Verifier",
    detail: "Runs fresh probes to confirm the application actually recovered.",
  },
];

export function GovernedRemediation() {
  return (
    <section className="hp-section hp-on-dark" aria-labelledby="governance-title">
      <div className="hp-wrap">
        <div className="hp-sec-grid">
          <div className="hp-index">
            <b>04</b>
            Governance
          </div>
          <div>
            <div className="hp-head">
              <h2 className="hp-h2" id="governance-title">
                The AI proposes. Your team authorizes. Sentrune verifies.
              </h2>
              <p className="hp-lead">
                Every proposed production change passes policy and safety checks
                before human authorization. Edge executes only the approved
                action, and a separate verifier checks whether the application
                has recovered.
              </p>
            </div>

            <div className="hp-gov">
              <div className="hp-gov-left">
                <h3>Five distinct responsibilities, never one actor.</h3>
                <p>
                  A model recommendation is never permission to act. The
                  proposal, the review, the signature, the execution and the
                  recovery check are separate, recorded steps.
                </p>
                <div className="hp-resps">
                  {responsibilities.map((item) => (
                    <div
                      key={item.role}
                      className={`hp-resp${item.human ? " human" : ""}`}
                    >
                      <b>{item.role}</b>
                      <span>{item.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hp-gov-surface">
                <ApprovalSurface />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
