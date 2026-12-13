import type { Metadata } from "next";
import { Activity, ArrowDown, ArrowRight, Check, CircleAlert, LockKeyhole, ScanLine, Server } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { surfaceIncident, surfaceVerification } from "@/content/product-surfaces";
import { pageMetadata } from "@/lib/seo";
import { IncidentStages } from "./IncidentStages";
import styles from "./story.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Incident workflow",
  description: "Follow a Linux service failure through detection, specialist investigation, human approval, restricted execution and independent verification.",
  path: "/how-it-works/",
  ogTitle: "How Sentrune works — from failed check to verified recovery",
});

const boundaries = [
  { title: "Read the host", icon: ScanLine, body: "Specialists gather bounded evidence. The coordinator reconciles their findings. For critical diagnoses, the critic tests the causal chain against evidence already on record." },
  { title: "Authorize one action", icon: LockKeyhole, body: "The reviewer checks target, scope and risk. A human approver authorizes a specific action within a short window. A rejected, expired or mismatched approval blocks execution." },
  { title: "Prove recovery", icon: Activity, body: "Edge executes the approved action. A separate, read-only verifier checks the service, listener and endpoint across a fresh observation window." },
];

export default function HowItWorksPage() {
  return (
    <div className={styles.story}>
      <section className={styles.hero} aria-labelledby="workflow-title">
        <div className="container-x">
          <div className={styles.heroCopy}>
            <p className="astra-label">How it works</p>
            <h1 className="astra-display" id="workflow-title">From first signal to verified recovery.</h1>
            <p className="astra-lead">Edge reports an HTTPS failure from your Linux server through Frontier. Manager coordinates the AI investigation. Your team decides whether to approve the restart.</p>
            <Button href="#stage-detect" size="lg">Follow all 10 stages <ArrowDown size={17} aria-hidden="true" /></Button>
          </div>
          <figure className={styles.signal}>
            <figcaption>
              <Server size={16} aria-hidden="true" />
              <strong><code translate="no">{surfaceIncident.service}</code></strong>
              <span><code translate="no">{surfaceIncident.host}</code></span>
              <span>Illustrative example · synthetic data</span>
            </figcaption>
            <ol aria-label="Incident milestones">
              <li data-signal="crit"><span>{surfaceIncident.detectedAt}</span><b>HTTPS check fails</b></li>
              <li><span>14:33:26 UTC</span><b>Investigation recorded</b></li>
              <li data-signal="approval"><span>14:33:48 UTC</span><b>Human approval signed</b></li>
              <li data-signal="ok"><span>{surfaceVerification.verified.completedAt}</span><b>Recovery evidence recorded</b></li>
            </ol>
          </figure>
        </div>
      </section>

      <section className={styles.journey} aria-labelledby="record-title">
        <div className="container-x">
          <h2 className="astra-title" id="record-title">Follow the evidence.</h2>
          <p className="astra-lead">Select a stage to see what changed, who was responsible and what went into the incident record.</p>
          <IncidentStages />
        </div>
      </section>

      <section className={styles.authority} id="approval" aria-labelledby="approval-record-title">
        <div className="container-x">
          <p className="astra-label" id="roles-title">Separation of duties</p>
          <h2 className="astra-title" id="approval-record-title">Each handoff changes who can act.</h2>
          <ol className={styles.boundaries}>
            {boundaries.map(({ title, icon: Icon, body }) => (
              <li key={title}>
                <Icon aria-hidden="true" size={24} />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.outcomes} aria-labelledby="failure-title">
        <div className="container-x">
          <div className={styles.outcomeIntro}>
            <p className="astra-label">Independent verification</p>
            <h2 className="astra-title" id="failure-title">Did the service recover?</h2>
            <p className="astra-lead">After the approved restart, the verifier checks the systemd unit, the port 443 listener and <code translate="no">/healthz</code>. A successful command exit only confirms that the restart ran.</p>
          </div>
          <p className={styles.outcomeCaption}>Illustrative example · synthetic data · two possible outcomes for {surfaceIncident.displayId}</p>
          <div className={styles.branches}>
            {(["verified", "failed"] as const).map((status) => {
              const verified = status === "verified";
              const outcome = surfaceVerification[status];
              return (
                <article className={styles.branch} key={status} data-outcome={status}>
                  <div className={styles.branchHead}>
                    {verified ? <Check size={22} aria-hidden="true" /> : <CircleAlert size={22} aria-hidden="true" />}
                    <h3>{verified ? "Recovery verified" : "Verification failed"}</h3>
                  </div>
                  <p>{outcome.subtitle}</p>
                  <dl className={styles.outcomeChecks}>
                    {outcome.checks.slice(0, 3).map(([name, value, tone]) => (
                      <div key={name}><dt>{name}</dt><dd data-tone={tone}>{value}</dd></div>
                    ))}
                  </dl>
                  <ol aria-label="Verification passes">
                    {outcome.passes.map(([pass, time, , health, result]) => (
                      <li key={pass} data-result={result}>
                        <span>Pass {pass}</span><time>{time}</time><code translate="no">{health}</code>
                      </li>
                    ))}
                  </ol>
                  <p>{verified ? "The verifier appended fresh recovery evidence. An operator can review the evidence and confirm closure." : "The incident stays open with its execution result and every probe. An operator can investigate again or request a new scoped action. The verifier cannot restart or roll back the service."}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="workflow-cta-title">
        <div className="container-x">
          <h2 className="astra-title" id="workflow-cta-title">Explore the platform behind the workflow.</h2>
          <div>
            <Button href="/product/" size="lg">Explore the platform <ArrowRight size={17} aria-hidden="true" /></Button>
            <Button href="/features/" size="lg" variant="secondary">Browse capabilities</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
