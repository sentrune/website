"use client";

import { useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, FileSearch, LockKeyhole } from "lucide-react";
import { surfaceApproval, surfaceIncident, surfaceVerification } from "@/content/product-surfaces";
import { workflowSteps } from "@/content/workflow";
import styles from "./story.module.css";

const steps = [
  { label: "Detect", handoff: "Edge → Manager" },
  { label: "Collect evidence", handoff: "Edge → Coordinator" },
  { label: "Delegate", handoff: "Coordinator → Specialists" },
  { label: "Investigate", handoff: "Specialists → Coordinator" },
  { label: "Critique", handoff: "Critic → Coordinator" },
  { label: "Prepare proposal", handoff: "Coordinator → Policy" },
  { label: "Review", handoff: "Reviewer → Approver" },
  { label: "Human approval", handoff: "Workspace Admin → Edge" },
  { label: "Execute", handoff: "Edge → Verifier" },
  { label: "Verify", handoff: "Verifier → Operator" },
];

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

const stageId = (id: string) => "stage-" + id;
const stageHref = (id: string) => "#" + stageId(id);

export function IncidentStages() {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const activeIndex = Math.max(0, workflowSteps.findIndex((step) => hash === stageHref(step.id)));

  return (
    <div className={styles.workspace}>
      <div className={styles.toolbar}>
        <span>
          <FileSearch size={16} aria-hidden="true" /> Incident record <code translate="no">{surfaceIncident.displayId}</code>
        </span>
        <span>Illustrative example · synthetic data</span>
      </div>
      <div className={styles.steps}>
        {workflowSteps.map((step) => <span className={styles.anchor} id={stageId(step.id)} key={step.id} />)}
        <nav aria-label="Incident stages" className={styles.stages}>
          <ol>
            {workflowSteps.map((step, index) => (
              <li key={step.id}>
                <a href={stageHref(step.id)} aria-current={index === activeIndex ? "step" : undefined}>
                  <span className={styles.stepNumber} aria-hidden="true">{step.index.padStart(2, "0")}</span>
                  {steps[index].label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {workflowSteps.map((step, index) => (
          <article key={step.id} className={styles.step} hidden={index !== activeIndex} aria-labelledby={step.id + "-record-title"}>
            <div className={styles.editorial}>
              <p className={styles.handoff}>{steps[index].handoff}</p>
              <h3 id={step.id + "-record-title"}>{step.title}</h3>
              <p>{step.summary}</p>
            </div>
            <div className={styles.record} data-stage={step.id}>
              <header>
                {step.id === "approve" && <LockKeyhole size={16} aria-hidden="true" />}
                <b>{step.id === "approve" ? "Human decision recorded" : step.kind}</b>
                <code translate="no">{surfaceIncident.displayId}</code>
              </header>
              <dl>
                {step.records.map((record) => {
                  let value = record.value;
                  let tone = record.tone;
                  if (step.id === "propose" && record.label === "Risk") {
                    value = surfaceIncident.proposal.risk;
                    tone = "neutral";
                  }
                  if (step.id === "approve" && record.label === "Approver") value = "Workspace Admin signed";
                  if (step.id === "approve" && record.label === "Expires") value = surfaceApproval.envelope[5][1];
                  if (step.id === "verify" && record.label === "/healthz") {
                    value = "200 across " + surfaceVerification.verified.passes.length + " passes";
                  }
                  return <div key={record.label}><dt>{record.label}</dt><dd data-status={tone} translate="no">{value}</dd></div>;
                })}
              </dl>
            </div>
            <p className={styles.note}>{step.note}</p>
          </article>
        ))}
      </div>
      <div className={styles.stepFooter}>
        <span className={styles.sequence} role="status">Stage {activeIndex + 1} of {workflowSteps.length}</span>
        <div>
          {activeIndex > 0 && <a href={stageHref(workflowSteps[activeIndex - 1].id)}><ArrowLeft size={15} aria-hidden="true" /> Previous stage</a>}
          {activeIndex < workflowSteps.length - 1 && <a href={stageHref(workflowSteps[activeIndex + 1].id)}>Next stage <ArrowRight size={15} aria-hidden="true" /></a>}
        </div>
      </div>
    </div>
  );
}
