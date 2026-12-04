import type { LucideIcon } from "lucide-react";
import { Gauge, KeyRound, Layers, ServerCog, Waypoints, BrainCircuit } from "lucide-react";

export type PricingTerm = {
  label: string;
  description: string;
  status: "Pilot" | "Finalizing" | "Planned";
  icon: LucideIcon;
};

export const pricingTerms: readonly PricingTerm[] = [
  {
    label: "Platform subscription",
    description:
      "A workspace-level subscription covering monitoring, investigation and governance. Final packaging is being set with pilot customers.",
    status: "Finalizing",
    icon: ServerCog,
  },
  {
    label: "Included AI usage",
    description:
      "Each workspace receives a daily investigation allowance. In the pilot, usage is metered per workspace and capped rather than billed.",
    status: "Pilot",
    icon: BrainCircuit,
  },
  {
    label: "Additional AI usage",
    description:
      "Planned opt-in overage with budget alerts. A workspace can refuse investigation once its budget is reached instead of silently overspending.",
    status: "Planned",
    icon: Gauge,
  },
  {
    label: "Bring your own AI",
    description:
      "Planned support for a customer-provided provider key or worker. The investigation layer is designed to be provider-independent.",
    status: "Planned",
    icon: KeyRound,
  },
  {
    label: "Execution model",
    description:
      "Shared investigation and execution capacity is used in the pilot. Customer-owned execution is planned for later.",
    status: "Pilot",
    icon: Waypoints,
  },
  {
    label: "Dedicated capacity",
    description:
      "Reserved AI and execution capacity for larger estates. Planned as the commercial model matures.",
    status: "Planned",
    icon: Layers,
  },
];

export const pricingFaq = [
  {
    question: "Are prices available yet?",
    answer:
      "No. Commercial terms are being finalized with pilot workspaces, and this site does not publish prices, launch dates or entitlement guarantees.",
  },
  {
    question: "Do I need my own AI provider key?",
    answer:
      "Not in the pilot. Shared investigation workers are used. Bring-your-own AI keys and workers are planned, not required today.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "No public free tier has been announced. Pilot workspaces are scoped individually with the Sentrune team.",
  },
  {
    question: "How is AI usage measured?",
    answer:
      "Usage is metered per workspace, with a daily investigation cap in the pilot. The cap exists to make cost visible before commercial metering is introduced.",
  },
  {
    question: "What happens when a workspace reaches its cap?",
    answer:
      "Investigation is refused rather than silently billed. Opt-in overage and hard budget limits are planned for the commercial release.",
  },
  {
    question: "Can I sign up and start billing myself?",
    answer:
      "No. Public registration, checkout and billing are not implemented. Pilot workspaces are provisioned directly with the team.",
  },
] as const;
