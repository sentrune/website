import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import JourneyExperience from "@/platform/JourneyExperience";
import { pageMetadata } from "@/lib/seo";
import "@/platform/journey.css";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "Follow a Linux service incident from failed checks through scoped evidence, AI investigation, human authorization and fresh recovery verification.",
  path: "/how-it-works/",
});

export default function HowItWorksPage() {
  return (
    <div className="journey-page">
      <section className="wrap journey-intro" aria-labelledby="journey-title">
        <h1 id="journey-title">A failed check is the beginning.{" "}<br />Recovery needs proof.</h1>
        <div className="journey-intro-bottom">
          <p>
            Follow one Linux service from the first refused connection to a human
            decision. Inspect what the AI knows, what it cannot conclude, and what
            must happen before a change reaches your host.
          </p>
          <a className="inline" href="#incident">Follow the incident <ArrowRight size={19} aria-hidden="true" /></a>
        </div>
      </section>
      <JourneyExperience />
      <section className="wrap journey-outcomes" aria-labelledby="outcomes-title">
        <div className="journey-section-heading">
          <h2 id="outcomes-title">The command is one event.<br />Recovery is another.</h2>
          <p>An execution receipt records what ran. Fresh checks establish whether the service recovered. Missing evidence stays missing.</p>
        </div>
        <div className="journey-outcome-comparison">
          <article data-outcome="healthy">
            <div className="journey-outcome-signal" aria-hidden="true"><svg viewBox="0 0 340 90" fill="none"><path d="M0 67H111V58H150V26H340" /><path d="M150 83V9" strokeDasharray="2 5" /><circle cx="284" cy="26" r="5" /></svg></div>
            <h3>Recovered</h3>
            <p>Service active. Port listening. Fresh HTTP checks return 200 over the example’s observation window.</p>
            <code>verification: recovered</code>
            <strong>Recovery is supported by new evidence.</strong>
          </article>
          <article data-outcome="failed">
            <div className="journey-outcome-signal" aria-hidden="true"><svg viewBox="0 0 340 90" fill="none"><path d="M0 67H111V58H150V26H221V65H340" /><path d="M150 83V9" strokeDasharray="2 5" /><circle cx="284" cy="65" r="5" /></svg></div>
            <h3>Still failing</h3>
            <p>The restart exits successfully, but HTTP returns 503. Command success does not close the incident.</p>
            <code>verification: failed</code>
            <strong>Keep investigating. A new action needs a new decision.</strong>
          </article>
          <article data-outcome="unknown">
            <div className="journey-outcome-signal" aria-hidden="true"><svg viewBox="0 0 340 90" fill="none"><path d="M0 67H111V58H150V26H192" /><path d="M192 26H340" strokeDasharray="5 6" /><path d="M150 83V9" strokeDasharray="2 5" /><circle cx="284" cy="26" r="5" /></svg></div>
            <h3>Not yet known</h3>
            <p>The action has a receipt, but the target cannot be reached for a fresh check. Recovery remains unverified.</p>
            <code>verification: inconclusive</code>
            <strong>Restore visibility before claiming recovery.</strong>
          </article>
        </div>
        <p className="journey-outcome-note">Illustrative outcomes · synthetic data. The vertical marker separates execution from fresh verification.</p>
      </section>
      <section className="journey-boundary-band" aria-labelledby="boundary-title">
        <div className="wrap journey-boundary-layout">
          <h2 id="boundary-title">An uncertain cause<br />can be an honest result.</h2>
          <div>
            <p>An inactive service and a refused connection explain the immediate symptom. They do not prove why the process stopped. Sentrune keeps observations, possible causes and missing evidence separate so your team can judge a scoped proposal on its own merits.</p>
            <p>In this example, a critic challenges the causal claim and a reviewer inspects the proposed action. The exact investigation and review path depends on the incident. Human authorization remains mandatory for every change.</p>
            <Link className="inline" href="/docs/operations/incidents/">Read an incident record <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="wrap journey-reading" aria-labelledby="reading-title">
        <h2 id="reading-title">Keep the boundaries in view.</h2>
        <div>
          <Link href="/docs/operations/incidents/"><BookOpen size={20} aria-hidden="true" /><span><strong>Understand the incident</strong><small>Signals, evidence and investigation</small></span><ArrowRight size={20} aria-hidden="true" /></Link>
          <Link href="/docs/operations/authorization/"><BookOpen size={20} aria-hidden="true" /><span><strong>Inspect authorization</strong><small>Scope, human decisions and refusal</small></span><ArrowRight size={20} aria-hidden="true" /></Link>
          <Link href="/docs/operations/recovery/"><BookOpen size={20} aria-hidden="true" /><span><strong>Read the recovery result</strong><small>Receipts, fresh checks and safe stops</small></span><ArrowRight size={20} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="wrap journey-close">
        <h2>Start with a service you know.</h2>
        <p>Work through a guided recovery exercise with our team on one non-production Linux host.</p>
        <Link className="pill green" href="/early-access/">Request a guided pilot <ArrowRight size={19} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
