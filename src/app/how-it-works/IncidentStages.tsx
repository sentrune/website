"use client";

import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, FileSearch, LockKeyhole } from "lucide-react";
import { surfaceApproval, surfaceIncident, surfaceVerification } from "@/content/product-surfaces";
import { workflowSteps } from "@/content/workflow";
import { usePanelTransition } from "@/components/pages/usePanelTransition";
import styles from "./story.module.css";

const steps = [
  { label: "Detect", handoff: "Edge → Manager" },
  { label: "Collect evidence", handoff: "Edge → Coordinator" },
  { label: "Delegate", handoff: "Coordinator → Specialists" },
  { label: "Investigate", handoff: "Specialists → Coordinator" },
  { label: "Critique", handoff: "Critic → Coordinator" },
  { label: "Propose", handoff: "Coordinator → Policy" },
  { label: "Review", handoff: "Reviewer → Approver" },
  { label: "Human approval", handoff: "2 Workspace Admins → Edge" },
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

  const { frame, captureHeight } = usePanelTransition(activeIndex);
  const rail = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = rail.current;
    if (!list) return;
    const reveal = () => {
      const current = list.querySelector<HTMLElement>("[aria-current]");
      if (current && list.scrollWidth > list.clientWidth) {
        list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
      }
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeIndex]);

  function select(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = event.currentTarget.hash;
    if (window.location.hash !== hash) {
      captureHeight();
      window.history.pushState(null, "", hash);
      window.dispatchEvent(new Event("hashchange"));
    }
    const link = rail.current?.querySelector<HTMLAnchorElement>('a[href="' + hash + '"]');
    link?.focus({ preventScroll: true });
    const list = rail.current;
    if (!list || !link) return;
    const bounds = list.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(list).scrollMarginTop);
    if (bounds.top < inset - 1 || bounds.top > window.innerHeight / 2) {
      list.scrollIntoView({ block: "start", inline: "nearest" });
    }
    if (list.scrollWidth <= list.clientWidth && link.getBoundingClientRect().bottom > window.innerHeight) {
      link.scrollIntoView({ block: "nearest" });
    }
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowRight: index + 1, ArrowDown: index + 1,
      ArrowLeft: index - 1, ArrowUp: index - 1,
      Home: 0, End: steps.length - 1,
    };
    if (event.altKey || event.metaKey || event.ctrlKey || !(event.key in targets)) return;
    event.preventDefault();
    const target = rail.current?.querySelectorAll("a")[targets[event.key]];
    target?.click();
  }

  return (
    <div className={styles.workspace}>
      <div className={styles.toolbar}>
        <span>
          <FileSearch size={16} aria-hidden="true" /> Incident record <code translate="no">{surfaceIncident.displayId}</code>
        </span>
        <span>Illustrative example · synthetic data</span>
      </div>
      <div ref={frame} className={styles.steps}>
        {workflowSteps.map((step) => <span className={styles.anchor} id={stageId(step.id)} key={step.id} />)}
        <nav aria-label="Incident stages" className={styles.stages}>
          <ol ref={rail}>
            {workflowSteps.map((step, index) => (
              <li key={step.id}>
                <a
                  className="motion-step"
                  data-stage={step.id}
                  onClick={select}
                  onKeyDown={(event) => navigate(event, index)}
                  href={stageHref(step.id)}
                  aria-current={index === activeIndex ? "step" : undefined}
                >
                  <span className={styles.stepNumber} aria-hidden="true">
                    {step.index.padStart(2, "0")}
                  </span>
                  <span>{steps[index].label}</span>
                  {step.id === "approve" ? (
                    <span className={styles.gateDot} aria-hidden="true" />
                  ) : null}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {workflowSteps.map((step, index) => (
          <article key={step.id} className={`${styles.step} motion-panel`} hidden={index !== activeIndex} aria-labelledby={step.id + "-record-title"}>
            <div className={styles.editorial}>
              <p className={styles.handoff}><b>{steps[index].label}</b> {steps[index].handoff}</p>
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
                    value = surfaceIncident.proposal.risk + " · one unit";
                    tone = "warn";
                  }
                  if (step.id === "approve" && record.label === "Approvers") value = "2 Workspace Admins signed";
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
        <span className={styles.sequence} role="status">Stage {activeIndex + 1} of {workflowSteps.length} · {steps[activeIndex].label}</span>
        <div>
          {activeIndex > 0 && <a onClick={select} href={stageHref(workflowSteps[activeIndex - 1].id)}><ArrowLeft size={15} aria-hidden="true" /> Previous</a>}
          {activeIndex < workflowSteps.length - 1 && <a onClick={select} href={stageHref(workflowSteps[activeIndex + 1].id)}>Next <ArrowRight size={15} aria-hidden="true" /></a>}
        </div>
      </div>
    </div>
  );
}
