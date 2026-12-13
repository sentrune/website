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
    title: "Role-based authorization and operator separation",
    summary:
      "Company roles (owner/admin), workspace roles (org_admin/member/viewer) and platform operator accounts are strictly separated. Company roles do not grant workspace incident or Edge access without membership, platform operators cannot enter customer workspaces, and proposers cannot approve their own actions.",
    mechanism: "company owner / admin · workspace org_admin / member / viewer · operator entry refused",
  },
  {
    index: "3",
    title: "Approval integrity",
    summary:
      "Approval binds one action to one target and one time window. The authorization is hashed and signed, and customer workspace remediation, restore, deploy and runbook grants require two distinct non-proposer Workspace Admin signatures.",
    mechanism: "authorization hash · HMAC signature · expiry · 2 distinct org_admin signers",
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
    title: "Tamper-evident audit and scoped readback",
    summary:
      "Approvals, execution receipts, verification results and workspace admin mutations are appended to an HMAC hash-chained audit ledger. Workspace Admins verify chain continuity within their workspace while platform operators see metadata-only platform events. Missing integrity configuration fails closed rather than silently disabling the chain.",
    mechanism: "append-only · HMAC hash chain · anchor/head verify · scoped readback",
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

export const auditVerificationSample = {
  workspace: "prod-eu-west",
  route: "/settings/audit",
  retention: "180-day retention",
  chain: {
    status: "Intact (Enabled)",
    span: "AnchorSeq 1 → HeadSeq 65",
    scope: "Workspace-scoped readback only · operator metadata isolated on /admin/audit",
  },
  entries: [
    {
      seq: "#65",
      at: "14:36:14Z",
      actor: "verifier (system)",
      role: "read-only",
      action: "verification.verified",
      resource: "remediation / rmd-117",
      status: "success",
    },
    {
      seq: "#64",
      at: "14:34:08Z",
      actor: "edge-agent (web-edge-03)",
      role: "edge",
      action: "remediation.executed",
      resource: "service / nginx.service",
      status: "success",
    },
    {
      seq: "#63",
      at: "14:33:48Z",
      actor: "ops-lead-2 + oncall-1",
      role: "2× org_admin",
      action: "approval.signed",
      resource: "grant / #9014",
      status: "success",
    },
    {
      seq: "#62",
      at: "14:12:03Z",
      actor: "ops-lead-1",
      role: "org_admin",
      action: "edge.enrollment_redeemed",
      resource: "edge / web-edge-03",
      status: "success",
    },
  ],
  caveat:
    "The hash chain is tamper-evident within database retention bounds rather than an immutable WORM store. External WORM checkpoints and general non-transaction audit emission hardening remain in progress.",
} as const;

export const authorityMatrix = [
  {
    principal: "Company Owner / Admin",
    scope: "Company Account (/company/*)",
    allowed:
      "Create, rename and archive Workspaces; manage Company AI funding policy and read Company-level usage totals.",
    refused:
      "Cannot view Workspace incidents, Edges or Secrets Vault without explicit Workspace membership.",
  },
  {
    principal: "Workspace Admin (org_admin)",
    scope: "Assigned Workspace (/devices, /apps, /approvals, /settings/audit)",
    allowed:
      "Enroll Edges, configure service monitors and threshold rules, manage write-only secrets, dual-sign remediation grants and verify the workspace audit chain.",
    refused:
      "Cannot approve own proposals, cannot sign for another Workspace and cannot access other Companies.",
  },
  {
    principal: "Member / Viewer",
    scope: "Assigned Workspace (/home, /alerts, /apps)",
    allowed:
      "Query the interactive AI Engineer (/home), collaborate in incident threads and inspect services. Members can trigger investigations and ack/silence alerts.",
    refused:
      "Viewers are strictly read-only. Neither Member nor Viewer can enroll Edges, write secrets or sign remediation grants.",
  },
  {
    principal: "Platform Operator",
    scope: "Platform Control (/admin/*)",
    allowed:
      "Provision customer accounts, inspect platform health and review metadata-only platform audit records (/admin/audit).",
    refused:
      "Blocked from entering customer Workspaces, reading customer Secrets Vaults, viewing Workspace incident payloads or signing customer approvals.",
  },
] as const;

export const securityNonClaims = [
  "No SOC 2, ISO 27001 or external security audit is claimed today.",
  "No production deployment guarantees, uptime SLAs or automatic rollback are promised.",
  "Audit history is tamper-evident within database retention bounds (not immutable WORM storage); external WORM checkpoints and general non-transaction Emit hardening remain in progress.",
  "Controls described here have been exercised in private preview and remain under active hardening.",
] as const;
