import { Answers, PilotLink } from "@/atlas/secondary/Details";
import { commercialNotes } from "@/config/commercial";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import "@/platform/commercial.css";

export const metadata = pageMetadata({
  path: "/pricing/",
  title: "Pricing and pilot scope",
  description: "Understand the scope of a guided Sentrune pilot, how AI usage is recorded and what to expect before connecting a Linux host.",
});

export default function Pricing() {
  return (
    <div className="sa-page">
      <div className="sa-mast">
        <div className="wrap">
          <h1>Start with a guided pilot.</h1>
          <p>Evaluate Sentrune with your team, on a service you know. Invitation-only pilots include guided onboarding, team-managed AI and an agreed investigation scope.</p>
          <PilotLink />
          <p className="pricing-disclosure">{commercialNotes.availability} {commercialNotes.evaluationTerms}</p>
        </div>
      </div>
      <section className="wrap sa-split sa-scope">
        <div><h2>What the pilot covers</h2><p>Agree on a test service, an investigation limit and a clear recovery check with the Sentrune team.</p><Link className="inline" href="/docs/start/pilot/">Prepare your evaluation <span aria-hidden="true">→</span></Link></div>
        <dl>
          <div><dt>Environment</dt><dd>One non-production Linux host your team owns</dd></div>
          <div><dt>Onboarding</dt><dd>Workspace setup and service checks with Sentrune</dd></div>
          <div><dt>Investigation</dt><dd>Team-managed AI with agreed daily, queued-work and per-investigation limits</dd></div>
          <div><dt>Remediation</dt><dd>Scoped proposals, human decisions and independent verification</dd></div>
          <div><dt>Usage</dt><dd>{commercialNotes.pilotUsage}</dd></div>
        </dl>
      </section>
      <section className="wrap pricing-company" aria-labelledby="company-model-title">
        <div><h2 id="company-model-title">One company.<br />Clear workspace boundaries.</h2><p>The Company Account holds AI entitlements and shared allowance policy. Workspaces organize hosts, checks and incidents, with usage attributed to the workspace that requested the work.</p><p>Investigation counts, queued work and the budget for a single investigation are separate limits. Confirm which controls apply to your evaluation with the team. Planned commercial terms attach to the Company Account, with each workspace contributing a clear record of its activity.</p><Link className="inline" href="/docs/admin/ai-usage/">Understand AI configuration and usage <span aria-hidden="true">→</span></Link></div>
        <figure className="pricing-account">
          <div><strong>Company Account</strong><span>AI entitlements · shared allowance policy</span></div>
          <div className="pricing-workspaces"><div><strong>Workspace A</strong><span>Hosts · checks · incidents</span><small>Workspace-attributed usage</small></div><div><strong>Workspace B</strong><span>Hosts · checks · incidents</span><small>Workspace-attributed usage</small></div></div>
          <figcaption>Illustrative Company Account and workspace organization</figcaption>
        </figure>
      </section>
      <Answers title="Planning an evaluation" items={[
        ["Are pilot prices or a free tier published?", commercialNotes.evaluationTerms],
        ["Do we need our own AI provider key?", "No. The Sentrune team manages the AI capacity used in a guided pilot."],
        ["Can we choose a different model or provider?", "Discuss your requirements during pilot planning. Model inference is separate from specialist roles and worker placement. The pilot team confirms the configured model path; a compatible protocol alone does not qualify every provider. Customer keys and customer-hosted investigation workers are not general pilot offerings."],
        ["What if we reach our investigation limit?", commercialNotes.pilotLimits],
        ["Can we evaluate additional hosts?", "Start with one non-production Linux host. After that first evaluation, the team can discuss whether it makes sense to extend the scope."],
        ["How would billing work across teams?", "The planned model groups workspaces under a Company Account. Each workspace records its own usage, and commercial terms would apply to the Company Account. Customer billing is not active today."],
      ]} />
    </div>
  );
}
