"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import type { docGroups, docsSearchIndex } from "./content";

type SearchEntry = (typeof docsSearchIndex)[number];

function subscribeToQuery(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("docs-search-change", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("docs-search-change", onChange);
  };
}

function currentQuery() {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

function snippet(body: string, terms: string[], fallback: string) {
  const lower = body.toLowerCase();
  const positions = terms.map((term) => lower.indexOf(term)).filter((index) => index >= 0);
  if (!positions.length) return fallback;
  const match = Math.min(...positions);
  const start = match > 50 ? body.lastIndexOf(" ", match - 35) + 1 : 0;
  const end = Math.min(body.length, start + 165);
  return `${start ? "…" : ""}${body.slice(start, end).trim()}${end < body.length ? "…" : ""}`;
}

function findArticles(entries: SearchEntry[], query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return entries.flatMap((entry) => {
    const title = entry.title.toLowerCase();
    const keywords = entry.keywords.toLowerCase();
    const text = `${title} ${keywords} ${entry.body.toLowerCase()}`;
    if (!terms.every((term) => text.includes(term))) return [];
    const score = terms.reduce((total, term) => total + (title.includes(term) ? 5 : 0) + (keywords.includes(term) ? 2 : 0), 0);
    const section = entry.sections.map((section) => ({
      ...section,
      matches: terms.filter((term) => section.body.toLowerCase().includes(term)).length,
      titleMatches: terms.filter((term) => section.title.toLowerCase().includes(term)).length,
    })).sort((a, b) => b.matches - a.matches || b.titleMatches - a.titleMatches)[0];
    const match = section?.matches ? section : undefined;
    return [{ ...entry, score, section: match, snippet: snippet(match?.body ?? entry.body, terms, entry.summary) }];
  }).sort((a, b) => b.score - a.score);
}

export default function Sidebar({ entries, groups }: {
  entries: SearchEntry[];
  groups: readonly (typeof docGroups)[number][];
}) {
  const pathname = usePathname();
  const query = useSyncExternalStore(subscribeToQuery, currentQuery, () => "");
  const input = useRef<HTMLInputElement>(null);
  const mobileNavigation = useRef<HTMLDetailsElement>(null);
  const results = findArticles(entries, query);
  const searching = query.trim().length > 0;
  const current = entries.find((entry) => entry.href.replace(/\/$/, "") === pathname.replace(/\/$/, ""));

  function setQuery(value: string) {
    const params = new URLSearchParams(window.location.search);
    if (value) params.set("q", value); else params.delete("q");
    const search = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`);
    // Notify synchronously so controlled input text never trails a router transition.
    window.dispatchEvent(new Event("docs-search-change"));
  }

  function resultHref(entry: ReturnType<typeof findArticles>[number]) {
    const params = new URLSearchParams({ q: query });
    return `${entry.href}?${params.toString()}${entry.section ? `#${entry.section.id}` : "#docs-article-title"}`;
  }

  function navigation(label: string) {
    return (
      <nav aria-label={label} className="docs-navigation">
        <Link href="/docs/" className="docs-overview-link" aria-current={!current ? "page" : undefined} onClick={closeMobile}>
          Documentation overview
        </Link>
        {groups.map((group) => (
          <div className="docs-nav-group" key={group}>
            <h2>{group}</h2>
            <ul>
              {entries.filter((entry) => entry.group === group).map((entry) => (
                <li key={entry.href}>
                  <Link href={entry.href} aria-current={current?.href === entry.href ? "page" : undefined} onClick={closeMobile}>
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    );
  }

  function closeMobile() {
    if (mobileNavigation.current) mobileNavigation.current.open = false;
  }

  return (
    <aside className="docs-sidebar" aria-label="Documentation navigation and search">
      <div className="docs-search">
        <label htmlFor="docs-search-input">Search documentation</label>
        <div className="docs-search-control">
          <Search size={17} aria-hidden="true" />
          <input ref={input} id="docs-search-input" type="search" value={query}
            placeholder="Search guides…" autoComplete="off" spellCheck={false}
            aria-describedby="docs-search-status"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && searching) {
                setQuery("");
                event.stopPropagation();
              }
            }} />
          {searching && <button type="button" aria-label="Clear documentation search" onClick={() => { setQuery(""); input.current?.focus(); }}><X size={16} aria-hidden="true" /></button>}
        </div>
        <p id="docs-search-status" className="docs-search-status" role="status" aria-live="polite">
          {searching ? `${results.length} ${results.length === 1 ? "guide" : "guides"} found` : "Search titles, topics, and guide text."}
        </p>
      </div>
      {searching ? (
        <div className="docs-search-results">
          {results.length ? (
            <ul aria-label="Documentation search results">
              {results.map((entry) => (
                <li key={entry.href}>
                  <Link href={resultHref(entry)} onClick={closeMobile}>
                    <span className="docs-result-group">{entry.group}</span>
                    <strong>{entry.title}</strong>
                    {entry.section && <span className="docs-result-section">Jump to {entry.section.title}</span>}
                    <span>{entry.snippet}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="docs-search-empty">No guide matches “{query.trim()}”. Try a service symptom or a topic such as approval, enrollment, or recovery.</p>}
        </div>
      ) : (
        <>
          <div className="docs-desktop-navigation">{navigation("Documentation")}</div>
          <details ref={mobileNavigation} className="docs-mobile-navigation" onKeyDown={(event) => {
            if (event.key === "Escape" && mobileNavigation.current?.open) {
              mobileNavigation.current.open = false;
              mobileNavigation.current.querySelector("summary")?.focus();
            }
          }}>
            <summary>Browse guides <ChevronDown size={16} aria-hidden="true" /></summary>
            {navigation("Mobile documentation")}
          </details>
        </>
      )}
    </aside>
  );
}
