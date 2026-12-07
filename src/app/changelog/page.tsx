import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { changelogEntries, type ChangelogCategory } from "@/content/changelog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Changelog",
  description:
    "Product updates, improvements and private-preview milestones for Sentrune. Each entry is labeled by its availability.",
  path: "/changelog/",
  ogTitle: "Sentrune changelog — dated updates and preview milestones",
});

const categoryBadge: Record<ChangelogCategory, "accent" | "info" | "ok" | "warn"> = {
  New: "accent",
  Improved: "info",
  Fixed: "ok",
  Preview: "warn",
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

function getYear(date: string): string {
  return date.slice(0, 4);
}

const entries = [...changelogEntries].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export default function ChangelogPage() {
  return (
    <>
      <header className="border-b border-line bg-base">
        <Container className="py-12 sm:py-16">
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-3">
            Sentrune / Updates
          </p>
          <h1 className="type-page mt-3">Changelog</h1>
          <p className="lead mt-4 max-w-2xl">
            Product updates, improvements and private-preview milestones. Each
            entry is labeled by its availability.
          </p>
        </Container>
      </header>

      <section className="bg-base py-12 sm:py-16">
        <Container>
          <ol className="divide-y divide-line border-t border-line">
            {entries.map((entry) => (
              <li
                key={entry.slug}
                id={entry.slug}
                className="grid gap-6 py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12"
              >
                <div className="min-w-0">
                  <time
                    dateTime={entry.date}
                    className="block font-mono text-[0.8125rem] font-medium text-ink"
                  >
                    {formatDate(entry.date)}
                  </time>
                  <p className="mt-1 font-mono text-[0.75rem] text-ink-3">
                    {getYear(entry.date)}
                  </p>
                </div>

                <article className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={categoryBadge[entry.category]} dot>
                      {entry.category === "Preview"
                        ? "Private preview"
                        : entry.category}
                    </Badge>
                    {entry.kind ? (
                      <Badge tone="outline">{entry.kind}</Badge>
                    ) : null}
                  </div>

                  <h2 className="type-subsection mt-4 text-ink">{entry.title}</h2>
                  <p className="copy mt-3">{entry.summary}</p>

                  {entry.highlights ? (
                    <div className="mt-6">
                      <p className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-3">
                        Highlights
                      </p>
                      <ul className="mt-2.5 grid gap-2 border-y border-line py-3 sm:grid-cols-2">
                        {entry.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-2.5 text-[0.875rem] text-ink-2"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 translate-y-[-1px] bg-accent"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {entry.details ? (
                    <div className="mt-5 space-y-2.5 text-[0.875rem] leading-[1.6] text-ink-2">
                      {entry.details.map((detail) => (
                        <p key={detail}>{detail}</p>
                      ))}
                    </div>
                  ) : null}

                  {entry.scope ? (
                    <p className="mt-5 font-mono text-[0.75rem] text-ink-3">
                      {entry.scope}
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>

          <p className="mt-8 border-t border-line pt-6 text-[0.875rem] leading-[1.6] text-ink-3">
            Public release history will appear here as customer-facing versions
            become available.
          </p>
        </Container>
      </section>
    </>
  );
}
