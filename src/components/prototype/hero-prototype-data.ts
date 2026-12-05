export const prototypeIncident = {
  id: "INC-2481",
  workspace: "prod-eu-west",
  host: "web-edge-03",
  os: "Ubuntu 24.04 LTS",
  service: "nginx.service",
  detectedAt: "14:32 UTC",
  recoveredAt: "14:36 UTC",
  attribution: "Illustrative example · Synthetic data",
} as const;

export const conceptAObservedMetrics = [
  {
    id: "chk-unit",
    label: "Service unit",
    value: "Stopped after reload",
    source: "systemd state check",
    tone: "crit" as const,
  },
  {
    id: "chk-port",
    label: "HTTPS port :443",
    value: "No active listener",
    source: "Local socket check",
    tone: "warn" as const,
  },
  {
    id: "chk-cfg",
    label: "Configuration test",
    value: "Syntax valid",
    source: "nginx config check",
    tone: "ok" as const,
  },
  {
    id: "chk-env",
    label: "Certificate & disk",
    value: "64d valid · 41 GB free",
    source: "TLS & filesystem checks",
    tone: "ok" as const,
  },
] as const;

export const conceptACheckDetails = [
  {
    check: "Systemd service status",
    finding: "Main worker exited with status 1 during scheduled reload.",
    outcome: "Confirmed outage",
    tone: "crit" as const,
  },
  {
    check: "Socket & journal inspection",
    finding: "Port 443 bind failed while previous worker drained; port is now clear.",
    outcome: "Root signal",
    tone: "warn" as const,
  },
  {
    check: "Nginx configuration validation",
    finding: "/etc/nginx/nginx.conf syntax check passed with zero warnings.",
    outcome: "Ruled out",
    tone: "ok" as const,
  },
  {
    check: "TLS expiry & log filesystem",
    finding: "Leaf certificate valid for 64 days; /var/log at 34% utilization.",
    outcome: "Ruled out",
    tone: "ok" as const,
  },
] as const;

export const conceptAGovernanceChain = [
  {
    time: "14:32:08",
    category: "Observed",
    tone: "info" as const,
    summary: "Correlated service stop, unbound :443 socket, and local 502 health check.",
  },
  {
    time: "14:32:12",
    category: "AI hypothesis",
    tone: "warn" as const,
    summary: "Identified reload socket race on :443; ruled out config, TLS, and disk.",
  },
  {
    time: "14:34:02",
    category: "Human gate",
    tone: "accent" as const,
    summary: "Proposed restart of nginx.service held for designated responder approval.",
  },
  {
    time: "14:36:14",
    category: "Verification",
    tone: "ok" as const,
    summary: "Queued 120-second multi-pass verification across unit, socket, and HTTP 200.",
  },
] as const;

export const conceptAApprovalSafeguards = [
  { label: "Execution state", value: "Paused for human approval" },
  { label: "Action scope", value: "Single service · No shell access" },
  { label: "Post-fix check", value: "120s multi-pass health check" },
] as const;

export const conceptAFootnotes = [
  {
    title: "Outbound-only Linux agent",
    detail: "No inbound port for Sentrune or control-plane SSH.",
  },
  {
    title: "Evidence-separated AI",
    detail: "Observed host facts never mix with model hypotheses.",
  },
  {
    title: "Human-governed changes",
    detail: "Allowlisted actions require responder approval before execution.",
  },
] as const;

export type ConceptBStageKey = "detect" | "investigate" | "authorize" | "verify";

export const conceptBStages: ReadonlyArray<{
  key: ConceptBStageKey;
  step: string;
  label: string;
  timestamp: string;
  provenance: string;
  tone: "info" | "warn" | "accent" | "ok";
  headline: string;
  takeaway: string;
}> = [
  {
    key: "detect",
    step: "01",
    label: "Detect",
    timestamp: "14:32:08",
    provenance: "Observed",
    tone: "info",
    headline: "3 host symptoms correlated into one Linux incident",
    takeaway:
      "Instead of paging separately on unit failure, port loss, and HTTP 502s, Sentrune opens one incident with host context attached.",
  },
  {
    key: "investigate",
    step: "02",
    label: "Investigate",
    timestamp: "14:32:12",
    provenance: "AI hypothesis",
    tone: "warn",
    headline: "Port :443 bind race isolated; 3 false leads ruled out",
    takeaway:
      "Read-only checks verify config syntax, TLS validity, and disk space before isolating the draining-worker socket race.",
  },
  {
    key: "authorize",
    step: "03",
    label: "Authorize",
    timestamp: "14:34:02",
    provenance: "Human gate",
    tone: "accent",
    headline: "Scoped service restart held for responder approval",
    takeaway:
      "AI diagnosis never triggers autonomous writes. Production stays untouched until a designated responder approves the action.",
  },
  {
    key: "verify",
    step: "04",
    label: "Verify",
    timestamp: "14:36:14",
    provenance: "Verified",
    tone: "ok",
    headline: "Sustained recovery confirmed across 120s window",
    takeaway:
      "Independent post-action checks confirm active systemd state, :443 listener binding, and clean HTTP 200 responses.",
  },
];

export const conceptBDistinctions = [
  {
    label: "Observed first",
    detail: "Read-only Linux checks run at detection",
    accentClass: "border-t-info",
    labelClass: "text-info",
  },
  {
    label: "Separated AI",
    detail: "Facts stay distinct from hypotheses",
    accentClass: "border-t-warn",
    labelClass: "text-warn",
  },
  {
    label: "Human-gated",
    detail: "Approved changes verified over 120s",
    accentClass: "border-t-accent",
    labelClass: "text-accent",
  },
] as const;
