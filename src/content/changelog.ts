export type ChangelogCategory = "New" | "Improved" | "Fixed" | "Preview";

export type ChangelogEntry = {
  slug: string;
  date: string;
  title: string;
  category: ChangelogCategory;
  summary: string;
  details?: readonly string[];
  scope?: string;
};

export const changelogCategoryNotes: Record<ChangelogCategory, string> = {
  New: "A new customer-facing capability.",
  Improved: "A change to an existing customer experience.",
  Fixed: "A correction customers can observe.",
  Preview: "Private-preview work. Not generally available.",
};

export const changelogEntries: readonly ChangelogEntry[] = [
  {
    slug: "governed-incident-loop-private-preview",
    date: "2026-12-05",
    title: "The governed incident loop validated in private preview",
    category: "Preview",
    summary:
      "Detection, bounded evidence, AI investigation, typed proposals, signed approval, restricted execution and independent verification have been exercised end to end in a private preview environment.",
    details: [
      "Deterministic detection opens an incident and captures bounded, read-only evidence from a Linux host.",
      "The investigation returns confirmed findings, rejected hypotheses and a confidence level before any action is proposed.",
      "Remediation stays a typed, allowlisted proposal. A human authorizes one action for one time window, and the Edge executes only that action.",
      "Verification uses fresh probes; a successful command is not treated as recovery.",
      "Guided onboarding, single-use Edge enrollment, customer-scoped approvals and a durable investigation queue were exercised in the same environment.",
    ],
    scope:
      "Private preview · not a customer release · standalone workers are not offered",
  },
];
