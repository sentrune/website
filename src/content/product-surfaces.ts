/* Static data for the marketing product surfaces. Every record is synthetic and
   mirrors the shapes used by the authenticated console: incident journey,
   evidence identifiers, governed remediation facts and verification passes. */

export const surfaceOrg = {
  workspace: "prod-eu-west",
  plan: "Workspace Admin",
  operator: "On-call responder",
  initials: "DM",
  edge: "sentrune-edge · outbound TLS",
} as const;

export const surfaceNav = [
  {
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview" },
      { id: "infrastructure", label: "Infrastructure" },
      { id: "topology", label: "Topology" },
      { id: "services", label: "Services" },
    ],
  },
  {
    label: "Operations",
    items: [
      { id: "incidents", label: "Incidents", count: "1", active: true },
      { id: "approvals", label: "Approvals", count: "1", warn: true },
      { id: "investigations", label: "AI investigations" },
      { id: "audit", label: "Audit log" },
    ],
  },
] as const;

export const surfaceIncident = {
  id: "2481",
  displayId: "INC-2481",
  severity: "Critical",
  status: "Open",
  service: "nginx.service",
  host: "web-edge-03",
  workspace: surfaceOrg.workspace,
  title: "HTTPS worker exited during reload on web-edge-03",
  detectedAt: "14:32:08 UTC",
  firedAt: "14:31:52 UTC",
  occurrences: 4,
  edge: surfaceOrg.edge,
  journey: [
    ["01", "Detection", "recorded", "done"],
    ["02", "Evidence", "recorded", "done"],
    ["03", "Investigation", "report recorded", "done"],
    ["04", "Proposal", "rmd-117 recorded", "done"],
    ["05", "Approval", "pending", "current"],
    ["06", "Execution", "blocked 14:32", ""],
    ["07", "Verification", "not started", ""],
  ] as const,
  diagnosis: {
    label: "AI hypothesis · not verified",
    title: "Reload socket race on :443",
    confidence: 0.91,
    summary:
      "The incoming worker exited while the previous worker was still draining. Configuration, certificate and disk causes are ruled out by recorded probes.",
    citation: "INV-1 · E-02 / OPS-1 · E-01 / NET-1 · E-04",
  },
  evidence: [
    {
      id: "E-01",
      probe: "systemctl show -p ActiveState -p SubState -p Result nginx.service",
      output: "ActiveState=failed, SubState=failed, Result=exit-code",
      at: "14:32:09Z",
      tone: "crit",
    },
    {
      id: "E-02",
      probe: "journalctl -u nginx -n 4 --no-pager",
      output:
        "bind() to 0.0.0.0:443 failed (98: Address already in use); worker exited 1",
      at: "14:32:09Z",
      tone: "crit",
    },
    {
      id: "E-03",
      probe: "nginx -t",
      output: "configuration file /etc/nginx/nginx.conf test is successful",
      at: "14:32:10Z",
      tone: "ok",
    },
    {
      id: "E-04",
      probe: "ss -tlnp sport = :443",
      output: "0 listeners (draining worker exited; port 443 unbound)",
      at: "14:32:11Z",
      tone: "warn",
    },
    {
      id: "E-05",
      probe: "openssl x509 -enddate -noout -in /etc/nginx/tls/server.crt",
      output: "notAfter=Feb 07 2027 GMT · 64 days remaining",
      at: "14:32:11Z",
      tone: "ok",
    },
    {
      id: "E-06",
      probe: "df -Ph / /var/log",
      output: "/ 31% used · /var/log 34% used · 41G available",
      at: "14:32:12Z",
      tone: "ok",
    },
  ],
  timeline: [
    ["14:31:52Z", "Reload event", "systemd reloads nginx.service during config sync", "info"],
    ["14:32:08Z", "Unit failed", "active → failed · exit-code 1", "crit"],
    ["14:32:09Z", "Listener lost", "0.0.0.0:443 absent · connect refused", "crit"],
    ["14:32:10Z", "Health failed", "3 consecutive /healthz failures · 502", "warn"],
  ],
  facts: [
    ["Service", "nginx.service"],
    ["Host", "web-edge-03 · Ubuntu 24.04"],
    ["Workspace", surfaceOrg.workspace],
    ["Detected", "14:32:08 UTC"],
    ["Occurrences", "4 in 6 minutes"],
    ["Transport", "Outbound TLS · no inbound port"],
  ],
  proposal: {
    id: "rmd-117",
    action: "restart_systemd_service",
    target: "web-edge-03 · nginx.service",
    risk: "Destructive",
    blast: "One service",
    expires: "14:39:12 UTC",
    state: "Awaiting two-person approval",
    snapshotAt: "14:33:12 UTC",
    grant: "0 of 2 signers · none",
  },
} as const;

