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
    title: "The governed incident loop reaches private preview",
    category: "Preview",
    summary:
      "Detection, evidence, AI investigation, typed proposals, signed approval, restricted execution and independent verification now form one exercised loop in the private preview environment.",
    details: [
      "Deterministic detection opens an incident and captures bounded, read-only evidence from the host.",
      "The investigation presents confirmed findings, rejected hypotheses and a confidence level before any action is proposed.",
      "Remediation remains a typed, allowlisted proposal. A human authorizes one action for one time window, and the Edge executes only that action.",
      "Verification uses fresh probes; a successful command is not treated as recovery.",
    ],
    scope: "Private preview · not a customer release",
  },
  {
    slug: "guided-onboarding-private-preview",
    date: "2026-12-05",
    title: "Guided onboarding exercised in private preview",
    category: "Preview",
    summary:
      "The onboarding path has been exercised end to end with the Sentrune team, from Edge installation to the first synthetic incident.",
    details: [
      "Edge enrollment is single-use and time-limited.",
      "A workspace is provisioned with the team; there is no public self-serve flow.",
      "The first evaluation uses synthetic incidents in a non-production environment.",
    ],
    scope: "Private preview · provisioned with the team",
  },
  {
    slug: "customer-facing-site-and-changelog",
    date: "2026-12-05",
    title: "A clearer product site, and a home for product notes",
    category: "Improved",
    summary:
      "The site now leads with the product, the incident loop, the security model and the pilot path. Significant customer-facing changes are recorded here instead of being repeated across marketing pages.",
    scope: "Public website",
  },
];
