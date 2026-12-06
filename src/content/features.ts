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

export type FeatureGroupId = "observe" | "investigate" | "govern";

export const featureGroups: ReadonlyArray<{
  id: FeatureGroupId;
  title: string;
  description: string;
}> = [
  {
    id: "observe",
    title: "Observe and detect",
    description:
      "Discover the estate, watch the right signals and collect bounded evidence when something fails.",
  },
  {
    id: "investigate",
    title: "Investigate and remediate",
    description:
      "Turn evidence into a probable cause, a constrained proposal and a verified outcome.",
  },
  {
    id: "govern",
    title: "Govern and connect",
    description:
      "Keep every action attributable and every host connection outbound-only.",
  },
];

export type Feature = {
  id: string;
  index: string;
  group: FeatureGroupId;
  title: string;
  summary: string;
  bullets: readonly string[];
  detail: string;
  icon: LucideIcon;
};

export const features: readonly Feature[] = [
  {
    id: "monitoring",
    index: "01",
    group: "observe",
    title: "Infrastructure monitoring and service discovery",
    summary:
      "Discover services on customer-owned Linux hosts and check them with host health signals, service state and direct probes. Sentrune collects bounded diagnostics; it does not replace your existing metrics, logging or tracing stack.",
    bullets: [
      "systemd units, listening ports, processes and HTTP endpoints",
      "Bounded host health signals, service state and log excerpts through the Edge agent",
      "Health checks scoped to a workspace and a monitored service",
    ],
    detail: "Edge probes · systemd · journald · ports · HTTP",
    icon: Activity,
  },
  {
    id: "detection",
    index: "02",
    group: "observe",
    title: "Incident detection",
    summary:
      "Failed probes open timestamped incidents with scope and severity. Detection stays deterministic, so the record of what happened does not depend on a model.",
    bullets: [
      "Rules-based health checks with recurrence and dependency context",
      "Incident timeline tied to affected hosts and services",
      "Deterministic detection separate from AI investigation",
    ],
    detail: "probe failures · correlation · incident record",
    icon: ScanSearch,
  },
  {
    id: "evidence",
    index: "03",
    group: "observe",
    title: "Diagnostic evidence",
    summary:
      "A bounded, read-only evidence set gives the investigation something real to work with — and gives the operator something inspectable to challenge.",
    bullets: [
      "systemd, journald, port, process, HTTP and application-log probes",
      "Size-capped snippets, redaction and untrusted-output fencing",
      "Every finding linked back to a probe and a timestamp",
    ],
    detail: "read-only probes · capped snippets · redaction",
    icon: FileSearch,
  },
  {
    id: "investigation",
    index: "04",
    group: "investigate",
    title: "Autonomous investigation",
    summary:
      "An evidence-grounded AI incident investigation proposes a probable root cause, confirmed findings, rejected hypotheses and a confidence level. The reasoning trail is part of the incident.",
    bullets: [
      "Model investigation with explicit provenance labels",
      "Confirmed findings and rejected hypotheses kept together",
      "Deterministic fallback labelled separately from model output",
    ],
    detail: "confidence · provenance · rejected hypotheses",
    icon: BrainCircuit,
  },
  {
    id: "remediation",
    index: "05",
    group: "investigate",
    title: "Governed remediation",
    summary:
      "Remediation is a typed proposal, not free-form shell. Allowlisted actions move through policy, human approval and a restricted execution path.",
    bullets: [
      "Allowlisted actions with target scope, risk and required verification",
      "Signed authorization with proposer exclusion and expiry",
      "Edge-enforced execution; the console never runs host commands",
    ],
    detail: "human approval · restricted runner · signed authorization",
    icon: TerminalSquare,
  },
  {
    id: "verification",
    index: "06",
    group: "investigate",
    title: "Independent recovery verification",
    summary:
      "A successful command is not treated as recovery. Fresh probes confirm service state, port binding and error rate across an observation window.",
    bullets: [
      "Separate verification stage after execution",
      "Fresh evidence rather than the execution exit code",
      "Unverified outcomes return the incident for human review",
    ],
    detail: "fresh probes · baseline window · separate stage",
    icon: CircleCheck,
  },
  {
    id: "audit",
    index: "07",
    group: "govern",
    title: "Audit and operational history",
    summary:
      "Detection, evidence, approval, execution and verification are connected in an append-only record, so an incident can be reconstructed after the fact.",
    bullets: [
      "Tamper-evident, hash-chained audit entries",
      "Operator identity and authorization attached to write actions",
      "Incident history retained for review and postmortems",
    ],
    detail: "append-only · hash chain · operator attribution",
    icon: ScrollText,
  },
  {
    id: "connectivity",
    index: "08",
    group: "govern",
    title: "Secure Edge connectivity",
    summary:
      "A Go-native agent dials outbound through an authenticated tunnel broker. Customer hosts need no inbound port, and enrollment is short-lived and single-use.",
    bullets: [
      "Outbound-only TLS connection through Frontier",
      "Single-use enrollment tokens stored as hashes",
      "Policy enforced locally by the Edge during execution",
    ],
    detail: "outbound-only · single-use enrollment · Go agent",
    icon: Cable,
  },
];

export const plannedFeatures = [
  {
    icon: BrainCircuit,
    title: "Bring your own AI",
    description:
      "Connect a preferred provider, key or worker instead of pilot-managed investigation capacity.",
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
