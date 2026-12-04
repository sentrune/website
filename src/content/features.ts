import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BrainCircuit,
  Cable,
  CircleCheck,
  FileSearch,
  ScanSearch,
  ScrollText,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";

export type FeatureStatus = "Pilot" | "Staging validated" | "Planned";

export type Feature = {
  id: string;
  index: string;
  title: string;
  summary: string;
  bullets: readonly string[];
  detail: string;
  status: FeatureStatus;
  icon: LucideIcon;
};

export const features: readonly Feature[] = [
  {
    id: "monitoring",
    index: "01",
    title: "Linux monitoring and service discovery",
    summary:
      "Discover services on customer-owned Linux hosts and watch them with host metrics, logs, traces and direct probes — without replacing the tooling already in place.",
    bullets: [
      "systemd units, listening ports, processes and HTTP endpoints",
      "Node, process, log and trace collection through the Edge agent",
      "Health checks scoped to a workspace and a monitored service",
    ],
    detail: "Edge collectors · systemd · journald · ports · HTTP",
    status: "Pilot",
    icon: Activity,
  },
  {
    id: "detection",
    index: "02",
    title: "Incident detection",
    summary:
      "Failed probes open timestamped incidents with scope and severity. Detection stays deterministic, so the record of what happened does not depend on a model.",
    bullets: [
      "Rules-based health checks with recurrence and dependency context",
      "Incident timeline tied to affected hosts and services",
      "Deterministic detection separate from AI investigation",
    ],
    detail: "probe failures · correlation · incident record",
    status: "Pilot",
    icon: ScanSearch,
  },
  {
    id: "investigation",
    index: "03",
    title: "Autonomous investigation",
    summary:
      "An evidence-grounded investigation proposes a probable root cause, confirmed findings, rejected hypotheses and a confidence level. The reasoning trail is part of the incident.",
    bullets: [
      "Model investigation with explicit provenance labels",
      "Confirmed findings and rejected hypotheses kept together",
      "Deterministic fallback labelled separately from model output",
    ],
    detail: "P13 validated on staging · confidence · provenance",
    status: "Staging validated",
    icon: BrainCircuit,
  },
  {
    id: "evidence",
    index: "04",
    title: "Diagnostic evidence",
    summary:
      "A bounded, read-only evidence set gives the investigation something real to work with — and gives the operator something inspectable to challenge.",
    bullets: [
      "systemd, journald, port, process, HTTP and application-log probes",
      "Size-capped snippets, redaction and untrusted-output fencing",
      "Every finding linked back to a probe and a timestamp",
    ],
    detail: "read-only probes · capped snippets · redaction",
    status: "Pilot",
    icon: FileSearch,
  },
  {
    id: "remediation",
    index: "05",
    title: "Governed remediation",
    summary:
      "Remediation is a typed proposal, not free-form shell. Allowlisted actions move through policy, human approval and a restricted execution path.",
    bullets: [
      "Allowlisted actions with target scope, risk and required verification",
      "Signed authorization with proposer exclusion and expiry",
      "Edge-enforced execution; the console never runs host commands",
    ],
    detail: "P14 validated on staging · human approval · restricted runner",
    status: "Staging validated",
    icon: TerminalSquare,
  },
  {
    id: "verification",
    index: "06",
    title: "Independent recovery verification",
    summary:
      "A successful command is not treated as recovery. Fresh probes confirm service state, port binding and error rate across an observation window.",
    bullets: [
      "Separate verification stage after execution",
      "Fresh evidence rather than the execution exit code",
      "Unverified outcomes return the incident for human review",
    ],
    detail: "fresh probes · baseline window · separate stage",
    status: "Staging validated",
    icon: CircleCheck,
  },
  {
    id: "audit",
    index: "07",
    title: "Audit and operational history",
    summary:
      "Detection, evidence, approval, execution and verification are connected in an append-only record, so an incident can be reconstructed after the fact.",
    bullets: [
      "Tamper-evident, hash-chained audit entries",
      "Operator identity and authorization attached to write actions",
      "Incident history retained for review and postmortems",
    ],
    detail: "append-only · hash chain · operator attribution",
    status: "Pilot",
    icon: ScrollText,
  },
  {
    id: "connectivity",
    index: "08",
    title: "Secure Edge connectivity",
    summary:
      "A Go-native agent dials outbound through an authenticated tunnel broker. Customer hosts need no inbound port, and enrollment is short-lived and single-use.",
    bullets: [
      "Outbound-only TLS connection through Frontier",
      "Single-use enrollment tokens stored as hashes",
      "Policy enforced locally by the Edge during execution",
    ],
    detail: "outbound-only · single-use enrollment · Go agent",
    status: "Pilot",
    icon: Cable,
  },
];

export const plannedFeatures = [
  {
    icon: BrainCircuit,
    title: "Bring your own AI",
    description:
      "Connect a preferred provider, key or worker instead of using shared investigation capacity.",
  },
  {
    icon: ShieldCheck,
    title: "Customer-owned execution",
    description:
      "Run the investigation and execution workers inside infrastructure you control.",
  },
  {
    icon: Activity,
    title: "Dedicated capacity",
    description:
      "Reserve execution and AI capacity for larger estates as the commercial model matures.",
  },
] as const;
