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
    title: "Discovery and continuous monitoring",
    shortTitle: "Monitoring",
    description:
      "How Sentrune discovers Linux services across nine workload profiles, monitors health on schedule and deduplicates log errors.",
  },
  {
    id: "investigation",
    title: "Interactive and autonomous investigation",
    shortTitle: "Investigation",
    description:
      "Coordinator and specialists turn evidence into cited diagnoses, answer interactive fleet questions and support incident-scoped operator threads.",
  },
  {
    id: "governance",
    title: "Governed remediation, audit and isolation",
    shortTitle: "Governance",
    description:
      "Dual-admin human authorization, restricted host execution, independent recovery checks, tamper-evident audit chains and workspace boundaries.",
  },
  {
    id: "operations",
    title: "Linux Edge onboarding and diagnostics",
    shortTitle: "Linux Edge",
    description:
      "Single-use host enrollment, outbound Frontier transport and bounded read-only inspection across customer-owned servers.",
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
    title: "Multi-stack application and service discovery",
    summary:
      "Inventories running Linux workloads, listening sockets, service managers and associated journald or file log streams through read-only Edge inspection.",
    supports:
      "Profiles for nginx, apache, postgresql, redis, nodejs, python, golang, java and generic services across systemd, pm2 and standalone processes.",
    requires:
      "Edge installed on each Linux host and enrolled into a Sentrune workspace.",
    limits:
      "Read-only bounded inventory; Sentrune does not replace a full APM, metrics or log aggregation platform.",
    scope: "9 app profiles · systemd · pm2 · ports",
  },
  {
    id: "continuous-monitoring",
    index: "02",
    group: "monitoring",
    title: "Continuous service monitors and health checks",
    summary:
      "Runs scheduled unit, port and HTTP endpoint checks per Edge service with overlap suppression, bounded backoff and automatic incident intake on failure.",
    supports:
      "Deterministic systemd unit checks, TCP listener checks, declared HTTP health probes and workspace threshold alert rules (up to 50 rules).",
    requires:
      "Enrolled online Edge and declared service monitor targets configured by a Workspace Admin.",
    limits:
      "Detection stays rules-based; raw PromQL/LogQL/Tempo rule authoring stays restricted outside customer workspace threshold rules.",
    scope: "scheduled polls · overlap guard · deterministic",
  },
  {
    id: "log-fingerprinting",
    index: "03",
    group: "monitoring",
    title: "Log collection and adaptive error deduplication",
    summary:
      "Collects declared application log streams, extracts normalized error templates and deduplicates repeated bursts before triggering incident investigations.",
    supports:
      "Dynamic template fingerprinting, burst tracking, exclusion/silence policies and collector health tracking per source.",
    requires:
      "Configured journald unit or explicit file log source paths on an enrolled Edge.",
    limits:
      "Collects configured diagnostic streams only; not an arbitrary host-wide log indexing pipeline.",
    scope: "template hash · burst dedup · collector health",
  },
  {
    id: "evidence",
    index: "04",
    group: "monitoring",
    title: "Bounded diagnostic evidence collection",
    summary:
      "Captures a fixed, read-only diagnostic bundle at incident time so operators and agents start from timestamped probe output rather than guesswork.",
    supports:
      "Six fixed probes: systemd_status, journald_logs, port_status, process_health, http_health and app_log.",
    requires:
      "Declared unit names, ports, endpoints or allowlisted log paths for the monitored service.",
    limits:
      "Size-capped, redacted where configured and fenced as untrusted data; no arbitrary file reads.",
    scope: "6 read-only probes · capped · redacted",
  },
  {
    id: "coordination",
    index: "05",
    group: "investigation",
    title: "AI coordinator and conditional delegation",
    summary:
      "A coordinator classifies the incident, decides when specialist delegation is useful, dispatches agents through a controlled tool surface and reconciles returned findings.",
    supports:
      "Domain-based routing, durable queued investigation admission with tenant concurrency limits and deterministic fallback when an upstream model times out.",
    requires:
      "An open incident or service monitor trigger and a connected Edge for diagnostic probes.",
    limits:
      "The coordinator cannot approve or execute a host change; genuine remote LLM diagnosis remains under live staging qualification.",
    scope: "conditional routing · queued · deterministic fallback",
  },
  {
    id: "interactive-engineer",
    index: "06",
    group: "investigation",
    title: "Interactive AI Engineer and fleet Q&A",
    summary:
      "Operators open live chat sessions with the coordinator to query host load, top processes, database health, incidents or synced source context using read-only tools.",
    supports:
      "Streaming chat threads, @specialist mentions, starter operational prompts and custom read-only workspace assistants.",
    requires:
      "Active workspace membership (Workspace Admin or Member) and an enabled workspace AI model.",
    limits:
      "Interactive sessions use read-only diagnostic tools by default; mutating tools require explicit policy and human confirmation gates.",
    scope: "live Q&A · streaming · read-only tools",
  },
  {
    id: "incident-collaboration",
    index: "07",
    group: "investigation",
    title: "Incident-scoped operator collaboration",
    summary:
      "Unifies alert lifecycle events, closed-loop phase status and operator follow-up questions to the AI coordinator and specialists inside one incident thread.",
    supports:
      "Merged chronological incident timeline, @specialist follow-up queries and attributed human/AI messages per incident.",
    requires:
      "An open or historical incident in the operator's authenticated workspace.",
    limits:
      "Scoped strictly to the active incident and workspace; follow-up chat answers cannot bypass dual-admin remediation approval.",
    scope: "incident group thread · operator + AI · phase status",
  },
  {
    id: "specialists",
    index: "08",
    group: "investigation",
    title: "Specialist diagnostic agents",
    summary:
      "Six specialist domains cover causality, reliability, services, compute, network and storage, each working with a constrained, read-only tool set.",
    supports:
      "Incident investigator, SRE and observability, operations, compute, network and storage specialists.",
    requires:
      "Evidence relevant to the specialist's domain; the coordinator chooses which agents to dispatch.",
    limits:
      "Specialists cannot mutate hosts, widen permissions or query outside their allowlisted tools.",
    scope: "6 domains · read-only · domain-selected",
  },
  {
    id: "critique",
    index: "09",
    group: "investigation",
    title: "Evidence synthesis and diagnosis critique",
    summary:
      "The coordinator attaches every claim to an evidence identifier and rules out plausible alternatives. Applicable critical-severity diagnoses receive a zero-tool critic audit.",
    supports:
      "Cited root cause, rejected hypotheses, confidence reporting and supported-or-unsupported critic verdicts.",
    requires:
      "A completed root-cause analysis and the incident evidence bundle.",
    limits:
      "The critic cannot fetch new host data or review a proposed change; it audits diagnosis quality only.",
    scope: "cited findings · zero-tool critic · critical cases",
  },
  {
    id: "provider-independence",
    index: "10",
    group: "investigation",
    title: "Provider-independent AI architecture",
    summary:
      "Supports Sentrune-managed model routes today and a Company-scoped AI configuration supporting OpenAI-compatible and Anthropic protocols with write-only sealed keys.",
    supports:
      "Model selection, write-only credential custody and metered usage attribution separating Managed, Company BYOK and customer worker modes.",
    requires:
      "Pilot evaluations run on team-managed capacity; Company-level BYOK configuration requires Company Owner role.",
    limits:
      "Customer BYOK over public HTTPS and customer-hosted BYOW workers remain in development and are not yet generally available in the pilot.",
    scope: "OpenAI-compatible · Anthropic · managed in pilot",
  },
  {
    id: "proposals",
    index: "11",
    group: "governance",
    title: "Typed remediation proposals",
    summary:
      "Converts a recommended fix into an allowlisted action with an explicit target, server-derived risk classification and the recovery checks it depends on.",
    supports:
      "Allowlisted actions such as restarting a systemd service, terminating a conflicting process or bounded log/cache cleanup.",
    requires:
      "An evidence-backed diagnosis and workspace policy that permits the action.",
    limits:
      "Free-form shell is not part of the proposal surface; proposals carry canonical hashes and cannot be edited at approval time.",
    scope: "allowlisted actions · exact target · canonical hash",
  },
  {
    id: "action-review",
    index: "12",
    group: "governance",
    title: "Second-pass action review",
    summary:
      "Before human approval, a zero-tool reviewer checks the evidence behind the proposal, the exact target, the blast radius and the fail-closed consequence.",
    supports:
      "Approve-to-human-approval or reject decisions with reasons and evidence references.",
    requires:
      "A typed proposal plus root-cause and critic context.",
    limits:
      "Reviewer approval never bypasses the human gate, and the reviewer cannot execute a change.",
    scope: "reviewer ≠ critic · human gate preserved",
  },
  {
    id: "authorization",
    index: "13",
    group: "governance",
    title: "Dual-admin human authorization",
    summary:
      "Customer workspace remediation requires two distinct Workspace Admins (neither the proposer) to review and sign the exact target, action and expiry window.",
    supports:
      "Scoped, HMAC-signed, nonce-bound grants enforced by Manager and re-verified on Edge.",
    requires:
      "Two distinct authenticated org_admin users bound to the target workspace.",
    limits:
      "No model recommendation is authorization. Single-signer or expired grants are refused, never refreshed; live staging mutation runs remain pending final qualification.",
    scope: "2 distinct org_admin signers · proposer ≠ approver",
  },
  {
    id: "execution",
    index: "14",
    group: "governance",
    title: "Restricted execution on Edge",
    summary:
      "Edge revalidates both admin signatures, target state, nonce and expiry locally before executing the approved action inside its restricted runner.",
    supports:
      "One approved action on one target, with the execution receipt recorded before any recovery claim is made.",
    requires:
      "A valid dual-signed human grant and a supported action for the target host.",
    limits:
      "No free-form commands, no additional actions and no automatic rollback.",
    scope: "local revalidation · one action · no auto-rollback",
  },
  {
    id: "verification",
    index: "15",
    group: "governance",
    title: "Independent recovery verification",
    summary:
      "A separate read-only verifier re-checks service state, port binding and HTTP health across an observation window before recovery is marked verified.",
    supports:
      "Multi-pass post-execution probes across unit status, socket state and declared HTTP health checks.",
    requires:
      "Declared verification criteria attached to the proposed remediation.",
    limits:
      "The verifier can only verify; it cannot mutate, roll back or close an incident whose checks fail.",
    scope: "multi-pass · fresh probes · operator closure",
  },
  {
    id: "audit",
    index: "16",
    group: "governance",
    title: "Tamper-evident audit ledger and chain check",
    summary:
      "Records approvals, execution receipts, verification results and workspace admin mutations in an HMAC hash-chained audit ledger verifiable inside the workspace.",
    supports:
      "Workspace-scoped audit queries, live chain integrity checks (head/anchor sequence bounds) and metadata-only platform audit separation.",
    requires:
      "Authenticated Workspace Admin role and configured audit integrity key on Manager.",
    limits:
      "Tamper-evident within database retention bounds rather than immutable WORM storage; external audit checkpoints and general non-tx hardening remain in progress.",
    scope: "HMAC hash-chained · scoped readback · verify API",
  },
  {
    id: "company-workspaces",
    index: "17",
    group: "governance",
    title: "Company Account, Workspaces and tenant isolation",
    summary:
      "Separates Company Account ownership and AI usage governance from isolated Workspaces holding hosts, monitors, incidents, write-only secrets and RBAC.",
    supports:
      "Multiple Workspaces per Company, org_admin / member / viewer roles, AES-GCM write-only workspace secrets vault and strict operator separation.",
    requires:
      "Provisioned customer account and explicit workspace membership to view operational data.",
    limits:
      "Platform operators are refused entry to customer workspaces; permanent workspace deletion and standalone Company-only login remain in progress.",
    scope: "Company → Workspaces · RBAC · zero operator bypass",
  },
  {
    id: "edge-agent",
    index: "18",
    group: "operations",
    title: "Single-use Edge enrollment and Linux agent",
    summary:
      "A Go-native agent enrolls using a short-lived, single-use hashed token, runs as a systemd or OpenRC service and enforces node policy locally.",
    supports:
      "Guided /setup enrollment, systemd and OpenRC targets, local grant revalidation and a restricted action runner.",
    requires:
      "A Linux host and outbound HTTPS/TLS connectivity.",
    limits:
      "No inbound port is opened, and no SSH credential is required for discovery or governed execution.",
    scope: "single-use token · Go · systemd / OpenRC",
  },
  {
    id: "service-inspection",
    index: "19",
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
    index: "20",
    group: "operations",
    title: "Storage, network and HTTP diagnostics",
    summary:
      "Additional probes cover filesystem pressure, certificate validity, DNS/TCP reachability, network namespaces and declared HTTP health endpoints.",
    supports:
      "Filesystem capacity and inode pressure, certificate expiry, DNS/TCP/HTTP checks, netns inspection and endpoint response verification.",
    requires:
      "Configured mount points, ports and health endpoints for the monitored service.",
    limits:
      "Bounded read-only diagnostic probes; not a full-fleet packet capture or synthetic external ping network.",
    scope: "capacity · TLS · DNS/TCP · netns",
  },
  {
    id: "connectivity",
    index: "21",
    group: "operations",
    title: "Secure outbound connectivity via Frontier",
    summary:
      "Edge connects to Sentrune through Frontier using authenticated outbound-only TLS sessions bound to the host's workspace identity.",
    supports:
      "Authenticated outbound sessions, mTLS/HMAC request binding and Edge-side grant revalidation.",
    requires:
      "Outbound HTTPS/TLS connectivity from the Linux host to Frontier.",
    limits:
      "Customer firewalls need no inbound port or agent listener; Manager never initiates inbound connections into customer networks.",
    scope: "zero inbound ports · outbound-only TLS",
  },
];
