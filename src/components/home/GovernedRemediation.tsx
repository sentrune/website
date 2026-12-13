import Link from "next/link";
import { ArrowRight, LockKeyhole, ScanLine, UserCheck } from "lucide-react";
import { governedRemediation } from "@/content/hero-incident";

export function GovernedRemediation() {
  return (
    <section className="astra-home-section astra-governance" aria-labelledby="governance-title">
      <div className="container-x astra-gov-grid">
        <figure className="astra-gate">
          <figcaption><code>{governedRemediation.proposalId}</code><span>Illustrative example · synthetic data</span></figcaption>
          <div className="astra-gate-row"><ScanLine size={22} aria-hidden="true" /><div><strong>Scoped action</strong><code>{governedRemediation.targetUnit} / {governedRemediation.targetHost}</code></div></div>
          <div className="astra-gate-row astra-gate-pending"><UserCheck size={22} aria-hidden="true" /><div><strong>Awaiting human approval</strong><span>One service · one host · time-limited grant</span></div></div>
          <div className="astra-gate-row"><LockKeyhole size={22} aria-hidden="true" /><div><strong>Execution blocked</strong><span>Edge requires a valid scoped authorization</span></div></div>
        </figure>
        <div className="astra-home-heading">
          <p className="astra-label">Governed remediation</p>
          <h2 className="astra-title" id="governance-title">Production changes require your approval.</h2>
          <p className="astra-lead">A separate reviewer checks each proposed action. Your team authorizes the exact target, scope and time window before Edge can execute.</p>
          <Link href="/how-it-works/#stage-approve" className="astra-text-link">See the approval boundary <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
