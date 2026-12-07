export type SecurityControl = {
  index: string;
  title: string;
  summary: string;
  mechanism: string;
};

export const securityControls: readonly SecurityControl[] = [
  {
    index: "1",
    title: "Workspace and tenant isolation",
    summary:
      "Tenant identity is derived from authenticated claims, not from anything the client sends. Cross-workspace requests fail rather than falling back to a default organization.",
    mechanism: "authenticated claims · tenant-scoped queries · 404 on cross-tenant",
  },
  {
    index: "2",
    title: "Role-based authorization",
    summary:
      "Platform roles and organization roles are separate. The person who proposes a remediation cannot be the person who approves it.",
    mechanism: "platform admin / user / viewer · org_admin / member / viewer",
  },
  {
    index: "3",
    title: "Approval integrity",
    summary:
      "Approval binds one action to one target and one time window. The authorization is hashed and signed, and destructive actions can require a second signature.",
    mechanism: "authorization hash · HMAC signature · expiry · dual sign",
  },
  {
    index: "4",
    title: "Restricted execution",
    summary:
      "The Edge runs allowlisted actions inside a restricted runner. The control plane never executes host commands directly.",
    mechanism: "action allowlist · scope checks · node policy · revalidation",
  },
  {
    index: "5",
    title: "Replay prevention",
    summary:
      "Execution authorization is time-bounded and nonce-bound. A captured approval cannot be replayed later or against a different target.",
    mechanism: "short window · unique nonce · canonical request hash",
  },
  {
    index: "6",
    title: "Tamper-evident audit",
    summary:
      "Write actions, approvals and verification results are appended to a hash-chained audit record. Missing integrity configuration fails closed rather than silently disabling the chain.",
    mechanism: "append-only · HMAC hash chain · operator attribution",
  },
  {
    index: "7",
    title: "Edge enrollment and connectivity",
    summary:
      "Agents dial outbound through the tunnel broker, so no inbound host port is required. Enrollment tokens are single-use, time-limited and stored only as hashes.",
    mechanism: "outbound-only TLS · single-use token · hashed at rest",
  },
];

export const dataHandlingBoundaries = [
  {
    question: "What host information leaves your environment",
    answer:
      "Only bounded outputs from six fixed read-only probes (systemd_status, journald_logs, port_status, process_health, http_health and app_log). Continuous telemetry streams, arbitrary filesystem reads and memory dumps are not collected.",
    detail: "6 fixed probes · bounded payloads · no arbitrary file reads",
  },
  {
    question: "How sensitive logs are redacted and fenced",
    answer:
      "Probe payloads are size-capped and redacted for configured sensitive patterns before analysis. Returned output is fenced as untrusted data so log lines cannot issue commands or alter agent permissions.",
    detail: "size-capped · configured redaction · untrusted-output fencing",
  },
  {
    question: "What data is sent to an AI model",
    answer:
      "Only the bounded, redacted diagnostic bundle and declared service context needed to evaluate root cause. The model never receives host SSH access, arbitrary file access or signing credentials to execute actions.",
    detail: "redacted evidence only · no shell · no execution credentials",
  },
  {
    question: "Provider credentials and retention status",
    answer:
      "Pilot investigations run in team-managed capacity, so customers do not upload AI provider credentials in the pilot today; customer-managed BYO-AI key workflows are in development. Retention schedules and deletion commitments for commercial releases are finalized directly with pilot teams.",
    detail: "pilot-managed compute · BYO-AI in development · retention terms confirmed at onboarding",
  },
] as const;

export const enforcementBoundaries = [
  {
    component: "Manager",
    role: "Control plane",
    enforces:
      "Authenticated tenant claims, workspace RBAC, proposer ≠ approver rules, HMAC authorization signing and the append-only audit chain.",
  },
  {
    component: "Frontier",
    role: "Tunnel broker",
    enforces:
      "Authenticated outbound-only TLS session brokering so neither Manager nor Edge requires an inbound host port.",
  },
  {
    component: "Edge",
    role: "Linux agent",
    enforces:
      "Single-use hashed enrollment, bounded read-only probes, local node policy checks, grant revalidation and restricted action execution.",
  },
] as const;

export const securityNonClaims = [
  "No SOC 2, ISO 27001 or external security audit is claimed today.",
  "No production deployment guarantees, uptime SLAs or automatic rollback are promised.",
  "Controls described here have been exercised in private preview and remain under active hardening.",
] as const;
