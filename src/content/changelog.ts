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
    title: "Evidence, human decisions and recovery checks in one workflow",
    category: "Preview",
    summary:
      "The private-preview workflow connects a detected service failure to diagnostic evidence, AI findings, a scoped human decision and fresh recovery checks.",
    highlights: [
      "Read-only diagnostic collection",
      "Evidence-backed AI findings",
      "Scoped remediation approvals",
      "Independent recovery checks",
    ],
    details: [
      "Review the evidence behind a proposed action, keep authorization separate from AI recommendations and inspect fresh health checks after execution.",
      "Available for discussion through guided, invitation-only pilot evaluations. This work was exercised in a private environment.",
    ],
    scope: "Private preview; not a public release.",
  },
];
