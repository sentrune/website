export type FeatureGroupId =
  | "monitoring"
  | "investigation"
  | "governance"
  | "operations";

export const featureGroups: ReadonlyArray<{
  id: FeatureGroupId;
  title: string;
  description: string;
}> = [
  {
    id: "monitoring",
    title: "Monitoring and incident intake",
    description:
      "How Sentrune discovers supported Linux services, detects failures deterministically and gathers bounded evidence.",
  },
  {
    id: "investigation",
    title: "Coordinated AI investigation",
    description:
      "How a coordinator and specialist agents turn evidence into a critiqued root cause, and how recovery is verified.",
  },
  {
    id: "governance",
    title: "Governed remediation and audit",
    description:
      "How a proposal is safety-reviewed, approved by a human, executed on your host and recorded without granting the model production authority.",
  },
  {
    id: "operations",
    title: "Linux operations and connectivity",
    description:
      "How the Edge agent connects outbound, what it can observe on your host and what stays inside your infrastructure.",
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
    title: "Coordinated investigation",
    summary:
      "A default AI coordinator classifies the incident, decides when specialist delegation is useful, dispatches agents through a controlled tool surface and reconciles their findings into one investigation.",
    supports:
      "Conditional delegation by operational domain, evidence handoff between agents and a single coordinated synthesis.",
    requires:
      "An open incident and a collected diagnostic bundle from Edge.",
    limits:
      "The coordinator cannot approve or execute a host change, and not every specialist runs on every incident.",
    scope: "conditional routing · one synthesis · read-only tools",
  },
  {
    id: "specialists",
    index: "5",
    group: "investigation",
    title: "Specialist diagnostic agents",
    summary:
      "Six specialist personas cover causality, reliability, services, compute, network and storage, each working with a constrained read-only tool set.",
    supports:
      "Incident investigator, SRE and observability, operations, compute, network and storage specialists selected by domain.",
    requires:
      "Evidence relevant to the specialist's domain; the coordinator chooses which agents to dispatch.",
    limits:
      "Specialists cannot mutate hosts, widen their permissions or query outside their allowlisted tools.",
    scope: "6 domains · read-only · domain-selected",
  },
  {
    id: "critique",
    index: "6",
    group: "investigation",
    title: "Diagnosis critique",
    summary:
      "For critical-severity investigations, a critic audits root-cause conclusions and the causal chain against the evidence already supplied.",
    supports:
      "Supported or unsupported verdicts, challenged causal claims and evidence-gap reporting.",
    requires:
      "A completed root-cause analysis and the incident evidence bundle; invoked for critical severity.",
    limits:
      "Read-only and evidence-bounded; the critic cannot fetch new host data or review proposed changes.",
    scope: "critical severity · read-only audit",
  },
  {
    id: "verification",
    index: "7",
    group: "investigation",
    title: "Independent recovery verification",
    summary:
      "A separate verifier re-checks service state, port binding and HTTP health across an observation window after an action runs before marking recovery verified.",
    supports:
      "Multi-pass post-execution probes across unit status, socket state and endpoint error rates.",
    requires:
      "Declared verification criteria attached to the proposed remediation.",
    limits:
      "The verifier can only verify; it cannot mutate, roll back or close an incident whose checks fail.",
    scope: "multi-pass · fresh probes · no auto-rollback",
  },
  {
    id: "remediation",
    index: "8",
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
    id: "action-review",
    index: "9",
    group: "governance",
    title: "Second-pass action review",
    summary:
      "Before a proposed change enters human approval, a separate reviewer checks the evidence behind it, the exact target, the blast radius and the rollback or fail-closed consequence.",
    supports:
      "Approve-to-human-approval or reject decisions on higher-risk changes, with reasons and evidence references.",
    requires:
      "A typed proposal plus root-cause and critic context; runs before human approval or execution.",
    limits:
      "Reviewer approval never bypasses the human gate, and the reviewer cannot execute a change.",
    scope: "reviewer ≠ critic · human gate preserved",
  },
  {
    id: "audit",
    index: "10",
    group: "governance",
    title: "Audit and operational history",
    summary:
      "Links detection signals, probe outputs, agent findings, human approvals, execution results and verification into one append-only record.",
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
    index: "11",
    group: "operations",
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
