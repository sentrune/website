export type WorkflowTone =
  | "observed"
  | "inferred"
  | "coordinated"
  | "critiqued"
  | "authorized"
  | "system"
  | "reviewed"
  | "verified";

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
    index: "1",
    label: "Detect",
    title: "A check fails, and an incident opens.",
    kind: "Deterministic",
    tone: "system",
    summary:
      "Health probes on the Edge notice that nginx is no longer serving HTTPS. Detection is rules-based and timestamped — no model is needed to know that something is wrong.",
    records: [
      { label: "Monitor", value: "nginx · HTTPS :443" },
      { label: "Failed probes", value: "3 consecutive", tone: "crit" },
      { label: "Detected", value: "14:32:08 UTC" },
      { label: "Host", value: "web-edge-03" },
    ],
    note:
      "Detection stays deterministic. A recurrence or dependency is linked to the incident before investigation starts.",
  },
  {
    id: "evidence",
    index: "2",
    label: "Evidence",
    title: "The Edge collects bounded, read-only evidence.",
    kind: "Observed",
    tone: "observed",
    summary:
      "The agent runs a fixed set of diagnostic probes on the node: unit state, journald excerpt, configuration test, socket state, certificate expiry and filesystem pressure.",
    records: [
      { label: "systemd_status", value: "failed · exit 1", tone: "crit" },
      { label: "port_status :443", value: "connection refused", tone: "crit" },
      { label: "journald_logs", value: "reload at 14:31:52" },
      { label: "process_health", value: "no listener" },
    ],
    note:
      "Evidence is size-capped, redacted where configured and treated as untrusted data. Collected facts are separated from model reasoning.",
  },
  {
    id: "delegate",
    index: "3",
    label: "Delegate",
    title: "The coordinator dispatches only the specialists it needs.",
    kind: "Coordinated",
    tone: "coordinated",
    summary:
      "The coordinator classifies the incident as a service failure on one host. Operations and network specialists are relevant to a service that stopped listening; the investigator leads causal correlation. Compute, storage and SRE are not dispatched.",
    records: [
      { label: "Classification", value: "Service failure · single host" },
      { label: "Dispatched", value: "Operations · Network · Investigator", tone: "accent" },
      { label: "Not dispatched", value: "Compute · Storage · SRE" },
      { label: "Tools", value: "Read-only specialist allowlist" },
    ],
    note:
      "Delegation is conditional. The roster is not a fixed team that runs on every incident, and no specialist can widen its own tool access.",
  },
  {
    id: "investigate",
    index: "4",
    label: "Investigate",
    title: "Specialist findings return to one causal chain.",
    kind: "Inferred",
    tone: "inferred",
    summary:
      "Each specialist returns findings with evidence identifiers. The coordinator reconciles them into a probable root cause, rejected alternatives and a confidence score — with every claim attached to the evidence that supports it.",
    records: [
      { label: "OPS-1", value: "nginx.service failed · exit 1", tone: "warn" },
      { label: "NET-1", value: ":443 free · certificate valid" },
      { label: "Likely cause", value: "reload dropped the listener", tone: "accent" },
      { label: "Confidence", value: "0.91" },
    ],
    note:
      "A hypothesis is never presented as a confirmed fact. Deterministic fallback results are labelled separately from model investigation.",
  },
  {
    id: "critique",
    index: "5",
    label: "Critique",
    title: "A critic audits a critical-severity diagnosis.",
    kind: "Audited",
    tone: "critiqued",
    summary:
      "After root-cause analysis, critical-severity incidents receive a critic pass. The critic checks the causal chain against the evidence already supplied, challenges unsupported conclusions and reports evidence gaps without querying external systems.",
    records: [
      { label: "Trigger", value: "Severity ≥ critical" },
      { label: "Verdict", value: "Supported by supplied evidence", tone: "ok" },
      { label: "Evidence gaps", value: "None severe" },
      { label: "Access", value: "Read-only · no external queries" },
    ],
    note:
      "The critic reviews diagnosis quality, not the proposed change. It cannot fetch new host data or authorize anything.",
  },
  {
    id: "propose",
    index: "6",
    label: "Propose",
    title: "A typed remediation proposal, not a shell command.",
    kind: "Proposed",
    tone: "inferred",
    summary:
      "The proposal names an allowlisted action, a target, a risk level and the recovery checks it depends on. Free-form shell execution is not part of the model's output surface.",
    records: [
      { label: "Action", value: "restart_systemd_service", tone: "accent" },
      { label: "Target", value: "nginx.service @ web-edge-03" },
      { label: "Risk", value: "destructive · one unit", tone: "warn" },
      { label: "Required check", value: "port + HTTP verification" },
    ],
    note:
      "Proposals are schema-validated and checked against node policy before they can be reviewed or approved.",
  },
  {
    id: "review",
    index: "7",
    label: "Review",
    title: "A separate reviewer checks scope and safety.",
    kind: "Reviewed",
    tone: "reviewed",
    summary:
      "Before a change can enter human approval, a reviewer verifies that the action is minimal, the target is exact, the blast radius is acceptable and rollback or fail-closed consequences are understood. A rejection stops the proposal.",
    records: [
      { label: "Reviewer", value: "Separate from proposer and critic" },
      { label: "Decision", value: "Forward for human approval", tone: "ok" },
      { label: "Blast radius", value: "One unit · one host" },
      { label: "Bypass", value: "Never · human gate still required" },
    ],
    note:
      "The reviewer can reject the proposal or send it to a human approver. Only the human approver can authorize execution.",
  },
  {
    id: "approve",
    index: "8",
    label: "Approve",
    title: "Two distinct administrators authorize a bounded action.",
    kind: "Authorized",
    tone: "authorized",
    summary:
      "Customer workspace remediation requires signatures from two distinct Workspace Admins (never the proposer), scoped to one target and one short time window.",
    records: [
      { label: "Approvers", value: "2 distinct org_admin signers", tone: "accent" },
      { label: "Separation", value: "proposer ≠ signers · distinct IDs" },
      { label: "Authorization", value: "hashed · signed", tone: "accent" },
      { label: "Expires", value: "14:39 UTC" },
    ],
    note:
      "Authorization is revalidated immediately before execution. Single-signer, expired or mismatched approvals are refused, not refreshed.",
  },
  {
    id: "execute",
    index: "9",
    label: "Execute",
    title: "The Edge performs only the approved repair.",
    kind: "Executed",
    tone: "system",
    summary:
      "The control plane never runs host commands. The Edge verifies the signed authorization, then runs the allowlisted action inside its restricted execution environment. Verification is a separate phase.",
    records: [
      { label: "Runner", value: "restricted node runner" },
      { label: "Action", value: "restart_systemd_service", tone: "accent" },
      { label: "Audit", value: "hash-chained entry", tone: "ok" },
      { label: "Result", value: "exit 0", tone: "ok" },
    ],
    note:
      "Execution is restricted to the approved action and target. The result is recorded before any recovery claim is made.",
  },
  {
    id: "verify",
    index: "10",
    label: "Verify",
    title: "A separate verifier confirms recovery.",
    kind: "Verified",
    tone: "verified",
    summary:
      "A verifier worker re-checks service state, port binding and endpoint health across an observation window. It can only verify: it cannot restart, roll back or mutate the host.",
    records: [
      { label: "systemctl is-active", value: "active", tone: "ok" },
      { label: "Port 443", value: "LISTEN · expected PID", tone: "ok" },
      { label: "/healthz", value: "200 across 4 passes", tone: "ok" },
      { label: "Window", value: "120s observation" },
    ],
    note:
      "A successful command is not accepted as proof of recovery. If any pass fails, the incident stays open for human review; automatic rollback is not claimed.",
  },
] as const;

export const workflowKindTone: Record<
  WorkflowTone,
  { badge: "neutral" | "info" | "accent" | "ok" | "warn"; text: string }
> = {
  observed: { badge: "info", text: "Observed" },
  inferred: { badge: "warn", text: "Inferred" },
  coordinated: { badge: "info", text: "Coordinated" },
  critiqued: { badge: "warn", text: "Audited" },
  authorized: { badge: "accent", text: "Authorized" },
  system: { badge: "neutral", text: "System" },
  reviewed: { badge: "info", text: "Reviewed" },
  verified: { badge: "ok", text: "Verified" },
};
