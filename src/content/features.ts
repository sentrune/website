export type FeatureGroupId = "monitoring" | "investigation" | "governance";

export const featureGroups: ReadonlyArray<{
  id: FeatureGroupId;
  title: string;
  description: string;
}> = [
  {
    id: "monitoring",
    title: "Linux monitoring and diagnostics",
    description:
      "How Sentrune discovers supported Linux services, detects failures deterministically and gathers bounded evidence.",
  },
  {
    id: "investigation",
    title: "AI investigation and recovery verification",
    description:
      "How collected evidence is turned into cited root-cause analysis and verified after an approved fix.",
  },
  {
    id: "governance",
    title: "Remediation controls, audit and connectivity",
    description:
      "How human approvals constrain host execution, link every decision to an audit trail and keep host connections outbound-only.",
  },
];

export type Feature = {
  id: string;
  index: string;
  group: FeatureGroupId;
  title: string;
  summary: string;
  supports: string;
  requires: string;
  limits: string;
  scope: string;
};

export const features: readonly Feature[] = [
  {
    id: "monitoring",
    index: "1",
    group: "monitoring",
    title: "Infrastructure monitoring and service discovery",
    summary:
      "Discovers Linux services on customer-owned hosts and tracks service state, listening ports, process presence and HTTP health endpoints.",
    supports:
      "systemd units, TCP listener checks, process checks and declared HTTP health probes.",
    requires:
      "Edge agent installed on each Linux host and enrolled into a Sentrune workspace.",
    limits:
      "Collects bounded diagnostics only; does not replace full-stack metrics, APM or log aggregation.",
    scope: "systemd · ports · processes · HTTP",
  },
  {
    id: "detection",
    index: "2",
    group: "monitoring",
    title: "Incident detection",
    summary:
      "Correlates failing host and endpoint probes into a single timestamped, workspace-scoped incident instead of paging on every symptom.",
    supports:
      "Deterministic rules-based checks with recurrence tracking and host/service attribution.",
    requires:
      "Configured service health checks and active outbound reporting from Edge.",
    limits:
      "Detection is strictly rules-based and does not rely on model inference to open incidents.",
    scope: "deterministic · correlated · workspace-scoped",
  },
  {
    id: "evidence",
    index: "3",
    group: "monitoring",
    title: "Diagnostic evidence",
    summary:
      "Captures a fixed, read-only diagnostic bundle at incident time so operators and AI start from timestamped probe output rather than guesswork.",
    supports:
      "systemd_status, journald_logs, port_status, process_health, http_health and app_log.",
    requires:
      "Declared unit names, ports, endpoints or allowlisted log paths for the monitored service.",
    limits:
      "Output is size-capped, redacted where configured and fenced as untrusted data; no arbitrary file reads.",
    scope: "read-only · size-capped · redacted",
  },
  {
    id: "investigation",
    index: "4",
    group: "investigation",
    title: "Autonomous investigation",
    summary:
      "Evaluates collected probes to propose a probable root cause, retain supporting evidence and record ruled-out explanations with confidence.",
    supports:
      "Cited probe references, falsified causes, confidence level and deterministic fallback labeling.",
    requires:
      "A collected diagnostic bundle from Edge; pilot investigations are managed with the Sentrune team.",
    limits:
      "A model finding never authorizes host execution; BYO-AI and standalone shared workers are not available today.",
    scope: "cited probes · falsified causes · pilot-managed",
  },
  {
    id: "verification",
    index: "5",
    group: "investigation",
    title: "Independent recovery verification",
    summary:
      "Re-checks service state, port binding and HTTP health across an observation window after an action runs before marking recovery verified.",
    supports:
      "Multi-pass post-execution probes across unit status, socket state and endpoint error rates.",
    requires:
      "Declared verification criteria attached to the proposed remediation.",
    limits:
      "No automatic rollback is claimed; if any verification pass fails, the incident stays open for human review.",
    scope: "multi-pass · fresh probes · no auto-rollback",
  },
  {
    id: "remediation",
    index: "6",
    group: "governance",
    title: "Governed remediation",
    summary:
      "Converts recommended fixes into typed, allowlisted proposals with explicit target scope and risk. Execution stays blocked until an authorized human approves.",
    supports:
      "Allowlisted typed actions (such as systemd service restarts) enforced inside Edge's restricted runner.",
    requires:
      "A distinct Workspace Admin or authorized approver signing a short-lived execution grant.",
    limits:
      "Free-form shell access is disabled; self-approval is refused and expired grants never auto-refresh.",
    scope: "allowlisted actions · proposer ≠ approver · HMAC grant",
  },
  {
    id: "audit",
    index: "7",
    group: "governance",
    title: "Audit and operational history",
    summary:
      "Links detection signals, probe outputs, AI findings, human approvals, execution results and verification into one append-only record.",
    supports:
      "Tamper-evident, hash-chained audit entries with operator identity attached to every write decision.",
    requires:
      "Authenticated workspace identity and normal incident execution through Manager and Edge.",
    limits:
      "Covers Sentrune-monitored incidents and actions; does not ingest external terminal sessions.",
    scope: "append-only · hash-chained · operator attribution",
  },
  {
    id: "connectivity",
    index: "8",
    group: "governance",
    title: "Secure Edge connectivity",
    summary:
      "Connects customer-owned Linux hosts to Sentrune via a Go-native systemd agent that dials outbound through Frontier.",
    supports:
      "Outbound-only TLS sessions, single-use hashed enrollment tokens and Edge-side grant revalidation.",
    requires:
      "Outbound HTTPS/TLS connectivity from the Linux host to Frontier.",
    limits:
      "Supports Linux hosts running systemd; no inbound port or SSH credential is accepted or used.",
    scope: "outbound TLS · zero inbound ports · Go systemd agent",
  },
];

export const plannedFeatures = [
  {
    title: "Bring your own AI",
    status: "In development · not in current pilot",
    description:
      "Connect a preferred model provider or workspace-scoped key instead of pilot-managed investigation capacity.",
  },
  {
    title: "Customer-owned execution",
    status: "In development · not in current pilot",
    description:
      "Run investigation and execution workers directly inside infrastructure your organization controls.",
  },
  {
    title: "Dedicated capacity",
    status: "Planned · commercial model in design",
    description:
      "Reserve dedicated investigation and execution capacity for larger multi-workspace Linux estates.",
  },
] as const;
