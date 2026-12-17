import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Directory } from "@/atlas/secondary/Directory";
import { PilotLink } from "@/atlas/secondary/Details";
import { pageMetadata } from "@/lib/seo";
import { ProblemExplorer, RecoveryExplorer } from "@/platform/FeaturesExperience";
import "@/platform/features.css";

export const metadata = pageMetadata({
  path: "/features/",
  title: "Features",
  description: "Explore Linux service checks, bounded diagnostics, conditional AI specialist investigation, human authorization and independent recovery verification.",
});

export default function Features() {
  return (
    <div className="features-page">
      <header className="feature-hero wrap"><h1>What needs your attention?</h1><p>A stopped service. A slow endpoint. A disk approaching its limit. Explore how Sentrune turns configured checks into evidence, investigation and a reviewed next step.</p><a className="inline" href="#capabilities">Find a capability <ArrowRight size={18} aria-hidden="true" /></a></header>
      <ProblemExplorer />
      <section className="feature-application-errors wrap" aria-labelledby="feature-application-errors-title">
        <div className="feature-app-errors-lead">
          <h2 id="feature-application-errors-title">Service active.<br />Requests still failing.</h2>
          <dl className="feature-signal-strip" aria-label="Illustrative signal contrast for an active service with failing requests">
            <div><dt>systemd unit</dt><dd data-state="healthy">Active</dd></div>
            <div><dt>Local port</dt><dd data-state="healthy">Listening</dd></div>
            <div><dt>HTTP response</dt><dd data-state="failed">HTTP 503</dd></div>
            <div><dt>Log source</dt><dd data-state="unknown">Check configured</dd></div>
          </dl>
        </div>
        <div><p>An active unit and a listening port can accompany HTTP 503 responses and repeated application errors. Check the configured log source first: missing or unreadable collection does not mean zero errors. A group joins matching samples within a window; it does not prove a common cause.</p><div><Link className="inline" href="/product/?view=investigate&scenario=errors#product-workspace">Explore the application-error example <ArrowRight size={17} aria-hidden="true" /></Link><Link className="inline" href="/docs/operations/monitoring/#application-error-groups">Inspect sources, groups and samples <ArrowRight size={17} aria-hidden="true" /></Link></div></div>
      </section>
      <section className="feature-scope wrap" aria-labelledby="feature-scope-title"><div><h2 id="feature-scope-title">A useful view.<br />A deliberate scope.</h2><p>Start with the services and checks that matter to your team. Sentrune gathers bounded diagnostics for those targets; keep your existing observability tools for full telemetry and historical analysis.</p></div><dl><div><dt>Your Linux services</dt><dd>Host, process, service, port and endpoint evidence describe different layers. One healthy layer cannot stand in for the next.</dd></div><div><dt>Configured evidence</dt><dd>Collection depends on the declared target, source and context. A missing measurement remains unavailable.</dd></div><div><dt>Human authority</dt><dd>Findings and recommendations support a decision. Effective tool access depends on role, registration, context and policy; a model recommendation never grants approval.</dd></div></dl></section>
      <RecoveryExplorer />
      <Directory />
      <section className="feature-start wrap"><div><h2>Bring one service.<br />Ask a concrete question.</h2><p>Choose a Linux service, its expected behavior and the evidence you need to evaluate it.</p><Link className="inline" href="/docs/start/first-service/">Plan your first monitored service <ArrowRight size={18} aria-hidden="true" /></Link></div><PilotLink /></section>
    </div>
  );
}
