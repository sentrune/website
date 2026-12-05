/* Unified synthetic Linux incident dataset for the homepage hero and
   interactive four-stage investigation showcase. Always rendered with visible
   "Illustrative example · Synthetic data" attribution. */

export type IncidentStageId = "detect" | "investigate" | "authorize" | "verify";

export const syntheticIncidentMeta = {
  id: "INC-2481",
  workspace: "prod-eu-west",
  host: "web-edge-03",
  os: "Ubuntu 24.04 LTS · systemd 255",
  service: "nginx.service",
  detectedAt: "14:32:08 UTC",
  recoveredAt: "14:36:14 UTC",
  edgeAgent: "sentrune-edge 0.9 · outbound TLS",
} as const;

export const heroObservedProbes = [
  {
    id: "E-01",
    probe: "systemctl is-active nginx",
    output: "failed (exit-code 1)",
    tone: "crit" as const,
    at: "14:32:09Z",
  },
  {
    id: "E-02",
    probe: "ss -tlnp sport = :443",
    output: "0 listeners on :443",
    tone: "crit" as const,
    at: "14:32:10Z",
  },
  {
    id: "E-03",
    probe: "nginx -t",
    output: "configuration syntax is ok",
    tone: "ok" as const,
    at: "14:32:11Z",
  },
  {
    id: "E-04",
    probe: "http_probe /healthz",
    output: "502 Bad Gateway (18.4% 5xx)",
    tone: "warn" as const,
    at: "14:32:11Z",
  },
] as const;

export const heroJournalLines = [
  {
    ts: "14:31:52",
    level: "INFO",
    text: "systemd[1]: Reloading nginx.service - A high performance web server.",
  },
  {
    ts: "14:31:54",
    level: "ERR",
    text: "nginx[18402]: bind() to 0.0.0.0:443 failed (98: Address already in use)",
  },
  {
    ts: "14:31:55",
    level: "ERR",
    text: "systemd[1]: nginx.service: Main process exited, code=exited, status=1/FAILURE",
  },
] as const;

export const incidentStages: ReadonlyArray<{
  id: IncidentStageId;
  index: string;
  label: string;
  shortStatus: string;
  headline: string;
  summary: string;
  provenanceLabel: string;
  provenanceTone: "info" | "warn" | "accent" | "ok";
}> = [
  {
    id: "detect",
    index: "01",
    label: "Detect",
    shortStatus: "Unit failed · 14:32:08Z",
    headline: "Failed systemd service detected with host context",
    summary:
      "The Edge agent observes nginx.service enter a failed state on web-edge-03 and correlates the drop on port 443 with an upstream 502 spike before opening a scoped incident record.",
    provenanceLabel: "Observed signal",
    provenanceTone: "info",
  },
  {
    id: "investigate",
    index: "02",
    label: "Investigate",
    shortStatus: "Evidence vs. hypothesis",
    headline: "Read-only diagnostics gathered before AI inference",
    summary:
      "Bounded read-only probes collect systemd state, journald excerpts, socket listeners, and config validation. AI reasoning is rendered in a separate provenance block with cited evidence and rejected causes.",
    provenanceLabel: "Observed facts + Inferred hypothesis",
    provenanceTone: "warn",
  },
  {
    id: "authorize",
    index: "03",
    label: "Authorize",
    shortStatus: "Human gate · Required",
    headline: "Allowlisted action checked by policy and gated on human approval",
    summary:
      "Sentrune proposes one typed action scoped to web-edge-03. Workspace policy validates the allowlist and target first, then pauses at a signed human approval boundary. No autonomous privileged execution occurs.",
    provenanceLabel: "Human authorization boundary",
    provenanceTone: "accent",
  },
  {
    id: "verify",
    index: "04",
    label: "Verify",
    shortStatus: "Simulated resolved · 120s",
    headline: "Fresh independent probes confirm recovery over an observation window",
    summary:
      "A zero exit code from systemctl is not treated as proof. Independent probes verify active unit health, TCP :443 binding, and zero 5xx responses across a 120-second window before closing the incident.",
    provenanceLabel: "Verified outcome",
    provenanceTone: "ok",
  },
];

export const detectSignals = [
  { label: "Unit state", value: "nginx.service -> failed (Result: exit-code)", tone: "crit" as const },
  { label: "Socket listener", value: "0.0.0.0:443 -> connection refused", tone: "crit" as const },
  { label: "Edge ingress 5xx", value: "18.4% (baseline 0.02%)", tone: "warn" as const },
  { label: "Recent host event", value: "Reload triggered 16s before probe failure", tone: "info" as const },
] as const;

export const investigateProbes = [
  {
    id: "E-01",
    cmd: "systemctl show nginx -p ActiveState,SubState,Result",
    out: "ActiveState=failed · SubState=failed · Result=exit-code",
    at: "14:32:09Z",
    tone: "crit" as const,
  },
  {
    id: "E-02",
    cmd: "journalctl -u nginx -n 4 --no-pager",
    out: "nginx[18402]: bind() to 0.0.0.0:443 failed (98: Address already in use); worker exited 1",
    at: "14:32:09Z",
    tone: "crit" as const,
  },
  {
    id: "E-03",
    cmd: "nginx -t",
    out: "nginx: configuration file /etc/nginx/nginx.conf test is successful",
    at: "14:32:10Z",
    tone: "ok" as const,
  },
  {
    id: "E-04",
    cmd: "ss -tlnp sport = :443",
    out: "(empty) stale master exited; port 443 is now unbound",
    at: "14:32:11Z",
    tone: "warn" as const,
  },
] as const;

export const rejectedCauses = [
  {
    cause: "Broken nginx configuration",
    reason: "Contradicted by E-03: nginx -t exited 0 with valid syntax.",
  },
  {
    cause: "TLS certificate expiration",
    reason: "Leaf certificate valid for 64 days; no handshake error logged.",
  },
  {
    cause: "Disk exhaustion on /var/log",
    reason: "Root and log mounts at 34% utilization; no ENOSPC entries.",
  },
] as const;

export const authorizeChecks = [
  {
    label: "Action allowlist",
    detail: "restart_systemd_service is permitted; arbitrary shell is blocked.",
    status: "Passed",
  },
  {
    label: "Target scope",
    detail: "nginx.service on web-edge-03 belongs to workspace prod-eu-west.",
    status: "Passed",
  },
  {
    label: "Pre-flight safety",
    detail: "Config syntax check (E-03) passed and port 443 is now free (E-04).",
    status: "Passed",
  },
  {
    label: "Separation of duties",
    detail: "Requires org_admin approval. Proposer cannot approve own proposal.",
    status: "Pending human",
  },
] as const;

export const verificationDeltas = [
  {
    metric: "systemd unit state",
    before: "failed (exit 1)",
    after: "active (running)",
    source: "systemctl is-active · 14:36:14Z",
  },
  {
    metric: "TCP :443 listener",
    before: "0 listeners",
    after: "LISTEN (nginx master pid 19104)",
    source: "ss -tlnp · 14:36:15Z",
  },
  {
    metric: "HTTP /healthz probe",
    before: "502 Bad Gateway",
    after: "200 OK (14ms)",
    source: "http_probe · 14:36:16Z",
  },
  {
    metric: "5xx error rate (120s)",
    before: "18.4%",
    after: "0.0% (sustained 120s)",
    source: "window_verify · 14:38:16Z",
  },
] as const;
