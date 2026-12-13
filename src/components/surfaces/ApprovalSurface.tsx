import { useId } from "react";
import { Fingerprint, Lock, ShieldCheck } from "lucide-react";
import { SurfaceShell } from "./SurfaceShell";
import { surfaceApproval } from "@/content/product-surfaces";

export function ApprovalSurface({ className }: { className?: string }) {
  const id = useId();
  const approval = surfaceApproval;

  return (
    <SurfaceShell
      active="approvals"
      crumbs={["Operations", "Approvals", `#${approval.id}`]}
      className={className}
      caption="Illustrative authorization envelope. No signature, grant or execution is recorded; the sample cannot approve or run anything."
    >
      <div className="sf-appr-head">
        <div className="sf-inc-meta">
          <span className="sf-status warn">{approval.state}</span>
          <span className="sf-status">{approval.kind}</span>
          <span className="sf-id">#{approval.id} · {approval.proposalId}</span>
        </div>
        <h3>{approval.title}</h3>
        <p>{approval.subtitle}</p>
      </div>

      <div className="sf-envelope-grid">
        <section className="sf-panel sf-envelope" aria-labelledby={`${id}-sf-envelope-title`}>
          <div className="sf-panel-head">
            <h4 id={`${id}-sf-envelope-title`}>
              <Fingerprint className="sf-ico" aria-hidden="true" />
              Authorization envelope
            </h4>
            <span className="sf-mono-note">{approval.proposalId}</span>
          </div>

          <dl className="sf-envelope-facts">
            {approval.envelope.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className={value.startsWith("restart_") || value.startsWith("sha256:") ? "sf-code" : undefined}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="sf-signature">
            <div>
              <span>Workspace Admin signature</span>
              <b>No signature recorded</b>
            </div>
            <div className="sf-lock">
              <Lock aria-hidden="true" />
              <span>
                <b>No grant issued</b>
                <em>Execution remains blocked</em>
              </span>
            </div>
          </div>
        </section>

        <section className="sf-panel sf-chain" aria-labelledby={`${id}-sf-chain-title`}>
          <div className="sf-panel-head">
            <h4 id={`${id}-sf-chain-title`}>
              <ShieldCheck className="sf-ico" aria-hidden="true" />
              Authority chain
            </h4>
            <span className="sf-mono-note">separation of duties</span>
          </div>
          <ol>
            {approval.chain.map((step, index) => (
              <li
                key={step.actor}
                data-tone={step.tone}
                data-human={"human" in step && step.human ? "true" : undefined}
              >
                <span className="sf-chain-n">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="sf-chain-body">
                  <b>{step.actor}</b>
                  <span>{step.detail}</span>
                </span>
                <em>{step.state}</em>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="sf-appr-bottom">
        <section className="sf-panel sf-verify-req" aria-labelledby={`${id}-sf-verify-req-title`}>
          <h4 id={`${id}-sf-verify-req-title`}>Verification required after execution</h4>
          <dl className="sf-sep">
            {approval.verification.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="sf-panel sf-sep-panel" aria-labelledby={`${id}-sf-sep-title`}>
          <h4 id={`${id}-sf-sep-title`}>Five distinct actors, never one</h4>
          <dl className="sf-sep">
            {approval.separation.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <p className="sf-appr-foot">
        Sign-off and execution are separate records. This sample is waiting for
        a human decision; no action can be dispatched from it.
      </p>
    </SurfaceShell>
  );
}
