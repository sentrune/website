import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import {
  changelogCategoryNotes,
  changelogEntries,
  type ChangelogCategory,
} from "@/content/changelog";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Product changelog",
  description:
    "Product notes for the autonomous AI infrastructure engineer: capabilities, improvements, fixes and clearly labelled private-preview milestones.",
  path: "/changelog/",
  ogTitle: "Sentrune changelog — product notes and preview milestones",
});

const categoryTone: Record<ChangelogCategory, string> = {
  New: "bg-accent",
  Improved: "bg-info",
  Fixed: "bg-ok",
  Preview: "bg-warn",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

const entries = [...changelogEntries].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        eyebrow="Changelog"
        title="Product notes, with the boundary made clear."
        description="A record of customer-facing changes to Sentrune. Preview notes describe work validated in a private environment; they are not general releases, availability commitments or purchase terms."
        actions={
          <>
            <Button href={siteConfig.links.earlyAccess}>
              Discuss a pilot
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/how-it-works/" variant="secondary">
              See the workflow
            </Button>
          </>
        }
        aside={
          <div className="rounded-[var(--radius-md)] border border-line bg-panel/70 p-5">
            <p className="mono-label">How to read this</p>
            <ul className="mt-4 space-y-3">
              {(
                Object.entries(changelogCategoryNotes) as [
                  ChangelogCategory,
                  string,
                ][]
              ).map(([category, description]) => (
                <li key={category} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`mt-[0.45rem] size-1.5 shrink-0 rounded-full ${categoryTone[category]}`}
                  />
                  <div>
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-2">
                      {category}
                    </p>
                    <p className="mt-0.5 text-[0.75rem] leading-[1.5] text-ink-3">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow">Release notes</p>
              <p className="mt-3 max-w-xs text-[0.8125rem] leading-[1.65] text-ink-2">
                Only material, customer-facing changes are listed. Preview work is
                labelled and never presented as a release.
              </p>
              <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3">
                {entries.length} {entries.length === 1 ? "note" : "notes"} · newest first
              </p>
            </aside>

            <div>
              <ol className="border-t border-line">
                {entries.map((entry) => (
                  <li
                    key={entry.slug}
                    id={entry.slug}
                    className="grid gap-5 border-b border-line py-8 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-10"
                  >
                    <div>
                      <time
                        dateTime={entry.date}
                        className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3"
                      >
                        {formatDate(entry.date)}
                      </time>
                      <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-2">
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full ${categoryTone[entry.category]}`}
                        />
                        {entry.category}
                      </p>
                    </div>

                    <div>
                      <h2 className="type-subsection">{entry.title}</h2>
                      <p className="copy mt-3 max-w-2xl">{entry.summary}</p>
                      {entry.details ? (
                        <ul className="mt-4 max-w-2xl space-y-2">
                          {entry.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2.5 text-[0.8125rem] leading-[1.6] text-ink-2"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-line-strong"
                              />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {entry.scope ? (
                        <p className="mt-5 border-l border-line-accent pl-3 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-3">
                          {entry.scope}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-5 max-w-2xl text-[0.75rem] leading-[1.6] text-ink-3">
                Dates record when a note was added to this changelog. A preview note
                is not a release date or a promise of availability.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTA
        eyebrow="Next"
        title="Read the loop, then decide what to evaluate."
        description="The product and security pages explain the mechanism. A pilot is where the evidence, approval and verification records have to hold up for your team."
        secondaryHref="/product/"
        secondaryLabel="Explore the product"
      />
    </>
  );
}
