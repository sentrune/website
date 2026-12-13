export type FeatureGroupId =
  | "monitoring"
  | "investigation"
  | "governance"
  | "operations";

export const featureGroups: ReadonlyArray<{
  id: FeatureGroupId;
  title: string;
  shortTitle: string;
  description: string;
}> = [
  {
    id: "monitoring",
    title: "Monitoring and incident intake",
    shortTitle: "Monitoring",
    description:
      "How Sentrune discovers supported Linux services, detects failures deterministically and gathers a bounded evidence bundle.",
  },
  {
    id: "investigation",
    title: "Coordinated AI investigation",
    shortTitle: "Investigation",
    description:
      "A coordinator and specialists turn evidence into a cited hypothesis, with critique for applicable critical cases.",
  },
  {
    id: "governance",
    title: "Governed remediation and verification",
    shortTitle: "Remediation",
    description:
      "How a typed proposal is safety-reviewed, signed by a human, revalidated on the host and verified after execution.",
  },
  {
    id: "operations",
    title: "Linux operations and connectivity",
    shortTitle: "Linux operations",
    description:
      "What the Edge agent can observe on a customer-owned host, and how it connects without opening an inbound port.",
  },
];

export type Feature = {
  id: string;
  index: string;
  group: FeatureGroupId;
  title: string;
  summary: string;
  supports: string;
  requires: string;
  limits: string;
  scope: string;
};

