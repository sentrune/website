import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { articleText, type DocArticle } from "./content";
import { docTaskPaths, docTasks } from "./tasks";

export default function Article({ article }: { article: DocArticle }) {
  const task = docTasks[article.slug];
  const paths = docTaskPaths.filter((path) => (path.slugs as readonly string[]).includes(article.slug));
  const readingMinutes = Math.max(2, Math.ceil(articleText(article).split(/\s+/).length / 200));

  return (
    <>
      <article className="docs-article" aria-labelledby="docs-article-title">
        <nav className="docs-breadcrumb" aria-label="Breadcrumb">
          <Link href="/docs/">Docs</Link><span aria-hidden="true">/</span><span>{article.group}</span>
        </nav>
        <header className="docs-article-header">
          <h1 id="docs-article-title">{article.title}</h1>
          <p className="docs-description">{article.summary}</p>
          <div className="docs-article-facts"><span>{article.audience}</span><span>{readingMinutes} min read</span></div>
          <p className="docs-outcome"><strong>Your outcome</strong> {article.outcome}</p>
        </header>
        <section className="docs-task-brief" aria-labelledby="docs-task-heading">
          <h2 id="docs-task-heading">Before you start</h2>
          <p><strong>Prerequisite</strong> <Link href={task.prerequisite.href}>{task.prerequisite.label}</Link></p>
          <dl>
            <div><dt>Your action</dt><dd>{task.customer}</dd></div>
            <div><dt>Team handoff</dt><dd>{task.team}</dd></div>
            <div><dt>Completion check</dt><dd>{task.observation}</dd></div>
            <div><dt>Stop condition</dt><dd>{task.stop}</dd></div>
          </dl>
        </section>
        <details className="docs-mobile-toc">
          <summary>On this page</summary>
          <nav aria-label="Article contents"><ul>{article.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul></nav>
        </details>
        <div className="docs-prose">
          {article.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}><a href={`#${section.id}`}>{section.title}<span className="docs-heading-anchor" aria-hidden="true">#</span></a></h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.steps && <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              {section.table && <><p className="docs-table-hint">Scroll horizontally to read the full table.</p><div className="docs-table-scroll" tabIndex={0} role="region" aria-label={`${section.title} reference table`}><table>
                <thead><tr>{section.table.headings.map((heading) => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
                <tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
              </table></div></>}
              {section.note && <div className="docs-note"><Info size={19} aria-hidden="true" /><div><h3>{section.note.title}</h3><p>{section.note.body}</p></div></div>}
              {section.links && <nav className="docs-section-links" aria-label={`${section.title}: next tasks`}><ul>{section.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}<ArrowRight size={15} aria-hidden="true" /></Link></li>)}</ul></nav>}
            </section>
          ))}
        </div>
        <nav className="docs-related" aria-label="Related reading">
          <h2>Continue reading</h2>
          <ul>{article.related.map((link) => <li key={link.href}><Link href={link.href}>{link.label}<ArrowUpRight size={17} aria-hidden="true" /></Link></li>)}</ul>
        </nav>
        <nav className="docs-pagination" aria-label="Next supported task">
          <Link href="/docs/#task-paths"><span><small>Choose a task path</small>{paths.map((path) => path.title).join(" · ") || "Documentation overview"}</span></Link>
          <Link href={task.next.href} className="docs-pagination-next"><span><small>Next supported task</small>{task.next.label}</span><ArrowRight size={17} aria-hidden="true" /></Link>
        </nav>
      </article>
      <aside className="docs-toc">
        <nav aria-label="On this page">
          <h2>On this page</h2>
          <ul>{article.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul>
        </nav>
        <p>These guides support a scoped, guided evaluation. Confirm operational steps with your pilot team.</p>
      </aside>
    </>
  );
}
