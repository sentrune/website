export type WorkflowTone = "observed" | "inferred" | "authorized" | "system" | "verified";

export type WorkflowRecord = {
  label: string;
  value: string;
  tone?: "neutral" | "ok" | "warn" | "crit" | "accent";
};

export type WorkflowStep = {
  id: string;
  index: string;
  label: string;
  title: string;
  kind: string;
  tone: WorkflowTone;
  summary: string;
  records: readonly WorkflowRecord[];
  note: string;
};

export const workflowSteps: readonly WorkflowStep[] = [
  {
    id: "detect",
    index: "01",
    label: "Detect",
    title: "A check fails, and an incident opens.",
    kind: "Deterministic",
    tone: "system",
    summary:
      "Health probes on the Edge notice that checkout-api is no longer serving. Detection is rules-based and timestamped — no model is needed to know that something is wrong.",
    records: [
      { label: "Monitor", value: "checkout-api · HTTPS" },
      { label: "Failed probes", value: "3 consecutive", tone: "crit" },
      { label: "Detected", value: "14:32:08 UTC" },
      { label: "Host", value: "prod-web-03" },
    ],
    note:
      "Detection stays deterministic. A recurrence or dependency is linked to the incident before investigation starts.",
  },
  {
    id: "evidence",
    index: "02",
    label: "Evidence",
    title: "The Edge collects bounded, read-only evidence.",
    kind: "Observed",
    tone: "observed",
    summary:
      "The agent runs a fixed set of diagnostic probes on the node: systemd status, journald logs, port state, process health, HTTP response and application log snippets.",
    records: [
      { label: "systemd_status", value: "failed", tone: "crit" },
      { label: "port_status :8443", value: "connection refused", tone: "crit" },
      { label: "journald_logs", value: "exit code 1 at 14:31:52" },
      { label: "process_health", value: "no listener", tone: "crit" },
    ],
    note:
      "Evidence is size-capped, redacted where configured and treated as untrusted data. Collected facts are separated from model reasoning.",
  },
  {
    id: "investigate",
    index: "03",
    label: "Investigate",
    title: "AI correlates the evidence and shows its work.",
    kind: "Inferred",
    tone: "inferred",
    summary:
      "The investigation returns confirmed findings, rejected hypotheses, a probable root cause and a confidence score — with every claim attached to the evidence that supports it.",
    records: [
      { label: "Likely cause", value: "worker exited after unit reload", tone: "accent" },
      { label: "Rejected", value: "memory exhaustion — no pressure" },
      { label: "Confidence", value: "0.92" },
      { label: "Provenance", value: "Autonomous Model Investigation" },
    ],
    note:
      "Deterministic fallback results are labelled separately from model investigations. A hypothesis is never presented as a confirmed fact.",
  },
  {
    id: "propose",
    index: "04",
    label: "Propose",
    title: "A typed remediation proposal, not a shell command.",
    kind: "Proposed",
    tone: "inferred",
    summary:
      "The proposal names an allowlisted action, a target, a risk level and the evidence it depends on. Free-form shell execution is not part of the model's output surface.",
    records: [
      { label: "Action", value: "restart_systemd_service", tone: "accent" },
      { label: "Target", value: "checkout-api @ prod-web-03" },
      { label: "Risk", value: "low · reversible", tone: "ok" },
      { label: "Required check", value: "port + HTTP verification" },
    ],
    note:
      "Proposals are schema-validated and checked against node policy before they can be approved.",
  },
  {
    id: "approve",
    index: "05",
    label: "Approve",
    title: "A human authorizes a specific, bounded action.",
    kind: "Authorized",
    tone: "authorized",
    summary:
      "An authorized operator reviews the evidence and the proposal. The proposer cannot approve their own action, and the authorization is scoped to one target and one time window.",
    records: [
      { label: "Approver", value: "org_admin", tone: "accent" },
      { label: "Separation", value: "proposer ≠ approver" },
      { label: "Authorization", value: "hashed · signed" },
      { label: "Expires", value: "14:47 UTC" },
    ],
    note:
      "Authorization is revalidated immediately before execution. Expired or mismatched approvals are refused.",
  },
  {
    id: "execute",
    index: "06",
    label: "Execute",
    title: "The Edge performs only the approved action.",
    kind: "Executed",
    tone: "system",
    summary:
      "The control plane never runs host commands. The Edge verifies the signed authorization, then runs the allowlisted action inside its restricted execution environment.",
    records: [
      { label: "Runner", value: "restricted node runner" },
      { label: "Action", value: "restart_systemd_service", tone: "accent" },
      { label: "Audit", value: "hash-chained entry", tone: "ok" },
      { label: "Result", value: "exit 0", tone: "ok" },
    ],
    note:
      "Execution is restricted to the approved action and target. The result is recorded before verification begins.",
  },
  {
    id: "verify",
    index: "07",
    label: "Verify",
    title: "Fresh evidence confirms recovery.",
    kind: "Verified",
    tone: "verified",
    summary:
      "A separate check confirms that the service is active, the port is listening and the error rate has returned to baseline across an observation window.",
    records: [
      { label: "systemctl is-active", value: "active", tone: "ok" },
      { label: "Port 8443", value: "listening", tone: "ok" },
      { label: "5xx rate", value: "0.3%", tone: "ok" },
      { label: "Window", value: "5 min observation" },
    ],
    note:
      "A successful command is not accepted as proof of recovery. Verification is evidence-based, and the full loop is added to the audit history.",
  },
] as const;

export const workflowKindTone: Record<
  WorkflowTone,
  { badge: "neutral" | "info" | "accent" | "ok" | "warn"; text: string }
> = {
  observed: { badge: "info", text: "Observed" },
  inferred: { badge: "warn", text: "Inferred" },
  authorized: { badge: "accent", text: "Authorized" },
  system: { badge: "neutral", text: "System" },
  verified: { badge: "ok", text: "Verified" },
};
