/* Unified synthetic Linux incident dataset for the homepage hero and
   complementary four-stage investigation walkthrough. Always rendered with
   visible "Illustrative example · Synthetic data" attribution. */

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
    probe: "journalctl -u nginx -n 2",
    output: "bind() to 0.0.0.0:443 failed (EADDRINUSE)",
    tone: "crit" as const,
    at: "14:32:09Z",
  },
  {
    id: "E-03",
    probe: "nginx -t",
    output: "configuration syntax is ok",
    tone: "ok" as const,
    at: "14:32:10Z",
  },
  {
    id: "E-04",
    probe: "ss -tlnp sport = :443",
    output: "0 listeners (port 443 unbound)",
    tone: "warn" as const,
    at: "14:32:11Z",
  },
] as const;

export const heroJournalLines = [
  {
    ts: "14:31:52Z",
    level: "INFO",
    text: "systemd[1]: Reloading nginx.service - A high performance web server.",
  },
  {
    ts: "14:31:54Z",
    level: "ERR",
    text: "nginx[18402]: bind() to 0.0.0.0:443 failed (98: Address already in use)",
  },
  {
    ts: "14:31:55Z",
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
  facts: ReadonlyArray<readonly [string, string]>;
}> = [
  {
    id: "detect",
    index: "01",
    label: "Detect",
    shortStatus: "Correlated failure",
    headline: "Correlate noisy symptoms into one scoped Linux incident",
    summary:
      "Instead of paging separately on unit failure, port loss, and failed HTTP health probes, Edge correlates host state transitions on web-edge-03 within seconds and opens one workspace-scoped incident.",
    provenanceLabel: "Observed signal",
    provenanceTone: "info",
    facts: [
      ["Host & OS", "web-edge-03 · Ubuntu 24.04 LTS"],
      ["Agent transport", "Outbound TLS via Frontier (no inbound agent port)"],
      ["Host mutation", "None (deterministic observation)"],
    ],
  },
  {
    id: "investigate",
    index: "02",
    label: "Investigate",
    shortStatus: "Bounded probes",
    headline: "Gather bounded read-only probes and rule out false leads",
    summary:
      "Allowlisted read-only probes inspect unit state, journal excerpts, socket listeners, config syntax, certificate validity, and disk capacity. AI reasoning stays separate, citing exact probe IDs for every claim.",
    provenanceLabel: "Observed facts + Inferred hypothesis",
    provenanceTone: "warn",
    facts: [
      ["Diagnostic scope", "6 allowlisted read-only probes"],
      ["Payload handling", "Size-capped & redacted before analysis"],
      ["Falsified causes", "3 ruled out by dedicated probes"],
    ],
  },
  {
    id: "authorize",
    index: "03",
    label: "Authorize",
    shortStatus: "Signed human gate",
    headline: "Pause at a signed human approval boundary before any change",
    summary:
      "A model hypothesis never grants permission to act. Sentrune proposes one typed, allowlisted action scoped to web-edge-03 and waits for a distinct human approver to sign a short-lived execution grant.",
    provenanceLabel: "Human authorization boundary",
    provenanceTone: "accent",
    facts: [
      ["Proposed action", "restart_systemd_service nginx.service"],
      ["Separation rule", "Workspace Admin required (proposer != approver)"],
      ["Grant scope", "5m window · nonce-bound · Edge-verified"],
    ],
  },
  {
    id: "verify",
    index: "04",
    label: "Verify",
    shortStatus: "Multi-pass check",
    headline: "Confirm sustained service health with fresh post-action probes",
    summary:
      "A zero exit code from systemctl does not close an incident. Independent multi-pass probes verify active unit state, TCP :443 listener binding, and healthy HTTP 200 responses across a 120-second stabilization window.",
    provenanceLabel: "Verified outcome",
    provenanceTone: "ok",
    facts: [
      ["Stabilization window", "120s multi-pass health & anti-flap checks"],
      ["Failure behavior", "Incident stays open if any pass fails"],
      ["Audit integrity", "Hash-chained from detection to closure"],
    ],
  },
];

export const detectTimeline = [
  {
    offset: "14:31:52Z",
    delta: "t - 16s",
    signal: "systemd reload event",
    detail: "Reloading nginx.service triggered by scheduled config sync",
    tone: "info" as const,
  },
  {
    offset: "14:32:08Z",
    delta: "t + 0s",
    signal: "systemd_status",
    detail: "nginx.service transitioned active -> failed (exit-code 1)",
    tone: "crit" as const,
  },
  {
    offset: "14:32:09Z",
    delta: "t + 1s",
    signal: "port_status :443",
    detail: "0.0.0.0:443 listener absent; local TCP connect refused",
    tone: "crit" as const,
  },
  {
    offset: "14:32:10Z",
    delta: "t + 2s",
    signal: "http_health /healthz",
    detail: "Local HTTP health probe failed (3 consecutive checks; 502)",
    tone: "warn" as const,
  },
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
    out: "(empty) draining worker exited; 0 active listeners on :443",
    at: "14:32:11Z",
    tone: "warn" as const,
  },
  {
    id: "E-05",
    cmd: "openssl x509 -enddate -noout -in /etc/nginx/tls/server.crt",
    out: "notAfter=Feb 07 00:00:00 2027 GMT (64 days remaining)",
    at: "14:32:11Z",
    tone: "ok" as const,
  },
  {
    id: "E-06",
    cmd: "df -Ph / /var/log",
    out: "/ 31% used · /var/log 34% used (41G available)",
    at: "14:32:12Z",
    tone: "ok" as const,
  },
] as const;

export const rejectedCauses = [
  {
    cause: "Invalid nginx configuration",
    probe: "E-03",
    reason: "nginx -t exited 0 with valid configuration syntax.",
  },
  {
    cause: "TLS certificate expiration",
    probe: "E-05",
    reason: "x509 enddate check confirms leaf certificate is valid for 64 days.",
  },
  {
    cause: "Filesystem exhaustion on /var/log",
    probe: "E-06",
    reason: "df -Ph shows / at 31% and /var/log at 34% utilization (41G free).",
  },
] as const;

export const authorizeChecks = [
  {
    label: "Action allowlist",
    detail: "restart_systemd_service is allowlisted; arbitrary shell is disabled.",
    status: "Passed",
  },
  {
    label: "Workspace & host scope",
    detail: "nginx.service on web-edge-03 belongs to workspace prod-eu-west.",
    status: "Passed",
  },
  {
    label: "Pre-flight safety evidence",
    detail: "Config syntax passed (E-03) and port 443 is currently unbound (E-04).",
    status: "Passed",
  },
  {
    label: "Separation of duties",
    detail: "Awaiting Workspace Admin approval; proposer cannot self-approve.",
    status: "Pending human",
  },
] as const;

export const verificationDeltas = [
  {
    metric: "systemd unit state",
    before: "failed (exit 1)",
    after: "active (running)",
    source: "systemctl is-active · 14:34:16Z",
  },
  {
    metric: "TCP :443 socket",
    before: "0 listeners",
    after: "LISTEN (pid 19104)",
    source: "ss -tlnp · 14:34:16Z",
  },
  {
    metric: "HTTP /healthz probe",
    before: "502 Bad Gateway",
    after: "200 OK (14ms)",
    source: "http_health · 14:34:18Z",
  },
  {
    metric: "Multi-pass stability (120s)",
    before: "3/3 failing",
    after: "4/4 healthy (0 flaps)",
    source: "recovery_verifier · 14:36:14Z",
  },
] as const;
