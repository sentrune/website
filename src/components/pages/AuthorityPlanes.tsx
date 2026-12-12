const investigation = [
  { label: "Read the collected evidence bundle", tag: "Observed", human: false },
  { label: "Dispatch the relevant specialists", tag: "Read-only", human: false },
  { label: "Reconcile cited findings into one cause", tag: "Inferred", human: false },
  { label: "Critic audits critical-severity diagnoses", tag: "Read-only", human: false },
];

const execution = [
  { label: "Prepare one typed, allowlisted proposal", tag: "Proposed", human: false },
  { label: "Reviewer checks target, scope and blast radius", tag: "Reviewed", human: false },
  { label: "Human signs a scoped, short-lived grant", tag: "Authorized", human: true },
  { label: "Edge revalidates the grant and executes", tag: "Restricted", human: false },
  { label: "Verifier re-checks recovery with fresh probes", tag: "No mutation", human: false },
];

export function AuthorityPlanes() {
  return (
    <div className="pg-planes">
      <section className="pg-plane" aria-labelledby="investigation-plane">
        <header>
          <em>Investigation plane</em>
          <b id="investigation-plane">Read-only by construction</b>
        </header>
        <ol>
          {investigation.map((step, index) => (
            <li key={step.label}>
              <span className="n">{String(index + 1).padStart(2, "0")}</span>
              <b>{step.label}</b>
              <span className="tag">{step.tag}</span>
            </li>
          ))}
        </ol>
        <p className="pg-plane-foot">
          Specialist tools are allowlisted and cannot mutate a host, widen
          permissions or authorize an action.
        </p>
      </section>

      <div className="pg-plane-divide">
        No diagnosis becomes an execution instruction.
      </div>

      <section className="pg-plane" aria-labelledby="execution-plane">
        <header>
          <em>Execution plane</em>
          <b id="execution-plane">Human authorization required</b>
        </header>
        <ol>
          {execution.map((step, index) => (
            <li key={step.label} className={step.human ? "human" : undefined}>
              <span className="n">{String(index + 1).padStart(2, "0")}</span>
              <b>{step.label}</b>
              <span className="tag">{step.tag}</span>
            </li>
          ))}
        </ol>
        <p className="pg-plane-foot">
          The proposer cannot approve. Expired or mismatched grants are refused,
          not refreshed. Verification is a separate, evidence-producing step.
        </p>
      </section>
    </div>
  );
}