export const features: readonly Feature[] = [
  {
    id: "service-discovery",
    index: "01",
    group: "monitoring",
    title: "Service discovery and monitoring",
    summary:
      "Discovers the Linux services declared in a workspace and tracks service state, listening ports, process presence and HTTP health endpoints.",
    supports:
      "systemd unit state, TCP listener checks, process checks and declared HTTP health probes.",
    requires:
      "Edge installed on each Linux host and enrolled into a Sentrune workspace.",
    limits:
      "Bounded diagnostics only; Sentrune is not a replacement for APM, metrics or log aggregation.",
    scope: "systemd · listeners · processes · HTTP",
  },
  {
    id: "detection",
    index: "02",
    group: "monitoring",
    title: "Health checks and incident detection",
    summary:
      "Correlates failing host and endpoint checks into a single timestamped, workspace-scoped incident instead of paging on every symptom.",
    supports:
      "Deterministic, rules-based checks with recurrence tracking and host and service attribution.",
    requires:
      "Configured service health checks and active outbound reporting from Edge.",
    limits:
      "Detection is rules-based; model inference never opens an incident.",
    scope: "deterministic · correlated · workspace-scoped",
  },
  {
    id: "evidence",
    index: "03",
    group: "monitoring",
    title: "Diagnostic evidence collection",
    summary:
      "Captures a fixed, read-only diagnostic bundle at incident time so operators and agents start from timestamped probe output rather than guesswork.",
    supports:
      "systemd status, journald excerpts, socket state, process health, HTTP health and declared application log excerpts.",
    requires:
      "Declared unit names, ports, endpoints or allowlisted log paths for the monitored service.",
    limits:
      "Size-capped, redacted where configured and fenced as untrusted data; no arbitrary file reads.",
    scope: "read-only · size-capped · redacted",
  },
  {
    id: "coordination",
    index: "04",
    group: "investigation",
    title: "AI coordinator and conditional delegation",
    summary:
      "A coordinator classifies the incident, decides when specialist delegation is useful, dispatches agents through a controlled tool surface and reconciles the returned findings.",
    supports:
      "Domain-based routing, evidence handoff between agents and one coordinated synthesis.",
    requires:
      "An open incident and a collected evidence bundle from Edge.",
    limits:
      "The coordinator cannot approve or execute a host change, and does not fan out to every specialist.",
    scope: "classification · conditional routing · one synthesis",
  },
  {
    id: "specialists",
    index: "05",
    group: "investigation",
    title: "Specialist diagnostic agents",
    summary:
      "Six specialist domains cover causality, reliability, services, compute, network and storage, each working with a constrained, read-only tool set.",
    supports:
      "Incident investigator, SRE and observability, operations, compute, network and storage specialists.",
    requires:
      "Evidence relevant to the specialist’s domain; the coordinator chooses which agents to dispatch.",
    limits:
      "Specialists cannot mutate hosts, widen permissions or query outside their allowlisted tools.",
    scope: "6 domains · read-only · domain-selected",
  },
  {
    id: "critique",
    index: "06",
    group: "investigation",
    title: "Evidence synthesis and diagnosis critique",
    summary:
      "The coordinator attaches every claim to an evidence identifier and rules out plausible alternatives. Applicable critical-severity diagnoses receive a critic audit of the causal chain.",
    supports:
      "Cited root cause, rejected hypotheses, confidence reporting and supported-or-unsupported critic verdicts.",
    requires:
      "A completed root-cause analysis and the incident evidence bundle.",
    limits:
      "The critic cannot fetch new host data or review a proposed change; it audits diagnosis quality only.",
    scope: "cited findings · critic for eligible critical cases",
  },
  {
    id: "history",
    index: "07",
    group: "investigation",
    title: "Incident history",
    summary:
      "Keeps the detection signal, evidence, investigation, proposal, approval, execution and verification attached to one incident record for later review.",
    supports:
      "A chronological, workspace-scoped incident timeline with links to the evidence behind each conclusion.",
    requires:
      "Authenticated workspace identity and normal investigation through Manager.",
    limits:
      "Covers Sentrune-monitored incidents; it does not ingest external terminal sessions or third-party alert history.",
    scope: "timeline · evidence links · workspace scope",
  },
  {
    id: "proposals",
    index: "08",
    group: "governance",
    title: "Typed remediation proposals",
    summary:
      "Converts a recommended fix into an allowlisted action with an explicit target, risk level and the recovery checks it depends on.",
    supports:
      "Typed actions such as restarting a systemd service, scoped to one host and one unit.",
    requires:
      "An evidence-backed diagnosis and workspace policy that permits the action.",
    limits:
      "Free-form shell is not part of the proposal surface; proposals are schema-validated before review.",
    scope: "allowlisted actions · exact target · risk stated",
  },
  {
    id: "action-review",
    index: "09",
    group: "governance",
    title: "Second-pass action review",
    summary:
      "Before human approval, a separate reviewer checks the evidence behind the proposal, the exact target, the blast radius and the rollback or fail-closed consequence.",
    supports:
      "Approve-to-human-approval or reject decisions on higher-risk changes, with reasons and evidence references.",
    requires:
      "A typed proposal plus root-cause and critic context.",
    limits:
      "Reviewer approval never bypasses the human gate, and the reviewer cannot execute a change.",
    scope: "reviewer ≠ critic · human gate preserved",
  },
  {
    id: "authorization",
    index: "10",
    group: "governance",
    title: "Human authorization",
    summary:
      "An authorized Workspace Admin reviews the evidence and proposal, then signs a grant for one action, one target and a short execution window.",
    requires:
      "A distinct authenticated approver; the proposal author cannot approve their own action.",
    supports:
      "A scoped, signed and time-bound grant that is refused when expired or mismatched.",
    limits:
      "No model recommendation is authorization. Expired grants are refused, never refreshed.",
    scope: "proposer ≠ approver · short-lived grant",
  },
  {
    id: "execution",
    index: "11",
    group: "governance",
    title: "Restricted execution on Edge",
    summary:
      "Edge revalidates the signature, target, nonce and expiry locally, then runs only the approved action inside its restricted runner.",
    supports:
      "One approved action on one target, with the result recorded before any recovery claim is made.",
    requires:
      "A valid human-signed grant and a supported action for the target host.",
    limits:
      "No free-form commands, no additional actions and no automatic rollback.",
    scope: "local revalidation · one action · no free-form shell",
  },
  {
    id: "verification",
    index: "12",
    group: "governance",
    title: "Independent recovery verification",
    summary:
      "A separate verifier re-checks service state, port binding and HTTP health across an observation window before recovery is marked verified.",
    supports:
      "Multi-pass post-execution probes across unit status, socket state and declared HTTP health checks.",
    requires:
      "Declared verification criteria attached to the proposed remediation.",
    limits:
      "The verifier can only verify; it cannot mutate, roll back or close an incident whose checks fail.",
    scope: "multi-pass · fresh probes · no rollback",
  },
  {
    id: "audit",
    index: "13",
    group: "governance",
    title: "Audit and operational history",
    summary:
      "Links detection, probe output, agent findings, human approvals, execution results and verification into one append-only record.",
    supports:
      "Tamper-evident, hash-chained entries with operator identity attached to every write decision.",
    requires:
      "Authenticated workspace identity and normal incident execution through Manager and Edge.",
    limits:
      "Covers Sentrune-monitored incidents and actions; it does not ingest external terminal sessions.",
    scope: "append-only · hash-chained · attribution",
  },
  {
    id: "edge-agent",
    index: "14",
    group: "operations",
    title: "Linux Edge agent",
    summary:
      "A Go-native agent runs as a systemd service on customer-owned Linux hosts and keeps local policy and execution checks on the host.",
    supports:
      "systemd operation, local grant revalidation and a restricted action runner.",
    requires:
      "A Linux host running systemd and outbound HTTPS/TLS connectivity.",
    limits:
      "No inbound port is opened, and no SSH credential is accepted or used.",
    scope: "Go · systemd · outbound TLS",
  },
  {
    id: "service-inspection",
    index: "15",
    group: "operations",
    title: "systemd, process and listener inspection",
    summary:
      "Read-only probes report unit state, recent journal entries, expected process presence and whether the declared port is listening.",
    supports:
      "Unit active state and sub-state, restart counts, bounded journal excerpts, process presence and socket state.",
    requires:
      "Declared unit names, ports and expected processes for each monitored service.",
    limits:
      "Queries the declared unit and port only; no arbitrary command execution or memory dumps.",
    scope: "units · journal · PIDs · sockets",
  },
  {
    id: "infrastructure-probes",
    index: "16",
    group: "operations",
    title: "Storage, network and HTTP diagnostics",
    summary:
      "Additional probes cover filesystem pressure, certificate validity and declared HTTP health endpoints around the failure window.",
    supports:
      "Filesystem capacity and inode pressure, certificate expiry, TCP reachability and HTTP status, latency and response shape.",
    requires:
      "Configured mount points, ports and health endpoints for the monitored service.",
    limits:
      "No packet capture, full filesystem scan or external synthetic monitoring.",
    scope: "capacity · TLS validity · endpoint health",
  },
  {
    id: "connectivity",
    index: "17",
    group: "operations",
    title: "Secure outbound connectivity",
    summary:
      "Edge connects to Sentrune through Frontier using outbound-only TLS sessions and single-use hashed enrollment.",
    supports:
      "Authenticated outbound sessions, single-use enrollment tokens and Edge-side grant revalidation.",
    requires:
      "Outbound HTTPS/TLS connectivity from the Linux host to Frontier.",
    limits:
      "Customer firewalls need no inbound port or agent listener; customer networks are never dialed into.",
    scope: "zero inbound ports · single-use enrollment",
  },
];
