import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Gauge,
  KeyRound,
  Layers,
  ServerCog,
  Waypoints,
} from "lucide-react";

export const billingHierarchy = [
  {
    name: "Company Account",
    role: "Commercial owner",
    description:
      "The planned billing entity. A Company Account groups one or more workspaces and holds the commercial terms.",
  },
  {
    name: "Workspaces",
    role: "Operational scope",
    description:
      "Hosts, monitors and incidents. Usage is recorded per workspace under the Company Account.",
  },
] as const;

export type PricingTerm = {
  label: string;
  description: string;
  icon: LucideIcon;
};

export const pricingTerms: readonly PricingTerm[] = [
  {
    label: "Company Account subscription",
    description:
      "Commercial subscriptions are being designed around a Company Account that can group one or more workspaces. Packaging is being set with pilot customers.",
    icon: ServerCog,
  },
  {
    label: "Included AI usage",
    description:
      "Usage is recorded per workspace and capped during the pilot. No invoice is issued, and commercial allowances will follow the Company Account hierarchy.",
    icon: BrainCircuit,
  },
  {
    label: "Additional AI usage",
    description:
      "Overage, workspace budgets and spend alerts are part of the planned Company Account model. No overage billing exists today.",
    icon: Gauge,
  },
  {
    label: "Bring your own AI",
    description:
      "Planned support for a customer-provided provider key or worker. The investigation layer is designed to stay provider-independent.",
    icon: KeyRound,
  },
  {
    label: "Pilot investigation capacity",
    description:
      "Pilot investigations are run by Sentrune in a managed environment. Standalone shared-worker capacity is not offered today.",
    icon: Waypoints,
  },
  {
    label: "Dedicated capacity",
    description:
      "Reserved AI and execution capacity for larger estates, planned as the commercial model matures.",
    icon: Layers,
  },
];

export const pilotIncludes = [
  {
    title: "A scoped workspace",
    body: "A deliberately small workspace for evaluating the loop: a handful of customer-owned hosts, monitored services and an investigation cap for the exercise.",
  },
  {
    title: "Guided onboarding",
    body: "The Sentrune team provisions the workspace and works through the first incident with your operators. There is no self-serve signup.",
  },
  {
    title: "Safe evaluation",
    body: "The full loop is exercised with synthetic incidents before any production write access is considered.",
  },
] as const;

export const pricingFaq = [
  {
    question: "Are prices available yet?",
    answer:
      "No. Commercial terms are being finalized with pilot workspaces, and this site does not publish prices, launch dates or entitlement guarantees.",
  },
  {
    question: "Do I need my own AI provider key?",
    answer:
      "Not in the pilot. Pilot investigations are run by Sentrune in a managed environment. Bring-your-own AI keys and workers are planned, not required today.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "No public free tier has been announced. Pilot workspaces are scoped individually with the Sentrune team.",
  },
  {
    question: "How is AI usage measured and billed?",
    answer:
      "Usage is recorded per workspace. The planned commercial hierarchy is Company Account → Workspaces: the Company Account is the billing entity, and workspaces group hosts, monitors and incidents. Billing is not implemented today.",
  },
  {
    question: "What happens when a workspace reaches its cap?",
    answer:
      "Investigation is refused rather than silently billed. Opt-in overage and hard budget limits are planned for the commercial release.",
  },
  {
    question: "Can I sign up and start billing myself?",
    answer:
      "No. Public registration, checkout and billing are not open. Pilot workspaces are provisioned directly with the team.",
  },
] as const;

export const pricingFacts = [
  "Prices are not published.",
  "No checkout or billing is implemented.",
  "Pilot workspaces are scoped with the team.",
] as const;

export const commercialNotes = {
  planned:
    "The commercial model is still being shaped with pilot customers. Nothing on this page is a quote or a contractual commitment.",
  pilotUsage:
    "AI usage is recorded per workspace and capped during the pilot. There is no checkout, invoice or overage billing.",
  pilotCta:
    "Pilot workspaces are scoped directly with the team while public onboarding and billing are built.",
} as const;
