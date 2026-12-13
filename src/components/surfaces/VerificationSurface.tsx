import { useId } from "react";
import { Check, CircleSlash, GitCommitHorizontal, RefreshCw } from "lucide-react";
import { SurfaceShell } from "./SurfaceShell";
import {
  surfaceVerification,
  type SurfaceVerificationState,
} from "@/content/product-surfaces";

export function VerificationSurface({
  state = "verified",
  className,
}: {
  state?: SurfaceVerificationState;
  className?: string;
}) {
  const id = useId();
  const record = surfaceVerification[state];

  return (
    <SurfaceShell
      active="incidents"
      crumbs={["Operations", "Incidents", "#2481", "Verification"]}
      className={className}
      stateLabel={`completed ${record.completedAt}`}
      caption="Illustrative recovery record. Probe results, pass counts and audit entries are synthetic; no live telemetry is shown."
    >
      <div className="sf-verify-head">
        <div className="sf-inc-meta">
          <span className={`sf-status ${record.tone === "crit" ? "crit" : "ok"}`}>
            {record.state}
          </span>
          <span className="sf-status">Independent verifier</span>
          <span className="sf-id">
            {record.id} · web-edge-03 · nginx.service
          </span>
        </div>
        <h3>{record.title}</h3>
        <p>{record.subtitle}</p>
      </div>

      <div className="sf-verify-grid">
        <section className="sf-panel" aria-labelledby={`${id}-sf-checks-title`}>
          <div className="sf-panel-head">
            <h4 id={`${id}-sf-checks-title`}>
              <RefreshCw className="sf-ico" aria-hidden="true" />
              Fresh post-execution checks
            </h4>
            <span className="sf-mono-note">
              completed {record.completedAt}
            </span>
          </div>
          <ul className="sf-checks">
            {record.checks.map(([label, value, tone]) => (
              <li key={label} data-tone={tone}>
                <span className="sf-check-ico" aria-hidden="true">
                  {tone === "crit" ? <CircleSlash /> : <Check />}
                </span>
                <span className="sf-check-label">{label}</span>
                <span className="sf-check-value">{value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="sf-panel sf-closure" data-tone={record.closure.tone} aria-labelledby={`${id}-sf-closure-title`}>
          <span className="sf-kicker">Closure rule</span>
          <h4 id={`${id}-sf-closure-title`}>{record.closure.title}</h4>
          <p>{record.closure.detail}</p>
        </section>
      </div>

      <section className="sf-panel" aria-labelledby={`${id}-sf-passes-title`}>
        <div className="sf-panel-head">
          <h4 id={`${id}-sf-passes-title`}>Pass record · 120-second window</h4>
          <span className="sf-mono-note">fresh probes · no host mutation</span>
        </div>
        <table className="sf-passes">
          <caption className="sr-only">
            Verification passes with timestamps and results
          </caption>
          <thead>
            <tr>
              <th scope="col">Pass</th>
              <th scope="col">Time</th>
              <th scope="col">systemd</th>
              <th scope="col">HTTP /healthz</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {record.passes.map(([pass, at, systemd, http, result]) => (
              <tr key={pass} data-tone={result}>
                <td data-label="Pass">{pass}</td>
                <td data-label="Time">{at}</td>
                <td data-label="systemd">{systemd}</td>
                <td data-label="HTTP">{http}</td>
                <td data-label="Result">
                  <span className={`sf-result ${result}`}>{result}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="sf-panel sf-audit" aria-labelledby={`${id}-sf-audit-title`}>
        <div className="sf-panel-head">
          <h4 id={`${id}-sf-audit-title`}>
            <GitCommitHorizontal className="sf-ico" aria-hidden="true" />
            Hash-chained audit
          </h4>
          <span className="sf-mono-note">append-only · operator attributed</span>
        </div>
        <ol>
          {record.audit.map(([id, action, actor, at, hash]) => (
            <li key={id}>
              <span className="sf-audit-id">#{id}</span>
              <span className="sf-audit-link" aria-hidden="true" />
              <span className="sf-audit-action">{action}</span>
              <span className="sf-audit-actor">{actor}</span>
              <time>{at}</time>
              <em>{hash}</em>
            </li>
          ))}
        </ol>
      </section>

      <p className="sf-appr-foot">
        The verifier is read-only. It never restarts a unit, rolls back a change
        or closes an incident on its own.
      </p>
    </SurfaceShell>
  );
}
