import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Fingerprint, LockKeyhole, ShieldCheck, Users } from "lucide-react";
import { Authorization } from "@/atlas/secondary/Authorization";
import { Answers, PilotLink } from "@/atlas/secondary/Details";
import { pageMetadata } from "@/lib/seo";
import { SecurityConnection } from "@/platform/SecurityConnection";
import { SecurityAudit } from "@/platform/SecurityAudit";
import "@/platform/security.css";

export const metadata = pageMetadata({
  title: "Security",
  path: "/security/",
  description: "Understand Sentrune’s outbound architecture, bounded diagnostics, human authorization, local Edge enforcement and tamper-evident operational audit.",
});

function LocalBoundary() {
  return (
    <figure className="security-local" aria-label="An approved proposal meets the local Edge execution boundary on a customer-owned Linux host">
      <div className="security-request"><span>From Manager</span><strong>Human-approved proposal</strong><div><Fingerprint size={17} aria-hidden="true" /><span>Action · target · proposal hash · window</span></div></div>
      <div className="security-local-connector" aria-hidden="true"><ArrowDown size={20} /></div>
      <div className="security-host-boundary">
        <svg className="security-host-depth" viewBox="0 0 460 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M${22 - i * 2.4} ${6 + i * 2.8} H${8 - i * 2.4} V${302 + i * 2.8} H${22 - i * 2.4} M${438 + i * 2.4} ${6 + i * 2.8} H${452 + i * 2.4} V${302 + i * 2.8} H${438 + i * 2.4}`} stroke="currentColor" strokeWidth={i === 0 ? "1.6" : "1"} opacity={0.55 - i * 0.08} />
          ))}
        </svg>
        <div className="security-host-label"><span>Your Linux host</span><LockKeyhole size={17} aria-hidden="true" /></div>
        <div className="security-edge-title"><strong>Edge</strong><span>Local enforcement</span></div>
        <ul><li><Check size={17} aria-hidden="true" />Check authorization</li><li><Check size={17} aria-hidden="true" />Apply local policy</li><li><Check size={17} aria-hidden="true" />Run only the permitted action</li></ul>
        <div className="security-local-outcome"><ShieldCheck size={19} aria-hidden="true" /><span>A recommendation cannot cross this boundary.</span></div>
      </div>
      <figcaption>Authority is checked again where the action runs.<br /><Link href="/docs/platform/connection-security/#host-privileges">What runs on the host? <ArrowRight size={13} aria-hidden="true" /></Link></figcaption>
    </figure>
  );
}

