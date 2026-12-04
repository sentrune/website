import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  FileSearch,
  Fingerprint,
  Gauge,
  LockKeyhole,
  ScrollText,
  ServerCog,
  ShieldCheck,
  TerminalSquare,
  Waypoints,
} from "lucide-react";

export const alertFailures = [
  {
    title: "Detection is not diagnosis.",
    body: "An alert can tell you checkout-api is down. It rarely tells you the unit reloaded, the worker exited, or which obvious explanation the evidence contradicts.",
  },
  {
    title: "Humans re-derive context under pressure.",
    body: "At 02:00, an on-call engineer reopens dashboards, greps logs and guesses. Response time turns into archaeology while the service stays down.",
  },
  {
    title: "A guess is not a safe action.",
    body: "Restarting the wrong service can extend an outage. Without scope, authorization and verification, automation only makes mistakes arrive faster.",
  },
] as const;

export const aiCapabilities: ReadonlyArray<{
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
  status?: string;
}> = [
  {
    icon: FileSearch,
    title: "Bounded evidence collection",
    description:
      "Fixed, read-only probes across systemd, journald, ports, processes, HTTP and application logs. Output is capped, redacted and treated as untrusted data.",
    detail: "systemd · journald · ports · process · HTTP",
  },
  {
    icon: BrainCircuit,
    title: "Causal investigation",
    description:
      "Confirmed findings, rejected hypotheses and a stated confidence level — each attached to the evidence that produced it. The reasoning trail is visible.",
    detail: "confirmed_findings · rejected_hypotheses · confidence",
  },
  {
    icon: TerminalSquare,
    title: "Typed remediation proposals",
    description:
      "Structured actions with target, risk and required verification, validated against an allowlist before a human ever sees them.",
    detail: "allowlisted actions · no free-form shell",
  },
  {
    icon: Waypoints,
    title: "Provider-independent by design",
    description:
      "The investigation layer is not tied to a single model vendor. Bring-your-own AI workers, keys and customer-owned execution are planned.",
    detail: "shared workers today · BYO planned",
    status: "Planned",
  },
] as const;

export const securityHighlights: ReadonlyArray<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: LockKeyhole,
    title: "Workspace isolation",
    description:
      "Tenant identity comes from authenticated claims, never from client input. Cross-workspace access is refused by design.",
  },
  {
    icon: Fingerprint,
    title: "Role-based authorization",
    description:
      "Separate roles govern who can observe, approve and administer. Proposers cannot approve their own actions.",
  },
  {
    icon: ShieldCheck,
    title: "Restricted execution",
    description:
      "Allowlisted actions, scoped targets and authorization revalidation immediately before the Edge executes anything.",
  },
  {
    icon: ScrollText,
    title: "Tamper-evident audit",
    description:
      "An append-only, hash-chained record links detection, evidence, approval, execution and verification.",
  },
] as const;

export const gettingStartedSteps = [
  {
    index: "01",
    title: "Install the Edge agent",
    description:
      "A Go-native agent installs as a systemd service, dials outbound and needs no inbound host port.",
    meta: "Available in pilot",
    detail: "opskeeper-edge.service · outbound TLS",
  },
  {
    index: "02",
    title: "Connect a workspace",
    description:
      "Enrollment is single-use and short-lived. Pilot workspaces are provisioned directly with the Sentrune team while self-serve onboarding is built.",
    meta: "P15 in development",
    detail: "single-use token · provisioned with the team",
  },
  {
    index: "03",
    title: "Validate one investigation",
    description:
      "Reproduce a synthetic failure on staging, review the evidence trail and inspect the proposal before any production write action is considered.",
    meta: "P13/P14 validated on staging",
    detail: "synthetic incident · review before execution",
  },
] as const;

export const platformComponents: ReadonlyArray<{
  icon: LucideIcon;
  name: string;
  role: string;
  description: string;
}> = [
  {
    icon: ServerCog,
    name: "Manager",
    role: "Control plane",
    description:
      "Identity, workspace-scoped APIs, storage, policy, approvals and audit. The Manager decides what is authorized.",
  },
  {
    icon: Waypoints,
    name: "Frontier",
    role: "Tunnel broker",
    description:
      "Brokers authenticated TLS tunnels. Both the Manager and the Edge dial outbound, so customer hosts need no inbound ports.",
  },
  {
    icon: Gauge,
    name: "Edge",
    role: "Linux agent",
    description:
      "Runs on the customer's host, collects bounded evidence and enforces node policy during approved execution.",
  },
] as const;
