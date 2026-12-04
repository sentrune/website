import type { LucideIcon } from "lucide-react";
import {
  Cable,
  Clock,
  Fingerprint,
  LockKeyhole,
  ScrollText,
  ShieldCheck,
  Users,
} from "lucide-react";

export type SecurityControl = {
  index: string;
  title: string;
  summary: string;
  mechanism: string;
  icon: LucideIcon;
};

export const securityControls: readonly SecurityControl[] = [
  {
    index: "01",
    title: "Workspace and tenant isolation",
    summary:
      "Tenant identity is derived from authenticated claims, not from anything the client sends. Cross-workspace requests fail rather than falling back to a default organization.",
    mechanism: "authenticated claims · tenant-scoped queries · 404 on cross-tenant",
    icon: LockKeyhole,
  },
  {
    index: "02",
    title: "Role-based authorization",
    summary:
      "Platform roles and organization roles are separate. The person who proposes a remediation cannot be the person who approves it.",
    mechanism: "platform admin / user / viewer · org_admin / member / viewer",
    icon: Users,
  },
  {
    index: "03",
    title: "Approval integrity",
    summary:
      "Approval binds one action to one target and one time window. The authorization is hashed and signed, and destructive actions can require a second signature.",
    mechanism: "authorization hash · HMAC signature · expiry · dual sign",
    icon: Fingerprint,
  },
  {
    index: "04",
    title: "Restricted execution",
    summary:
      "The Edge runs allowlisted actions inside a restricted runner. The control plane never executes host commands directly.",
    mechanism: "action allowlist · scope checks · node policy · revalidation",
    icon: ShieldCheck,
  },
  {
    index: "05",
    title: "Replay prevention",
    summary:
      "Execution authorization is time-bounded and nonce-bound. A captured approval cannot be replayed later or against a different target.",
    mechanism: "short window · unique nonce · canonical request hash",
    icon: Clock,
  },
  {
    index: "06",
    title: "Tamper-evident audit",
    summary:
      "Write actions, approvals and verification results are appended to a hash-chained audit record. Missing integrity configuration fails closed rather than silently disabling the chain.",
    mechanism: "append-only · HMAC hash chain · operator attribution",
    icon: ScrollText,
  },
  {
    index: "07",
    title: "Edge enrollment and connectivity",
    summary:
      "Agents dial outbound through the tunnel broker, so no inbound host port is required. Enrollment tokens are single-use, time-limited and stored only as hashes.",
    mechanism: "outbound-only TLS · single-use token · hashed at rest",
    icon: Cable,
  },
];

export const securityNonClaims = [
  "No SOC 2, ISO 27001 or other certification is claimed.",
  "No production customer deployments or uptime commitments are implied.",
  "No automatic rollback is promised; failed verification returns the incident for review.",
  "Staging validation is evidence of a working loop, not a production guarantee.",
  "Public registration, full customer-admin approval flows and commercial billing are not fully launched.",
] as const;
