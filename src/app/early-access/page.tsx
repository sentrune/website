import Link from "next/link";
import { ArrowUpRight, Check, LockKeyhole, Mail, ArrowRight } from "lucide-react";
import { commercialNotes } from "@/config/commercial";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import "@/platform/early-access.css";

export const metadata = pageMetadata({
  title: "Request a guided pilot",
  path: "/early-access/",
  description: "Evaluate Sentrune on a non-production Linux host with guided onboarding, scoped investigation and independent recovery checks alongside your team.",
});

export default function EarlyAccess() {
  return (
    <div className="sa-page pilot-page">
      <section className="pilot-opening wrap">
        <h1>Bring a service.<br />Explore what’s possible.</h1>
        <p>Work alongside Sentrune on infrastructure you know. See how continuous monitoring, AI investigation and human-authorized recovery fit your team’s operations.</p>
        <a className="pill green" href={siteConfig.pilotContactHref}>
          {siteConfig.links.contact ? "Request a guided pilot" : "Email about a guided pilot"}
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
        <span className="pilot-availability">{commercialNotes.pilotCta}</span>
      </section>

      <section className="pilot-plan wrap" aria-labelledby="pilot-plan-title">
        <div className="pilot-plan-heading">
          <h2 id="pilot-plan-title">A small, useful place to start.</h2>
          <p>Choose a service and an operational question. We’ll agree on the scope before connecting anything.</p>
          <p>{commercialNotes.evaluationTerms}</p>
          <Link href="/docs/start/pilot/" className="inline">Read the pilot guide <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="pilot-scope">
          <div className="pilot-scope-title"><LockKeyhole size={20} aria-hidden="true" /><strong>Your evaluation boundary</strong></div>
          <dl>
            <div><dt>Infrastructure</dt><dd>One customer-owned, non-production Linux host</dd></div>
            <div><dt>Visibility</dt><dd>A supported application or service, with agreed health checks</dd></div>
            <div><dt>Investigation</dt><dd>Team-managed AI and a bounded investigation limit</dd></div>
            <div><dt>Changes</dt><dd>Explicit human authorization before execution</dd></div>
            <div><dt>Outcome</dt><dd>Fresh checks that distinguish command completion from recovery</dd></div>
          </dl>
          <p><Check size={17} aria-hidden="true" /> Guided setup and a scope agreed with your team.</p>
        </div>
      </section>

      <section className="pilot-process">
        <div className="wrap">
          <h2>Evaluate it with your operators.</h2>
          <ol>
            <li><h3>Agree on the question</h3><p>Share what your team operates, who owns the host and what a useful evaluation would establish. Agree on the scope, responsible operators, success criteria and how to pause or end the evaluation.</p></li>
            <li><h3>Connect and observe</h3><p>Enroll Edge with the team, discover the service and configure checks. Establish a healthy baseline before exploring a synthetic failure.</p></li>
            <li><h3>Investigate and verify</h3><p>Inspect evidence, question the AI Engineer’s findings and review a scoped recommendation. Any authorized action is followed by an independent recovery check.</p><Link className="inline" href="/docs/start/pilot/#pause-or-end">Plan the pause and exit handoff <ArrowRight size={18} aria-hidden="true" /></Link></li>
          </ol>
        </div>
      </section>

      <section className="wrap pilot-contact" aria-labelledby="pilot-contact-title">
        <div>
          <h2 id="pilot-contact-title">Tell us what your team operates.</h2>
          <p>A general description of your Linux environment and the question you want to explore is enough to begin. Keep credentials, private logs and host addresses out of the initial inquiry.</p>
          <p>The team will confirm fit, evaluation terms and a preparation brief. Before connection, agree who stops new work, confirms access is ended and handles any remaining host software or retained evidence.</p>
          <Link className="inline" href="/security/">Review the operational boundaries <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="pilot-contact-action">
          <Mail size={24} aria-hidden="true" />
          <a className="pill green" href={siteConfig.pilotContactHref}>{siteConfig.links.contact ? "Open private pilot inquiry" : "Write a pilot inquiry"}<ArrowUpRight size={18} aria-hidden="true" /></a>
          {!siteConfig.links.contact && <a className="pilot-email" href={siteConfig.contactMailto}>{siteConfig.contactEmail}</a>}
          <p>{siteConfig.links.contact ? "Continue to the configured private contact destination." : "Opens your email application. No inquiry is submitted by this website."}</p>
          {siteConfig.isPlaceholderContact && <p className="pilot-temporary">Temporary review address. A verified inbox will replace it before public launch.</p>}
        </div>
      </section>
    </div>
  );
}
