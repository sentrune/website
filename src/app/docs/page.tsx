import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { docGroups, docHref, docsArticles } from "@/documentation/content";
import { docTaskPaths } from "@/documentation/tasks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Documentation",
  description: "Prepare a guided Sentrune pilot, connect a Linux Edge, and follow incidents through human authorization and recovery verification.",
  path: "/docs/",
});

export default function DocsPage() {
  return (
    <div className="docs-index">
      <header className="docs-index-header">
        <h1>Sentrune documentation</h1>
        <p>Ask everyday infrastructure questions, understand service observations and handle incidents through human decisions and fresh recovery evidence.</p>
      </header>
      <section className="docs-start-path" aria-labelledby="docs-start-heading">
        <div><h2 id="docs-start-heading">Start with one service you know.</h2><p>Work with the Sentrune team on one non-production Linux host. Agree the scope before connecting, then establish a baseline and rehearse a supervised incident.</p></div>
        <Link href="/docs/start/pilot/">Prepare your pilot <ArrowRight size={19} aria-hidden="true" /></Link>
      </section>
      <section className="docs-task-paths" id="task-paths" aria-labelledby="docs-paths-heading">
        <h2 id="docs-paths-heading">Choose the task you need to complete</h2>
        <p>Start with a question, establish monitoring evidence, or follow an incident. Each path keeps customer actions and private team handoffs explicit.</p>
        <ol>{docTaskPaths.map((path) => <li key={path.id} id={`path-${path.id}`}>
          <h3>{path.title}</h3><p>{path.description}</p>
          <ol>{path.slugs.map((slug) => {
            const article = docsArticles.find((entry) => entry.slug === slug)!;
            return <li key={slug}><Link href={docHref(article)}>{article.title}</Link></li>;
          })}</ol>
        </li>)}</ol>
      </section>
      <section className="docs-definitions" aria-labelledby="docs-terms-heading">
        <h2 id="docs-terms-heading">The terms you will meet</h2>
        <dl>
          <div><dt>AI Engineer</dt><dd>Conversational infrastructure assistance and coordinated investigation. Ask questions, inspect evidence and review proposed actions with your team.</dd></div>
          <div><dt>Company Account</dt><dd>The company configuration and commercial governance context that groups workspaces.</dd></div>
          <div><dt>Workspace</dt><dd>The operational scope for membership, hosts, service monitors, incidents, and evidence.</dd></div>
          <div><dt>Edge</dt><dd>The agent on a customer-owned Linux host. It collects permitted diagnostics and checks local execution policy.</dd></div>
          <div><dt>Investigation worker</dt><dd>Compute for a scoped investigation job, distinct from a specialist persona or the host-side Edge.</dd></div>
        </dl>
      </section>
      <div className="docs-index-groups">
        {docGroups.map((group) => <section key={group} aria-labelledby={`docs-group-${group.toLowerCase()}`}>
          <h2 id={`docs-group-${group.toLowerCase()}`}>{group}</h2>
          <ul>{docsArticles.filter((article) => article.group === group).map((article) => <li key={article.slug}><Link href={docHref(article)}><span><strong>{article.title}</strong><span>{article.summary}</span></span><ArrowUpRight size={19} aria-hidden="true" /></Link></li>)}</ul>
        </section>)}
      </div>
      <section className="docs-index-boundary" aria-labelledby="docs-boundary-heading">
        <h2 id="docs-boundary-heading">Use the guides with your pilot team.</h2>
        <p>The team confirms host eligibility, supplies the approved installer and agrees the diagnostic and authorization scope. Use these guides to prepare your connection, interpret evidence and make informed operational decisions.</p>
        <nav aria-label="Product context"><Link href="/product/">Product</Link><Link href="/how-it-works/">How it works</Link><Link href="/features/">Features and limits</Link><Link href="/security/">Security</Link></nav>
      </section>
    </div>
  );
}
