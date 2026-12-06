/* Synthetic mid-incident snapshot for the homepage hero.
   The approval gate is still pending, so this dataset never claims that an
   action ran or that recovery was verified. The completed four-stage walkthrough
   lives in src/content/incident-v2.ts. */

export const heroIncident = {
  id: "INC-2481",
  workspace: "prod-eu-west",
  host: "web-edge-03",
  os: "Ubuntu 24.04 LTS",
  service: "nginx.service",
  detectedAt: "14:32 UTC",
  attribution: "Illustrative example · Synthetic data",
} as const;

export const heroObservedChecks = [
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
    value: "64d valid · 34% log use",
    source: "TLS & filesystem checks",
    tone: "ok" as const,
  },
] as const;

export const heroClearedSummary =
  "Configuration, TLS and disk cleared by read-only probes.";

export const heroCheckDetails = [
  {
    check: "Systemd service status",
    finding: "Main process exited with status 1 during a scheduled reload.",
    outcome: "Observed",
    tone: "crit" as const,
  },
  {
    check: "Socket & journal inspection",
    finding: "Port 443 bind failed while the previous worker drained; the port is now unbound.",
    outcome: "Observed",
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

export const heroAuditTrail = [
  {
    time: "14:32:08",
    category: "Observed",
    tone: "info" as const,
    summary:
      "Correlated a stopped unit, an unbound :443 socket and a local 502 health probe.",
  },
  {
    time: "14:32:12",
    category: "Hypothesis",
    tone: "warn" as const,
    summary:
      "Leading hypothesis: a reload socket race on :443. Configuration, TLS and disk are ruled out.",
  },
  {
    time: "14:32:14",
    category: "Human gate",
    tone: "accent" as const,
    summary:
      "Restart of nginx.service proposed and paused for a designated responder. No change executed.",
  },
  {
    time: "Next",
    category: "Planned verification",
    tone: "ok" as const,
    summary:
      "If approved, a 120-second multi-pass check would confirm unit state, :443 binding and HTTP 200.",
  },
] as const;

export const heroApprovalSafeguards = [
  {
    label: "Execution state",
    value: "Paused for human approval",
    tone: "warn" as const,
  },
  {
    label: "Action scope",
    value: "Single service · No shell access",
    tone: "neutral" as const,
  },
  {
    label: "Post-fix check",
    value: "Planned · 120s multi-pass",
    tone: "neutral" as const,
  },
] as const;

export const heroFootnotes = [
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
