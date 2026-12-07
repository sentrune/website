export type ChangelogCategory = "New" | "Improved" | "Fixed" | "Preview";

export type ChangelogEntry = {
  slug: string;
  date: string;
  title: string;
  category: ChangelogCategory;
  kind?: string;
  summary: string;
  highlights?: readonly string[];
  details?: readonly string[];
  scope?: string;
};

export const changelogEntries: readonly ChangelogEntry[] = [
  {
    slug: "governed-incident-workflow-private-preview",
    date: "2026-12-05",
    title: "Governed incident workflow validated in private preview",
    category: "Preview",
    kind: "Milestone",
    summary:
      "Detection, diagnostic evidence, AI investigation, human approval and recovery checks were exercised together in a controlled environment.",
    highlights: [
      "Read-only diagnostic collection",
      "Evidence-backed AI findings",
      "Scoped remediation approvals",
      "Independent recovery checks",
    ],
    details: [
      "Guided onboarding, single-use Edge enrollment, organization-scoped approvals and a durable investigation queue were exercised in the same private preview environment.",
      "This entry records an internal validation checkpoint, not general availability or a public release.",
    ],
    scope: "Preview checkpoint. Not a public product release.",
  },
];
