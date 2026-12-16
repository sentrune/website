import { changelogEntries } from "@/content/changelog";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  path: "/changelog/",
  title: "Changelog",
  description: "Follow customer-facing Sentrune improvements and understand the scope of private-preview workflows.",
});

const formatDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export default function Changelog() {
  return (
    <div className="sa-page">
      <div className="sa-mast"><div className="wrap"><h1>Changelog</h1><p>Product changes and private previews from the Sentrune team.</p></div></div>
      <div className="wrap sa-journal">
        {changelogEntries.map((entry) => (
          <article className="sa-split" key={entry.slug} id={entry.slug}>
            <div><time dateTime={entry.date}>{formatDate.format(new Date(entry.date))}</time><code>{entry.category === "Preview" ? "Private preview" : entry.category}</code></div>
            <div>
              <h2>{entry.title}</h2>
              <p>{entry.summary}</p>
              {entry.highlights && <ul>{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
              {entry.details?.map((detail) => <p key={detail}>{detail}</p>)}
              {entry.scope && <p>{entry.scope}</p>}
              <Link className="inline" href="/docs/operations/incidents/">Follow the incident workflow <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