export default function Security() {
  return (
    <div className="security-page">
      <section className="security-hero ink-field" aria-labelledby="security-title"><div className="wrap security-hero-layout">
        <div className="security-hero-copy"><h1 id="security-title">You decide<br />what can change.</h1><p>Sentrune investigates your Linux services. Your team decides what can change. Edge enforces that decision on infrastructure you own.</p><div className="security-actions"><a className="pill green" href="#authorization">Test the approval boundary <ArrowDown size={18} aria-hidden="true" /></a><Link className="inline" href="/docs/operations/authorization/">Read the authorization guide <ArrowRight size={18} aria-hidden="true" /></Link></div></div>
        <LocalBoundary />
      </div></section>

      <section className="wrap security-section" aria-labelledby="security-connection-title">
        <div className="security-section-heading"><h2 id="security-connection-title">Your servers.<br />Boundaries you can inspect.</h2><p>Follow enrollment, certificate verification and Edge authentication from your Linux host to Sentrune. Then follow the scoped job and evidence toward configured investigation capacity and model processing.</p></div>
        <SecurityConnection />
        <Link className="inline" href="/docs/platform/connection-security/">Read the connection security guide <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>

      <section className="security-evidence" aria-labelledby="security-evidence-title"><div className="wrap security-section security-evidence-layout">
        <div><h2 id="security-evidence-title">Useful evidence.<br />Explicit limits.</h2><p>Investigation starts with a scoped question. Edge gathers bounded diagnostic results for the service: unit and process state, listening ports, endpoint responses and selected log excerpts.</p><p>Specialist access depends on the job and its context. Critics and reviewers assess supplied evidence without tool access. Log content remains untrusted input.</p><p>Selected evidence and service context may be processed by the agreed model provider outside your host. Pattern-based redaction does not guarantee complete secret removal. Agree the evidence sources, processing destinations and retention before enrollment.</p><div className="security-evidence-links"><Link className="inline" href="/docs/platform/architecture/#evidence-and-model-processing">Trace the data boundaries <ArrowRight size={17} aria-hidden="true" /></Link><Link className="inline" href="/docs/admin/ai-usage/">Review AI configuration <ArrowRight size={17} aria-hidden="true" /></Link></div></div>
        <div className="security-evidence-envelope"><div className="security-envelope-title"><span>Diagnostic scope</span><LockKeyhole size={19} aria-hidden="true" /></div><dl><div><dt>Targets</dt><dd>Scoped, allowlisted diagnostics</dd></div><div><dt>Time</dt><dd>Per-tool deadlines</dd></div><div><dt>Calls</dt><dd>Explicit call caps</dd></div><div><dt>Output</dt><dd>Bounded results and truncation</dd></div></dl><p>Evidence collection has a budget. A model request does not expand it.</p></div>
      </div></section>

      <Authorization />

      <section className="wrap security-section security-access" aria-labelledby="security-access-title">
        <div className="security-access-copy"><h2 id="security-access-title">Company membership.<br />Workspace authority.</h2><p>Joining a Company Account does not automatically grant access to its operational workspaces. Explicit workspace membership and roles determine who can see incidents, review evidence and approve proposals.</p><p>A Company Owner can explicitly grant themselves Workspace Admin membership within their Company. The grant is recorded; it does not transfer workspace ownership or change other users’ membership. Governed changes still need their own human authorization.</p><Link className="inline" href="/docs/admin/workspaces/#company-owner-access">Understand Company Owner access <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <div className="security-access-map"><div className="security-company"><Users size={23} aria-hidden="true" /><div><strong>Company Account</strong><span>Company membership</span></div></div><div className="security-access-gate"><LockKeyhole size={17} aria-hidden="true" /><span>Explicit workspace access</span></div><div className="security-workspace"><strong>Operations workspace</strong><p>Hosts · Incidents · Evidence · Approvals</p><div><span>Workspace Member</span><span>Workspace Admin</span></div></div><p className="security-access-note">Human Workspace Admins sign approvals. The proposer stays separate from the signers.</p></div>
      </section>

      <section className="security-audit ink-field" aria-labelledby="security-audit-title"><div className="wrap security-section">
        <div className="security-section-heading"><h2 id="security-audit-title">A decision you can follow.<br />A result you can check.</h2><p>Follow the proposal, human decisions, dispatch and execution receipt. Configured audit chaining can expose changes within retained records. Coverage and storage durability need separate review. Fresh recovery evidence answers another question: did the service recover?</p></div>
        <SecurityAudit />
        <div className="security-audit-footer"><p><Check size={19} aria-hidden="true" />Command success alone does not establish recovery.</p><Link className="inline" href="/docs/operations/audit/">Inspect the audit model <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </div></section>

      <div className="security-questions"><Answers title="Before you connect" items={[
        ["Can an AI recommendation authorize a change?", "No. Model output is evidence, a hypothesis or a recommendation. Human Workspace Admins sign the proposal. Manager checks authorization before dispatch, and Edge applies local policy before execution."],
        ["What happens to an invalid request?", "Expired approvals, target or proposal-hash mismatches, invalid signers, rejected or unapproved proposals, and requests outside the approved window block dispatch in the governed approval flow. That flow records decisions for review. Inspect the recorded outcome and any audit gaps; a valid proposal and authorization are needed before the request can proceed."],
        ["Does Sentrune collect all our telemetry?", "No. Edge collects bounded diagnostics for the configured investigation scope. It is not a claim of complete metrics, logs or traces collection. Review the relevant targets and evidence sources with the team during onboarding."],
        ["How do we agree on retention and deletion?", "Discuss your retention, deletion and data-handling requirements with the Sentrune team during pilot planning, before connecting a host. This website does not promise a fixed retention period."],
      ]} /></div>
      <section className="security-end"><div className="wrap"><div><h2>Review your boundaries.<br />Then connect a service.</h2><p>Walk through access, evidence and approval policy with our team during a guided pilot.</p></div><PilotLink /></div></section>
    </div>
  );
}
