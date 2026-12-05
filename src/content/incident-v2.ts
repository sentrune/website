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
    shortStatus: "Correlated host failure",
    headline: "Correlate noisy symptoms into one scoped Linux incident",
    summary:
      "Instead of paging separately on unit failure, port loss, and upstream 502s, the Edge correlates host state transitions on web-edge-03 within seconds and opens one workspace-scoped incident.",
    provenanceLabel: "Observed signal",
    provenanceTone: "info",
    facts: [
      ["Host & OS", "web-edge-03 · Ubuntu 24.04 LTS"],
      ["Agent transport", "Outbound TLS via Frontier (0 inbound ports)"],
      ["Host mutation", "None (deterministic observation)"],
    ],
  },
  {
    id: "investigate",
    index: "02",
    label: "Investigate",
    shortStatus: "Probes & falsification",
    headline: "Gather bounded read-only probes and rule out false leads",
    summary:
      "Fixed read-only probes capture unit state, journal excerpts, socket listeners, and syntax validation. AI reasoning stays visually separate, citing specific probe IDs and recording every falsified cause.",
    provenanceLabel: "Observed facts + Inferred hypothesis",
    provenanceTone: "warn",
    facts: [
      ["Diagnostic scope", "4 allowlisted read-only probes"],
      ["Payload handling", "Size-capped & redacted before analysis"],
      ["Falsified causes", "3 ruled out by probe evidence"],
    ],
  },
  {
    id: "authorize",
    index: "03",
    label: "Authorize",
    shortStatus: "Explicit human gate",
    headline: "Pause at a signed human approval boundary before any change",
    summary:
      "A model hypothesis never grants permission to act. Sentrune proposes one typed, allowlisted action scoped to web-edge-03 and waits for a distinct human approver to sign a short-lived execution grant.",
    provenanceLabel: "Human authorization boundary",
    provenanceTone: "accent",
    facts: [
      ["Proposed action", "restart_systemd_service nginx.service"],
      ["Separation rule", "org_admin required (proposer != approver)"],
      ["Grant lifetime", "5 minutes · single-use · Edge-verified"],
    ],
  },
  {
    id: "verify",
    index: "04",
    label: "Verify",
    shortStatus: "120s recovery proof",
    headline: "Confirm sustained service health with fresh post-action probes",
    summary:
      "A zero exit code from systemctl does not close an incident. Independent probes verify active unit state, TCP :443 listener binding, and sustained zero 5xx responses across a 120-second window.",
    provenanceLabel: "Verified outcome",
    provenanceTone: "ok",
    facts: [
      ["Verification window", "120 seconds of fresh post-run probes"],
      ["Failure behavior", "Incident stays open if any check fails"],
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
    detail: "502 Bad Gateway (ingress 5xx rose from 0.02% to 18.4%)",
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
    out: "(empty) draining worker exited; port 443 is now unbound",
    at: "14:32:11Z",
    tone: "warn" as const,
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
    probe: "E-02",
    reason: "Active leaf certificate valid for 64 days; zero TLS alerts logged.",
  },
  {
    cause: "Filesystem exhaustion on /var/log",
    probe: "E-02",
    reason: "Root and log mounts at 34% capacity; no ENOSPC kernel or unit errors.",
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
    detail: "Awaiting org_admin approval; proposer cannot self-approve.",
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
    metric: "TCP :443 socket",
    before: "0 listeners",
    after: "LISTEN (pid 19104)",
    source: "ss -tlnp · 14:36:15Z",
  },
  {
    metric: "HTTP /healthz probe",
    before: "502 Bad Gateway",
    after: "200 OK (14ms)",
    source: "http_probe · 14:36:16Z",
  },
  {
    metric: "5xx rate (120s window)",
    before: "18.4%",
    after: "0.0% sustained",
    source: "window_verify · 14:38:16Z",
  },
] as const;
