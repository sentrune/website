/* Synthetic coordinator run used by the marketing orchestration demo.
   Roles and constraints mirror the product personas: specialist tools are
   read-only, the critic audits critical-severity RCA, and nothing here
   authorizes a host change. */

export type TeamStageId =
  | "intake"
  | "route"
  | "investigate"
  | "critique"
  | "synthesize";

export type TeamArtifact = {
  id: string;
  label: string;
  value: string;
  tone?: "accent" | "ok" | "warn";
};

export type TeamStage = {
  id: TeamStageId;
  index: string;
  label: string;
  short: string;
  at: string;
  summary: string;
  log: string;
  artifacts: readonly TeamArtifact[];
};

export type SpecialistId =
  | "investigator"
  | "sre"
  | "ops"
  | "compute"
  | "network"
  | "disk";

export const specialistRoster: ReadonlyArray<{
  id: SpecialistId;
  name: string;
  domain: string;
  focus: string;
}> = [
  {
    id: "investigator",
    name: "Incident investigator",
    domain: "Causality",
    focus:
      "Traces an incident back through metrics, logs, traces and change events to the earliest cause the evidence supports.",
  },
  {
    id: "sre",
    name: "SRE & observability",
    domain: "Reliability",
    focus:
      "Golden signals, SLO attainment, error-budget burn and outliers across the fleet.",
  },
  {
    id: "ops",
    name: "Operations",
    domain: "Services",
    focus:
      "systemd units, process state, recent reloads and deployment or configuration changes.",
  },
  {
    id: "compute",
    name: "Compute",
    domain: "CPU & memory",
    focus:
      "Load, scheduling, memory pressure, swap and OOM evidence on the host.",
  },
  {
    id: "network",
    name: "Network",
    domain: "Connectivity",
    focus:
      "Sockets, TCP reachability, TLS validity, routing, firewall state and connection tracking.",
  },
  {
    id: "disk",
    name: "Storage",
    domain: "Filesystems",
    focus:
      "Capacity, inodes, mounts and large or fast-growing files.",
  },
] as const;

/* Which specialists this synthetic incident actually needs. The coordinator
   does not fan out to the whole roster. */
export const dispatchedSpecialists: ReadonlyArray<SpecialistId> = [
  "investigator",
  "ops",
  "network",
];

export const coordinatorRunMeta = {
  runId: "inv-4183",
  incidentId: "INC-2481",
  host: "web-edge-03",
  workspace: "prod-eu-west",
  service: "nginx.service",
  severity: "Critical",
  openedAt: "14:32:08 UTC",
  detection: "HTTP health check · 3 consecutive failures",
  dispatchAt: "14:32:41 UTC",
} as const;

export const criticRun = {
  trigger: "Severity ≥ critical · post-RCA audit",
  verdict: "Supported by OPS-1, NET-1 and INV-1",
  rejected: "No severe evidence gap",
  scope: "The audit is limited to Manager-supplied evidence",
} as const;

export const teamStages: readonly TeamStage[] = [
  {
    id: "intake",
    index: "01",
    label: "Intake",
    short: "Classify the incident",
    at: "14:32:08 UTC",
    summary:
      "The coordinator receives the open incident, confirms it is a service failure on one host and sets the investigation scope before any agent runs.",
    log: "classify incident → service failure, single host, critical",
    artifacts: [
      {
        id: "signal",
        label: "Detection",
        value: "HTTP health check · 3 consecutive failures",
      },
      {
        id: "scope",
        label: "Scope",
        value: "nginx.service · web-edge-03",
      },
      {
        id: "severity",
        label: "Severity",
        value: "Critical · opens model investigation",
        tone: "warn",
      },
    ],
  },
  {
    id: "route",
    index: "02",
    label: "Route",
    short: "Dispatch only what is needed",
    at: "14:32:41 UTC",
    summary:
      "Operations and network work are relevant to a service that stopped listening. The investigator leads causal correlation; the other specialists are not dispatched.",
    log: "delegate → operations, network · investigator correlates",
    artifacts: [
      {
        id: "dispatch-ops",
        label: "Operations",
        value: "Unit state · journal · reload history",
        tone: "accent",
      },
      {
        id: "dispatch-net",
        label: "Network",
        value: "Listener · TCP reachability · TLS",
        tone: "accent",
      },
      {
        id: "hold",
        label: "Not dispatched",
        value: "SRE · compute · storage",
      },
    ],
  },
  {
    id: "investigate",
    index: "03",
    label: "Investigate",
    short: "Collect read-only evidence",
    at: "14:32:55 UTC",
    summary:
      "Each specialist returns findings with evidence identifiers. The coordinator reconciles them into one causal chain rather than three separate opinions.",
    log: "collect findings · 3 returned · reconcile causal chain",
    artifacts: [
      {
        id: "OPS-1",
        label: "Unit failed",
        value: "exit 1 · last reload 14:31:52",
        tone: "warn",
      },
      {
        id: "NET-1",
        label: "No listener",
        value: ":443 refused · certificate valid 68d",
      },
      {
        id: "INV-1",
        label: "Causal chain",
        value: "reload race → worker exit → no listener",
        tone: "accent",
      },
    ],
  },
  {
    id: "critique",
    index: "04",
    label: "Critique",
    short: "Challenge the diagnosis",
    at: "14:33:12 UTC",
    summary:
      "Critical severity triggers a critic pass. The critic receives the RCA and its evidence, audits the causal chain and cannot fetch new host data.",
    log: "critic audit → supported · no severe evidence gap",
    artifacts: [
      {
        id: "verdict",
        label: "Verdict",
        value: "Supported by OPS-1, NET-1 and INV-1",
        tone: "ok",
      },
      {
        id: "gaps",
        label: "Evidence gaps",
        value: "None severe",
      },
      {
        id: "scope",
        label: "Audit scope",
        value: "Supplied evidence only · read-only",
      },
    ],
  },
  {
    id: "synthesize",
    index: "05",
    label: "Synthesize",
    short: "One supported finding",
    at: "14:33:26 UTC",
    summary:
      "The coordinator publishes one evidence-backed cause and prepares a typed proposal. The proposal still has to pass a separate reviewer and a human approval gate.",
    log: "synthesize → restart proposed as rmd-117 · reviewer next",
    artifacts: [
      {
        id: "cause",
        label: "Likely cause",
        value: "Reload dropped the listener; worker exited",
        tone: "accent",
      },
      {
        id: "rejected",
        label: "Ruled out",
        value: "OOM · certificate expiry · DNS",
      },
      {
        id: "confidence",
        label: "Confidence",
        value: "0.91 · every claim cited",
      },
      {
        id: "handoff",
        label: "Next gate",
        value: "Reviewer → human approval",
        tone: "warn",
      },
    ],
  },
] as const;

export const aiTeamPrinciples = [
  {
    label: "Conditional delegation",
    detail:
      "The coordinator dispatches specialists by operational domain. An nginx failure does not wake the storage specialist.",
  },
  {
    label: "Read-only specialists",
    detail:
      "Specialist personas work with allowlisted diagnostic tools. They cannot change a host, approve an action or widen their own permissions.",
  },
  {
    label: "Separate review",
    detail:
      "The critic audits a diagnosis. The reviewer checks a proposed change. Neither replaces the human who authorizes execution.",
  },
] as const;
