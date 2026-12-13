import type { Metadata } from "next";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Check,
  CircleAlert,
  LockKeyhole,
  ScanLine,
  Server,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { surfaceIncident, surfaceVerification } from "@/content/product-surfaces";
import { pageMetadata } from "@/lib/seo";
import { IncidentStages } from "./IncidentStages";
import styles from "./story.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Incident workflow",
  description:
    "Follow a Linux service failure through detection, specialist investigation, human approval, restricted execution and independent verification.",
  path: "/how-it-works/",
  ogTitle: "How Sentrune works — from failed check to verified recovery",
});

const boundaries = [
  {
    index: "01",
    scope: "Read-only diagnostics",
    title: "Read the host",
    icon: ScanLine,
    body: "Specialists gather bounded evidence. The coordinator reconciles their findings. For critical diagnoses, the critic tests the causal chain against evidence already on record.",
  },
  {
    index: "02",
    scope: "Distinct human gate",
    title: "Authorize one action",
    icon: LockKeyhole,
    body: "The reviewer checks target, scope and risk. Two distinct Workspace Admins authorize a specific action within a short window. A single-signer, rejected, expired or mismatched approval blocks execution.",
  },
  {
    index: "03",
    scope: "Independent observation",
    title: "Prove recovery",
    icon: Activity,
    body: "Edge executes the approved action. A separate, read-only verifier checks the service, listener and endpoint across a fresh observation window.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className={styles.story}>
      <section className={styles.hero} aria-labelledby="workflow-title">
        <div className="container-x">
          <div className={styles.heroCopy}>
            <p className="astra-label">How it works</p>
            <h1 className="astra-display" id="workflow-title">
              From first signal to verified recovery.
            </h1>
            <p className="astra-lead">
              Edge reports an HTTPS failure from your Linux server through
              Frontier. Manager coordinates the AI investigation. Your team
              decides whether to approve the restart.
            </p>
            <div className={styles.heroActions}>
              <Button href="#stage-detect" size="lg">
                Follow all 10 stages <ArrowDown size={17} aria-hidden="true" />
              </Button>
              <Button href="/product/#workbench" size="lg" variant="secondary">
                Open workbench <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <figure className={styles.signal}>
            <figcaption>
              <span>
                <Server size={15} aria-hidden="true" />
                <strong translate="no">{surfaceIncident.service}</strong> ·{" "}
                <code translate="no">{surfaceIncident.host}</code>
              </span>
              <span>Synthetic sample</span>
            </figcaption>
            <ol aria-label="Incident milestones">
              <li data-signal="crit">
                <span>{surfaceIncident.detectedAt}</span>
                <b>HTTPS check fails</b>
              </li>
              <li>
                <span>14:33:26 UTC</span>
                <b>Investigation recorded</b>
              </li>
              <li data-signal="approval">
                <span>14:33:48 UTC</span>
                <b>Human approval signed</b>
              </li>
              <li data-signal="ok">
                <span>{surfaceVerification.verified.completedAt}</span>
                <b>Recovery evidence recorded</b>
              </li>
            </ol>
          </figure>
        </div>
      </section>

      <section className={styles.journey} aria-labelledby="record-title">
        <div className="container-x">
          <div className={styles.splitHead}>
            <div>
              <p className="astra-label">Incident lifecycle</p>
              <h2 className="astra-title" id="record-title">
                Follow the evidence.
              </h2>
            </div>
            <p className="astra-lead">
              Select any stage to inspect who held authority, what changed and
              what was recorded on the incident ledger.
            </p>
          </div>
          <IncidentStages />
        </div>
      </section>

      <section
        className={styles.authority}
        id="approval"
        aria-labelledby="approval-record-title"
      >
        <div className="container-x">
          <p className="astra-label" id="roles-title">
            Separation of duties
          </p>
          <h2 className="astra-title" id="approval-record-title">
            Each handoff changes who can act.
          </h2>
          <ol className={styles.boundaries}>
            {boundaries.map(({ index, scope, title, icon: Icon, body }) => (
              <li key={title}>
                <div className={styles.boundaryMeta}>
                  <span>{index}</span>
                  <em>{scope}</em>
                </div>
                <div className={styles.boundaryHead}>
                  <Icon aria-hidden="true" size={20} />
                  <h3>{title}</h3>
                </div>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.outcomes} aria-labelledby="failure-title">
        <div className="container-x">
          <div className={styles.splitHead}>
            <div>
              <p className="astra-label">Independent verification</p>
              <h2 className="astra-title" id="failure-title">
                Did the service recover?
              </h2>
            </div>
            <p className="astra-lead">
              After the approved restart, the verifier checks the systemd unit,
              the port 443 listener and <code translate="no">/healthz</code>. A
              successful command exit only confirms that the restart ran.
            </p>
          </div>

          <p className={styles.outcomeCaption}>
            Illustrative example · synthetic data · two possible outcomes for{" "}
            <code>{surfaceIncident.displayId}</code>
          </p>

          <div className={styles.branches}>
            {(["verified", "failed"] as const).map((status) => {
              const verified = status === "verified";
              const outcome = surfaceVerification[status];
              return (
                <article
                  className={styles.branch}
                  key={status}
                  data-outcome={status}
                >
                  <div className={styles.branchHead}>
                    <div>
                      {verified ? (
                        <Check size={18} aria-hidden="true" />
                      ) : (
                        <CircleAlert size={18} aria-hidden="true" />
                      )}
                      <h3>
                        {verified ? "Recovery verified" : "Verification failed"}
                      </h3>
                    </div>
                    <span className={styles.branchBadge}>
                      {verified ? "5 / 5 passed" : "Failed · pass 4"}
                    </span>
                  </div>

                  <p className={styles.branchLead}>{outcome.subtitle}</p>

                  <dl className={styles.outcomeChecks}>
                    {outcome.checks.slice(0, 3).map(([name, value, tone]) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd data-tone={tone}>{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <ol aria-label="Verification passes">
                    {outcome.passes.map(([pass, time, , health, result]) => (
                      <li key={pass} data-result={result}>
                        <span>Pass {pass}</span>
                        <time>{time}</time>
                        <code translate="no">{health}</code>
                        <em className={styles.passResult}>{result}</em>
                      </li>
                    ))}
                  </ol>

                  <p className={styles.branchFoot}>
                    {verified
                      ? "The verifier appended fresh recovery evidence. An operator can review the evidence and confirm closure."
                      : "The incident stays open with its execution result and every probe. An operator can investigate again or request a new scoped action. The verifier cannot restart or roll back the service."}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="workflow-cta-title">
        <div className="container-x">
          <div className={styles.ctaInner}>
            <div>
              <p className="astra-label">Next</p>
              <h2 className="astra-title" id="workflow-cta-title">
                Explore the platform behind the workflow.
              </h2>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/product/" size="lg">
                Explore the platform <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button href="/features/" size="lg" variant="secondary">
                Browse capabilities
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
