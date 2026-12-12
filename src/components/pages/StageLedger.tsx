import { workflowSteps } from "@/content/workflow";

export function StageLedger() {
  return (
    <div className="pg-ledger">
      <aside className="pg-stage-nav">
        <p>Stage index</p>
        <nav aria-label="Workflow stages">
          <ol>
            {workflowSteps.map((step) => (
              <li key={step.id}>
                <a href={`#stage-${step.id}`}>
                  <b>{step.index.padStart(2, "0")}</b>
                  <span>{step.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <div className="pg-stage-list">
        {workflowSteps.map((step) => (
          <article
            key={step.id}
            id={`stage-${step.id}`}
            className="pg-stage"
            aria-labelledby={`stage-${step.id}-title`}
          >
            <header className="pg-stage-head">
              <span className="pg-stage-index">
                Stage {step.index.padStart(2, "0")}
              </span>
              <h3 id={`stage-${step.id}-title`}>{step.label}</h3>
              <span className="pg-kind" data-tone={step.tone}>
                {step.kind}
              </span>
            </header>

            <div className="pg-stage-body">
              <p className="pg-stage-title">{step.title}</p>
              <p className="pg-stage-summary">{step.summary}</p>

              <dl className="pg-records">
                {step.records.map((record) => (
                  <div key={record.label}>
                    <dt>{record.label}</dt>
                    <dd
                      data-tone={
                        record.tone && record.tone !== "neutral"
                          ? record.tone
                          : undefined
                      }
                    >
                      {record.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="pg-stage-note">{step.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
