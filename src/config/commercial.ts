export const pilotIncludes = [
  {
    title: "One Linux host to start",
    body: "Initial evaluation covers one customer-owned Linux host, declared service checks and a bounded investigation cap. Additional hosts can be discussed after the initial check.",
  },
  {
    title: "Guided onboarding",
    body: "The Sentrune team provisions your workspace and walks through the first incident with your operators. Self-serve signup is not open.",
  },
  {
    title: "Team-managed investigation",
    body: "Pilot investigations run in Sentrune-managed capacity over synthetic or non-production failures before any production write access is considered.",
  },
] as const;

export const futurePricingModel = [
  {
    title: "Company Account → Workspaces",
    summary:
      "Commercial subscriptions attach to a Company Account that groups one or more operational workspaces. Usage is recorded per workspace, while billing sits at the Company Account level.",
    status: "Planned hierarchy · billing not yet active",
  },
  {
    title: "Included AI usage and budget caps",
    summary:
      "Workspaces track AI investigation usage against a defined allowance. When a cap is reached, new investigations pause rather than triggering silent charges.",
    status: "Usage recorded in pilot · no invoices issued",
  },
  {
    title: "Additional capacity and BYO AI",
    summary:
      "Opt-in overage alerts, bring-your-own AI provider keys, customer-owned workers and dedicated capacity are in development for larger Linux estates.",
    status: "In development · not available in pilot",
  },
] as const;

export const pricingFaq = [
  {
    question: "Are prices available yet?",
    answer:
      "No. Public plans and subscription prices have not been announced, and this site does not publish rates, launch dates or entitlement guarantees.",
  },
  {
    question: "Do I need my own AI provider key?",
    answer:
      "Not in the pilot. Pilot investigations are team-managed by Sentrune. Bring-your-own AI keys and customer-owned workers remain in development and are not yet customer-facing.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "No public free tier has been announced. Invitation-only pilot evaluations are scoped individually with the Sentrune team starting with one Linux host.",
  },
  {
    question: "How will AI usage be measured and billed?",
    answer:
      "Usage is recorded per workspace under a Company Account → Workspaces hierarchy. The Company Account holds commercial terms while workspaces group hosts, monitors and incidents. Billing is not implemented for customers today.",
  },
  {
    question: "What happens when a workspace reaches its investigation cap?",
    answer:
      "Investigation is refused rather than silently billed. Opt-in overage and workspace budget controls are part of the planned commercial model.",
  },
  {
    question: "Can I sign up and start billing myself?",
    answer:
      "No. Public registration, checkout and commercial billing are not open. Pilot workspaces are provisioned directly with the Sentrune team.",
  },
] as const;

export const commercialNotes = {
  planned:
    "Commercial pricing is still being finalized. Nothing on this page is a quote or a contractual commitment.",
  pilotUsage:
    "Pilot AI usage is recorded per workspace and capped for the evaluation. No checkout, invoice or overage charge exists today.",
  pilotCta:
    "Invitation-only pilot evaluations start with one non-production Linux host and guided onboarding with the Sentrune team.",
} as const;
