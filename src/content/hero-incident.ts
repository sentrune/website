/* Synthetic sample of the Sentrune Manager incident view for the homepage hero.
   Names, statuses and labels mirror the real console (web/src); the record itself
   is illustrative and is never presented as live telemetry.
   The incident is mid-loop: a typed proposal exists, nothing has been approved,
   executed or independently verified. */

/* RBAC identifiers stay canonical; the sample console renders human labels. */
const rbacRoleLabels = {
  org_admin: "Workspace Admin",
} as const;

export const consoleOrg = {
  name: "Sentrune",
  subtitle: rbacRoleLabels.org_admin,
  workspace: "prod-eu-west",
  operator: "On-call responder",
  operatorRole: rbacRoleLabels.org_admin,
} as const;

export const consoleNavGroups = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview", icon: "overview", focus: true },
      {
        id: "infrastructure",
        label: "Infrastructure",
        icon: "infrastructure",
        focus: true,
      },
      {
        id: "incidents",
        label: "Incidents",
        icon: "incidents",
        count: 1,
        countTone: "crit" as const,
        active: true,
        focus: true,
      },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    items: [
      {
        id: "approvals",
        label: "Approvals",
        icon: "approvals",
        count: 1,
        countTone: "warn" as const,
        focus: true,
      },
      { id: "audit", label: "Audit log", icon: "audit", focus: false },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    items: [
      {
        id: "investigations",
        label: "AI investigations",
        icon: "investigations",
        focus: true,
      },
    ],
  },
] as const;

export const consoleRecentChats = [
  "Diagnose #2481",
  "Review rmd-117",
  "Verify web-edge-03",
  "Inspect #2476",
  "Approval 9014",
] as const;

export const consoleIncident = {
  id: "2481",
  severity: "critical",
  status: "open",
  title: "HTTPS worker exited during reload on web-edge-03",
  rule: "nginx.service",
  server: "web-edge-03",
  firedAt: "14:31:52 UTC",
  occurrences: 4,
} as const;

export const incidentJourney = [
  {
    id: "detection",
    label: "Detection",
    status: "Incident recorded",
    guidance:
      "The detection identifies this incident; it does not establish a root cause.",
  },
  {
    id: "evidence",
    label: "Evidence",
    status: "Evidence recorded",
    guidance:
      "Review the incident timeline and the diagnostic observations saved with it.",
  },
  {
    id: "investigation",
    label: "Investigation",
    status: "Report recorded",
    guidance:
      "An initial diagnosis is not authorization to act.",
  },
  {
    id: "proposal",
    label: "Proposal",
    status: "Proposal recorded",
    guidance:
      "Only a saved proposal describes an action that can be reviewed for approval.",
  },
  {
    id: "approval",
    label: "Approval",
    status: "Pending approval",
    guidance:
      "An administrator decision is needed. Sign-off and execution are separate.",
    current: true,
  },
  {
    id: "execution",
    label: "Execution",
    status: "Not executed",
    guidance:
      "A completed action is not evidence of independently verified recovery.",
  },
  {
    id: "verification",
    label: "Verification",
    status: "Not started",
    guidance:
      "Recovery is not confirmed. No independent verification record exists yet.",
  },
] as const;

export const investigationReport = {
  label: "Probable root cause (AI hypothesis, not verified)",
  summary:
    "Reload socket race on :443. The incoming worker exited while the previous worker was still draining. Configuration, certificate and disk issues are ruled out.",
  evidence: [
    {
      step: 1,
      observedAt: "14:32:09",
      tool: "systemctl show -p ActiveState -p SubState -p Result nginx.service",
      output: "ActiveState=failed, SubState=failed, Result=exit-code",
    },
    {
      step: 2,
      observedAt: "14:32:09",
      tool: "journalctl -u nginx -n 4 --no-pager",
      output: "bind() to 0.0.0.0:443 failed (98: Address already in use)",
    },
    {
      step: 3,
      observedAt: "14:32:10",
      tool: "nginx -t",
      output: "configuration syntax is ok",
    },
    {
      step: 4,
      observedAt: "14:32:11",
      tool: "ss -tlnp sport = :443",
      output: "0 listeners on :443",
    },
    {
      step: 5,
      observedAt: "14:32:11",
      tool: "openssl x509 -enddate -noout -in /etc/nginx/tls/server.crt",
      output: "notAfter=Feb 07 2027 GMT, 64 days remaining",
    },
    {
      step: 6,
      observedAt: "14:32:12",
      tool: "df -Ph / /var/log",
      output: "/ 31% used, /var/log 34% used",
    },
  ],
  note:
    "Observed items are tool results Sentrune recorded. The root cause is an AI inference; verify it before acting.",
} as const;

export const governedRemediation = {
  action: "Restart the systemd service",
  proposalStatus: "Pending approval",
  approvalStatus: "Pending",
  decision: "Awaiting administrator decision",
  proposalId: "rmd-117",
  approvalId: "9014",
  workspace: consoleOrg.workspace,
  targetHost: "web-edge-03",
  targetUnit: "nginx.service",
  riskClass: "destructive",
  blastRadius: "one service",
  proposedAt: "14:32:12 UTC",
  expiresAt: "14:39:12 UTC",
  maintenanceWindow: "Not configured on this proposal",
  signers: "0 of 2 Workspace Admins",
  verification: "No independent verification record",
  actionHash: "sha256:8f3c…a91d",
  authorizationHash: "Not issued",
  note: "A recorded decision does not prove execution or recovery.",
} as const;

export const incidentRoom = [
  {
    id: "m1",
    author: "Manager",
    role: "Manager",
    at: "14:32:08",
    tone: "accent" as const,
    text: "Incident #2481 correlated. Evidence recorded from web-edge-03.",
  },
  {
    id: "m2",
    author: "Investigator",
    role: "Investigator",
    at: "14:32:12",
    tone: "warn" as const,
    text: "Probable root cause: reload socket race on :443. Proposal rmd-117 is prepared for approval.",
  },
  {
    id: "m3",
    author: "On-call responder",
    role: "Approver",
    at: "14:32:14",
    tone: "neutral" as const,
    text: "Checking the target, blast radius and expiry before I approve.",
  },
  {
    id: "m4",
    author: "Manager",
    role: "Manager",
    at: "14:32:15",
    tone: "neutral" as const,
    text: "Approval is pending. No execution has been dispatched.",
  },
] as const;

export const heroFootnotes = [
  {
    title: "Autonomous investigation",
    detail: "Evidence-grounded AI investigation with cited probes.",
  },
  {
    title: "Human-approved remediation",
    detail: "Typed actions require a distinct human approver.",
  },
  {
    title: "Verified recovery",
    detail: "Fresh probes confirm recovery, not an exit code.",
  },
] as const;