export const surfaceApproval = {
  id: "9014",
  proposalId: "rmd-117",
  state: "Pending (0 / 2)",
  kind: "Remediation approval",
  title: "Restart nginx.service on web-edge-03",
  subtitle:
    "The reviewer checked the proposal. Two distinct non-proposer Workspace Admins must authorize this action for the specified window.",
  envelope: [
    ["Action", "restart_systemd_service"],
    ["Exact target", "web-edge-03 · nginx.service"],
    ["Risk class", "Destructive (server-derived)"],
    ["Blast radius", "One service"],
    ["Proposed at", "14:32:12 UTC"],
    ["Expires at", "14:39:12 UTC"],
    ["Maintenance window", "Not configured"],
    ["Action hash", "sha256:8f3c…a91d"],
    ["Grant", "0 of 2 signers · not issued"],
  ],
  chain: [
    {
      actor: "Policy check",
      detail: "Typed action, allowlisted target, workspace scope.",
      state: "passed",
      tone: "ok",
    },
    {
      actor: "Critic",
      detail: "Critical-severity RCA audited against supplied evidence.",
      state: "supported",
      tone: "ok",
    },
    {
      actor: "Reviewer",
      detail: "Scope, risk, blast radius and rollback consequence checked.",
      state: "checked",
      tone: "ok",
    },
    {
      actor: "Human approvers (2)",
      detail: "Two distinct non-proposer Workspace Admins must sign this exact proposal and window.",
      state: "0 / 2 signed",
      tone: "warn",
      human: true,
    },
    {
      actor: "Edge execution",
      detail: "Checks the signed grant, target and expiry locally before acting.",
      state: "blocked",
      tone: "crit",
    },
    {
      actor: "Verifier",
      detail: "Fresh probes across 120 seconds after execution.",
      state: "not started",
      tone: "muted",
    },
  ],
  verification: [
    ["Required passes", "5 of 5"],
    ["Observation window", "120 seconds"],
    ["Success criteria", "systemd active · :443 bound · HTTP 200"],
    ["Failure behaviour", "Incident stays open"],
  ],
  separation: [
    ["Proposer", "Investigation worker"],
    ["Approvers", "2 distinct Workspace Admins"],
    ["Executor", "Edge on customer host"],
    ["Verifier", "Independent verifier"],
  ],
} as const;

const verifiedChecks = [
  ["systemd state", "active (running)", "ok"],
  ["Listener :443", "bound · 0.0.0.0", "ok"],
  ["HTTP /healthz", "200 · 38 ms", "ok"],
  ["TLS certificate", "valid · 64 d", "ok"],
  ["Filesystem", "/ 31% used", "ok"],
  ["Restarts", "0 during window", "ok"],
] as const;

const failedChecks = [
  ["systemd state", "active (running)", "ok"],
  ["Listener :443", "bound · 0.0.0.0", "ok"],
  ["HTTP /healthz", "502 · pass 4", "crit"],
  ["TLS certificate", "valid · 64 d", "ok"],
  ["Filesystem", "/ 31% used", "ok"],
  ["Restarts", "1 during window", "warn"],
] as const;

export const surfaceVerification = {
  verified: {
    id: "vrf-204",
    state: "Verified recovery",
    tone: "ok",
    title: "nginx.service recovered on web-edge-03",
    subtitle: "5 of 5 passes completed across a 120-second observation window.",
    completedAt: "14:36:14 UTC",
    checks: verifiedChecks,
    passes: [
      ["01", "14:34:14Z", "active", "200 · 41 ms", "pass"],
      ["02", "14:34:44Z", "active", "200 · 36 ms", "pass"],
      ["03", "14:35:14Z", "active", "200 · 44 ms", "pass"],
      ["04", "14:35:44Z", "active", "200 · 39 ms", "pass"],
      ["05", "14:36:14Z", "active", "200 · 38 ms", "pass"],
    ],
    closure: {
      title: "Recovery verified. The incident is still open.",
      detail:
        "A separate verifier recorded fresh evidence. An operator must still confirm closure.",
      tone: "ok",
    },
    audit: [
      ["9011", "detection.recorded", "Manager", "14:32:08Z", "a91d…"],
      ["9012", "evidence.bundle_stored", "Edge", "14:32:12Z", "4c02…"],
      ["9013", "investigation.reported", "Coordinator", "14:33:26Z", "7e18…"],
      ["9014", "approval.signed", "2 Workspace Admins", "14:33:48Z", "2b6f…"],
      ["9015", "execution.completed", "Edge", "14:34:08Z", "d903…"],
      ["9016", "verification.verified", "Verifier", "14:36:14Z", "8a41…"],
    ],
  },
  failed: {
    id: "vrf-204",
    state: "Verification failed",
    tone: "crit",
    title: "nginx.service did not pass every recovery check",
    subtitle:
      "The first three passes succeeded. Pass 4 returned HTTP 502 from /healthz.",
    completedAt: "14:35:44 UTC",
    checks: failedChecks,
    passes: [
      ["01", "14:34:14Z", "active", "200 · 41 ms", "pass"],
      ["02", "14:34:44Z", "active", "200 · 36 ms", "pass"],
      ["03", "14:35:14Z", "active", "200 · 44 ms", "pass"],
      ["04", "14:35:44Z", "active", "502 · 1,204 ms", "fail"],
      ["05", "14:36:14Z", "—", "not run", "skipped"],
    ],
    closure: {
      title: "Verification failed. The incident stays open.",
      detail:
        "The execution result and every pass remain attached to the incident. An operator decides whether to investigate further or propose another scoped action.",
      tone: "crit",
    },
    audit: [
      ["9011", "detection.recorded", "Manager", "14:32:08Z", "a91d…"],
      ["9012", "evidence.bundle_stored", "Edge", "14:32:12Z", "4c02…"],
      ["9013", "investigation.reported", "Coordinator", "14:33:26Z", "7e18…"],
      ["9014", "approval.signed", "2 Workspace Admins", "14:33:48Z", "2b6f…"],
      ["9015", "execution.completed", "Edge", "14:34:08Z", "d903…"],
      ["9016", "verification.failed", "Verifier", "14:35:44Z", "c57b…"],
    ],
  },
} as const;

export type SurfaceVerificationState = keyof typeof surfaceVerification;
