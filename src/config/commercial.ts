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
    title: "AI usage metering and allowance controls",
    summary:
      "The usage ledger separates Sentrune-managed model usage, Company BYOK usage and customer worker usage per workspace. Automated token-allowance reservation and spend-cap enforcement exist in code, while the pilot currently uses bounded daily investigation limits with automated token enforcement disabled.",
    status: "Ledger active in pilot · automated token enforcement currently disabled",
  },
  {
    title: "Funding modes and worker placement",
    summary:
      "Pilot investigations run on Sentrune-managed model capacity and shared control-plane workers. Company-level BYOK connections (OpenAI-compatible and Anthropic) and customer-hosted BYOW investigation workers are implemented in development and are not yet generally qualified.",
    status: "Managed pilot today · public BYOK & BYOW unqualified live",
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
      "In the pilot today, daily investigation and backlog caps bound scope without any billing or overage charge. Automated monthly token reservation and hard-cap refusal are implemented in code (currently disabled for the pilot) so commercial workspaces can pause new investigations rather than trigger silent charges once enabled.",
  },
  {
    question: "Can I sign up and start billing myself?",
    answer:
      "No. Public registration, checkout and commercial billing are not open. Pilot workspaces are provisioned directly with the Sentrune team.",
  },
] as const;

export const commercialNotes = {
  availability:
    "Public plans and subscription prices have not been announced. Public signup, checkout and customer billing are not available.",
  evaluationTerms:
    "The Sentrune team confirms the scope and terms of each invitation-only evaluation before onboarding. No public free tier has been announced.",
  pilotLimits:
    "Daily investigations, queued work and the budget for each investigation are bounded separately. Review the limit and any incomplete result with the team before changing the scope. The pilot does not trigger billing or an overage charge.",
  planned:
    "Commercial pricing is still being finalized. Nothing on this page is a quote or a contractual commitment.",
  pilotUsage:
    "AI usage is attributed to the requesting workspace, within the scope and limits agreed for your guided evaluation.",
  pilotCta:
    "Invitation-only pilot evaluations start with one non-production Linux host and guided onboarding with the Sentrune team.",
} as const;
