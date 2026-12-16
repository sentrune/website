"use client";

import { ArrowRight, ChevronDown, Link2, Search, X } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { catalog, domains, domainGuides, type Domain } from "./catalog";

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("hashchange", notify);
  window.addEventListener("atlas-filter", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("atlas-filter", notify);
  };
}

function filter(query: string, job: string, replace = false) {
  const url = new URL(location.href);
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  if (job) url.searchParams.set("job", job);
  else url.searchParams.delete("job");
  url.hash = "";
  if (url.href === location.href) return;
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
  window.dispatchEvent(new Event("atlas-filter"));
}

export function Directory() {
  const locationState = useSyncExternalStore(
    subscribe,
    () => location.search + location.hash,
    () => "",
  );
  const [search, fragment] = locationState.split("#");
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const job = params.get("job") ?? "";
  const group = Object.hasOwn(domains, job) ? job : "";
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = catalog.filter((entry) => {
    if (group && group !== entry.domain) return false;
    const fields = [entry.title, entry.summary, entry.requirement, entry.boundary, domains[entry.domain], ...(entry.aliases ?? [])]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => fields.includes(term));
  });
  const sections = (Object.keys(domains) as Domain[])
    .map((domain) => ({ domain, entries: results.filter((entry) => entry.domain === domain) }))
    .filter(({ entries }) => entries.length > 0);

  return (
    <section id="capabilities" className="feature-directory wrap" aria-labelledby="feature-directory-title">
      <div className="feature-section-heading">
        <h2 id="feature-directory-title">Find the capability.<br />Know its boundaries.</h2>
        <p>Browse the work you need to do, then open a capability for its setup, operating boundaries and next guide.</p>
      </div>
      <div className="feature-filter">
        <label className="feature-search">
          <Search size={20} aria-hidden="true" />
          <input
            type="search"
            value={query}
            placeholder="Try “service”, “approval” or “disk”"
            aria-label="Search capabilities"
            onChange={(event) => filter(event.target.value, group, Boolean(query))}
          />
        </label>
        <div role="group" aria-label="Filter capabilities by job" className="feature-options">
          <button type="button" aria-pressed={!group} onClick={() => filter(query, "")}>All capabilities</button>
          {Object.entries(domains).map(([id, label]) => (
            <button type="button" key={id} aria-pressed={group === id} onClick={() => filter(query, id)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="feature-count">
        <span role="status">
          {results.length} {results.length === 1 ? "capability" : "capabilities"}
          {query.trim() ? ` matching “${query.trim()}”` : ""}
        </span>
        {(group || query) && (
          <button type="button" onClick={() => filter("", "")}><X size={14} aria-hidden="true" />Clear filters</button>
        )}
      </div>
      {sections.length > 1 && (
        <nav className="feature-domain-index" aria-label="Capability sections">
          {sections.map(({ domain, entries }) => (
            <a key={domain} href={`#feature-domain-${domain}`} aria-current={fragment === `feature-domain-${domain}` ? "location" : undefined}>
              <span>{domains[domain]}</span><span>{entries.length} capabilities<ArrowRight size={15} aria-hidden="true" /></span>
            </a>
          ))}
        </nav>
      )}
      {!results.length && (
        <div className="feature-empty">
          <h3>No capabilities match those filters.</h3>
          <p>Try a broader term such as “service”, or clear the job filter.</p>
          <button type="button" onClick={() => filter("", "")}>Show all capabilities <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}
      {sections.map(({ domain, entries }) => {
        const guide = domainGuides[domain];
        return (
          <section key={domain} className="feature-domain" aria-labelledby={`feature-domain-${domain}`}>
            <div className="feature-domain-heading">
              <h3 id={`feature-domain-${domain}`}>{domains[domain]}</h3>
              <p>{guide.description}</p>
              <Link href={guide.href}>{guide.label} <ArrowRight size={16} aria-hidden="true" /></Link>
              <a className="feature-back-to-catalogue" href="#capabilities">Back to catalogue</a>
            </div>
            <div className="feature-entries">
              {entries.map((entry) => (
                <article key={entry.id} id={entry.id} className="feature-entry">
                  <div className="feature-entry-overview">
                    <div className="feature-entry-heading">
                      <h4>{entry.title}</h4>
                      <a className="feature-capability-link" href={`#${entry.id}`} aria-label={`Link to ${entry.title}`}>
                        <Link2 size={16} aria-hidden="true" />
                      </a>
                    </div>
                    <p>{entry.summary}</p>
                  </div>
                  <details className="feature-entry-details" open={terms.length > 0 || fragment === entry.id}>
                    <summary aria-label={`Setup and boundaries for ${entry.title}`}>
                      <span>Setup and boundaries</span><ChevronDown size={17} aria-hidden="true" />
                    </summary>
                    <div>
                      <dl>
                        <div><dt>Setup</dt><dd>{entry.requirement}</dd></div>
                        <div><dt>Boundary</dt><dd>{entry.boundary}</dd></div>
                      </dl>
                      <Link href={entry.guide.href}>
                        {entry.guide.label} <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      {entry.example && <Link href={entry.example.href}>{entry.example.label} <ArrowRight size={15} aria-hidden="true" /></Link>}
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
