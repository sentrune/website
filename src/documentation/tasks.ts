type TaskLink = { label: string; href: string };

export type DocTask = {
  prerequisite: TaskLink;
  customer: string;
  team: string;
  observation: string;
  stop: string;
  next: TaskLink;
};

// Public task contracts. Source and qualification review belongs in the private
// documentation review manifest, rather than in customer-facing metadata.
export const docTasks: Record<string, DocTask> = {
  "start/pilot": {
    prerequisite: { label: "Invitation and a private pilot contact", href: "/early-access/" },
    customer: "Sponsor, Workspace Admin and host owner: prepare the host/service brief, named participants, exclusions, success checks and pause/end request.",
    team: "The pilot team confirms eligibility and evaluation terms, then supplies the private access, enrollment, configuration and exit procedures for the agreed host.",
    observation: "Both sides can read back the same target, diagnostic scope, model/data destinations, approvers, test window and exit responsibilities.",
    stop: "Keep the host disconnected while any required person, data boundary, approved artifact or exit procedure is missing.",
    next: { label: "Prepare guided Edge enrollment", href: "/docs/start/linux-edge/" },
  },
  "start/linux-edge": {
    prerequisite: { label: "An agreed pilot brief and workspace membership", href: "/docs/start/pilot/" },
    customer: "The Linux host owner reviews the supplied installer/version, effective privileges and destination/CA details, then follows the private enrollment procedure with the Workspace Admin.",
    team: "Supply the approved distribution and host-specific steps, expected identity, credential handling, failure branch and pause/end procedure. This page is preparation and readback guidance.",
    observation: "The intended workspace shows the expected Edge identity, a recent connection and a timestamped permitted read-only result from that host.",
    stop: "A wrong identity, certificate failure, rejected credential or unavailable first result needs private review before service configuration.",
    next: { label: "Prepare the first service configuration", href: "/docs/start/first-service/" },
  },
  "start/first-service": {
    prerequisite: { label: "A connected Edge and first read-only result", href: "/docs/start/linux-edge/#confirm-connection" },
    customer: "The service operator supplies the exact systemd unit, required port, local HTTP path, healthy baseline and any separately approved log source; the Workspace Admin coordinates configuration.",
    team: "Confirm the supported monitor/source subset and provide the private configuration/readback steps for the invited pilot. Discovery does not supply this approval.",
    observation: "Saved configuration, a fresh check and a stored log sample (if logs are in scope) have separate readbacks for the intended service.",
    stop: "A portless target, unsupported source, missing sample, unknown baseline or out-of-scope dependency requires review rather than a fabricated healthy result.",
    next: { label: "Read monitoring coverage and error groups", href: "/docs/operations/monitoring/" },
  },
  "platform/ai-engineer": {
    prerequisite: { label: "Explicit access to the intended workspace", href: "/docs/admin/workspaces/" },
    customer: "Open the team-supplied Console, choose the workspace and AI Engineer, select a resource mention, edit a bounded question and inspect its actual tool result before asking a follow-up.",
    team: "Provide invited Console access and confirm the available resource, tools, model path and permitted sources. Request a private walkthrough when a control or source is unavailable.",
    observation: "The thread identifies the mentioned resource, tool arguments/status/result and answer; Session context identifies mentioned objects and knowledge references.",
    stop: "A denied, stale, partial or unavailable lookup remains a gap. Clarify the target or request an approved fresh observation; do not turn it into a diagnosis or repair.",
    next: { label: "Interpret sources and unavailable results", href: "/docs/platform/ai-engineer/#sources-and-availability" },
  },
  "platform/specialists": {
    prerequisite: { label: "A concrete question or investigation record", href: "/docs/platform/ai-engineer/" },
    customer: "Match the unanswered question to a role, then read the actual attributed findings and evidence references in the session or incident.",
    team: "Confirm which profiles, tools and investigation path are enabled for the evaluation; explain any missing participation record.",
    observation: "You can distinguish a role definition from a participant that actually ran, and identify its input, finding and unresolved evidence.",
    stop: "A persona name or catalogue entry alone cannot establish participation, isolation, approval or recovery.",
    next: { label: "Read the incident evidence and actual participants", href: "/docs/operations/incidents/#read-investigation" },
  },
  "platform/connection-security": {
    prerequisite: { label: "An approved host and enrollment artifact", href: "/docs/start/linux-edge/#confirm-eligibility" },
    customer: "The host owner and security reviewer compare the effective TLS mode, CA, server name, credential revision, service user, capabilities and writable paths with the supplied procedure.",
    team: "Provide the connection/identity checklist, effective installation details, supported credential procedure and distribution/update responsibilities for this host.",
    observation: "The expected identity connects with the approved configuration and returns a fresh permitted observation; certificate and credential failures are distinguishable.",
    stop: "Do not reconnect with unknown TLS settings, bypass a certificate refusal or extend host privileges to make a failed setup work.",
    next: { label: "Review evidence and model destinations", href: "/docs/platform/architecture/#evidence-and-model-processing" },
  },
  "platform/architecture": {
    prerequisite: { label: "The proposed host, service and diagnostic scope", href: "/docs/start/pilot/#agree-on-scope" },
    customer: "The platform/security reviewer maps host ownership, outbound connection, TLS termination, evidence sources, inference and knowledge processing destinations.",
    team: "Supply the pilot-specific topology and data-handling agreement, including retained evidence, configured model path and unresolved retention/deletion requirements.",
    observation: "Each data destination and authority boundary has a responsible owner; the host tunnel is distinct from model and knowledge processing.",
    stop: "Unresolved destinations, privilege requirements or data-handling terms must be settled before enrollment or wider collection.",
    next: { label: "Review workspace access and approver eligibility", href: "/docs/admin/workspaces/" },
  },
  "admin/workspaces": {
    prerequisite: { label: "Named pilot participants and intended Company", href: "/docs/start/pilot/#prepare-people" },
    customer: "The Company Owner and Workspace Admin confirm explicit operational membership and eligible approvers. Use only the access path supplied for the invited Console.",
    team: "Provide the supported membership/Company Owner grant walkthrough and explain denied access through the private channel; no public account or ownership transfer is performed here.",
    observation: "The intended workspace is accessible under the assigned role. An explicit Company Owner self-grant records Admin membership without changing ownership or other members.",
    stop: "Denied access or unclear approver eligibility is a stop condition; do not borrow sessions or move evidence to bypass it.",
    next: { label: "Review Company AI policy and workspace usage", href: "/docs/admin/ai-usage/" },
  },
  "admin/ai-usage": {
    prerequisite: { label: "Confirmed Company authority and workspace scope", href: "/docs/admin/workspaces/" },
    customer: "Read the available Company AI Configuration and Plan & AI usage views with the approved role; compare the UTC period, workspace attribution and specific interruption reason.",
    team: "Confirm which views the pilot role can access and provide a scoped readback when they are unavailable. Explain the active model configuration and enforced controls.",
    observation: "Known, unknown and unpriced usage stay distinct; the refusal or partial-result record names the control that stopped work.",
    stop: "An unavailable allowance, unknown count or missing reason cannot become zero, a price or permission to retry. Preserve the job reference for review.",
    next: { label: "Troubleshoot an interrupted investigation", href: "/docs/operations/troubleshooting/#investigation-interrupted" },
  },
  "operations/incidents": {
    prerequisite: { label: "A known service baseline and configured coverage", href: "/docs/operations/monitoring/" },
    customer: "The responder opens the intended incident, reads evidence and hypotheses separately, follows the linked conversation, and inspects any proposal, decision, receipt and recovery result.",
    team: "Provide the supported incident/readback walkthrough and reconcile unavailable artifacts or uncertain execution with the host owner.",
    observation: "Every conclusion has a target and time; a refusal stays refused and a failed or missing recovery check stays unresolved.",
    stop: "Missing decisive evidence, an out-of-scope target or uncertain execution prevents the next operational action.",
    next: { label: "Review a pending proposal before deciding", href: "/docs/operations/authorization/" },
  },
  "operations/monitoring": {
    prerequisite: { label: "A reviewed service/check and log-source configuration", href: "/docs/start/first-service/" },
    customer: "The operator reads declared checks, observation times and collection state. For an error group, compare its source, occurrence window and stored representative sample.",
    team: "Confirm supported checks, source access/output limits, private readback steps and any separately validated notification path.",
    observation: "No monitor, failed check, missing sample and successfully collected empty results remain distinct; an error group is not treated as a proven cause.",
    stop: "Stale collection, a missing source or unsupported target requires a scoped diagnostic review, not a healthy/zero-error conclusion.",
    next: { label: "Follow the resulting incident", href: "/docs/operations/incidents/" },
  },
  "operations/authorization": {
    prerequisite: { label: "A pending, evidence-backed proposal and eligible humans", href: "/docs/operations/incidents/#read-decision" },
    customer: "The eligible approver uses the supplied pending-proposal readback to compare target, version, action, window and recovery criteria, then approves or refuses using the agreed process.",
    team: "Confirm the actual approval rule and provide the private pending-proposal/decision walkthrough and recorded outcome for this pilot.",
    observation: "The recorded human decision matches the exact proposal; incomplete, refused, expired or mismatched authority does not permit execution.",
    stop: "If readback or material conditions change, stop and obtain a newly reviewed proposal. An approval is not a receipt or proof of recovery.",
    next: { label: "Read execution and fresh recovery separately", href: "/docs/operations/recovery/" },
  },
  "operations/recovery": {
    prerequisite: { label: "The reviewed proposal, baseline and actual receipt state", href: "/docs/operations/authorization/#after-authorization" },
    customer: "The service operator compares the receipt with newly timestamped checks for the exact target against the agreed criteria and observation window.",
    team: "Provide the supported recovery readback and reconcile missing receipts, failed checks or unavailable verification sources with the host owner.",
    observation: "Recovery is demonstrated, failed or inconclusive from fresh evidence, independently of whether execution succeeded.",
    stop: "Unknown execution must be reconciled before repetition; failed or inconclusive recovery needs another governed decision for any further change.",
    next: { label: "Review the retained decision and outcome record", href: "/docs/operations/audit/" },
  },
  "operations/audit": {
    prerequisite: { label: "Workspace access and an incident/proposal reference", href: "/docs/admin/workspaces/" },
    customer: "The reviewer follows the retained event range, actors, decisions, receipt and recovery evidence, then reads any integrity result within its stated range.",
    team: "Supply the available scoped history/integrity readback and explain missing events, unavailable artifacts or retention boundaries through the private review process.",
    observation: "Event coverage, retained range, chain integrity, execution and recovery are individually identifiable, including gaps.",
    stop: "A broken/missing chain or absent event must be investigated; an integrity pass cannot fill an event gap or certify recovery.",
    next: { label: "Prepare a private escalation for a record gap", href: "/docs/operations/troubleshooting/#prepare-escalation" },
  },
  "operations/troubleshooting": {
    prerequisite: { label: "The intended target and last observed result", href: "/docs/operations/monitoring/#check-freshness" },
    customer: "The operator chooses the symptom branch, records its discriminator and time window, and stops any exercise whose authority, effect or evidence is uncertain.",
    team: "Use the private pilot channel to provide the approved diagnostic step, reconcile unknown execution and confirm whether work can safely resume.",
    observation: "The escalation distinguishes TLS from identity, collection from health, admission from diagnosis, and execution from recovery.",
    stop: "Do not reinstall, widen access, duplicate investigations or repeat changes while the underlying outcome remains unknown.",
    next: { label: "Review pause/end responsibilities when work must stop", href: "/docs/start/pilot/#pause-or-end" },
  },
};

export const docTaskPaths = [
  { id: "connect", title: "Connect and establish evidence", description: "Prepare people and scope, enroll the agreed host, then check configuration and fresh collection.", slugs: ["start/pilot", "start/linux-edge", "start/first-service", "operations/monitoring"] },
  { id: "ask", title: "Ask an everyday question", description: "Confirm workspace access, ask about a resource and inspect the actual result. An incident is not required; the specialist catalogue remains an optional reference.", slugs: ["admin/workspaces", "platform/ai-engineer"] },
  { id: "incident", title: "Handle an incident", description: "Separate observations, diagnosis, human decisions, execution and recovery, including unresolved outcomes.", slugs: ["operations/incidents", "operations/authorization", "operations/recovery", "operations/audit", "operations/troubleshooting"] },
  { id: "trust", title: "Review trust and governance", description: "Trace host privileges, data destinations, operational membership and Company AI usage before widening scope.", slugs: ["platform/connection-security", "platform/architecture", "admin/workspaces", "admin/ai-usage"] },
] as const;
