"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  Activity,
  ArrowRight,
  ChevronDown,
  Network,
  Search,
  ServerCog,
  ShieldCheck,
  X,
} from "lucide-react";
import { featureGroups, features, type FeatureGroupId } from "@/content/features";

const examples = {
  monitoring: ["See how detection works", "/how-it-works/#stage-detect"],
  investigation: ["Inspect incident evidence", "/product/?view=incident#workbench"],
  governance: ["Review a pending proposal", "/product/?view=approval#workbench"],
  operations: ["See what Edge collects", "/how-it-works/#stage-evidence"],
} as const;

const groupIcons = {
  monitoring: Activity,
  investigation: Network,
  governance: ShieldCheck,
  operations: ServerCog,
} satisfies Record<FeatureGroupId, typeof Activity>;

const searchIndex = features.map((feature) => ({
  feature,
  text: [
    feature.title,
    feature.summary,
    feature.supports,
    feature.requires,
    feature.limits,
    feature.scope,
  ]
    .join(" ")
    .toLowerCase(),
}));

const filtersChanged = "sentrune-capability-filters";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener(filtersChanged, update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener(filtersChanged, update);
  };
}

function readFilters() {
  return window.location.search;
}

function initialFilters() {
  return "";
}

function setFilter(key: "job" | "q", value: string) {
  const url = new URL(window.location.href);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  if (key === "job") {
    // Clearing a prior deep link keeps the new results and the URL aligned.
    url.hash = "";
    window.history.pushState(null, "", url);
  } else {
    window.history.replaceState(null, "", url);
  }
  window.dispatchEvent(new Event(filtersChanged));
}

export function CapabilityBrowser() {
  const searchInput = useRef<HTMLInputElement>(null);
  const params = new URLSearchParams(
    useSyncExternalStore(subscribe, readFilters, initialFilters),
  );
  const query = params.get("q") ?? "";
  const groupFilter =
    featureGroups.find((group) => group.id === params.get("job"))?.id ?? "";
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matchingFeatures = searchIndex.filter(
    ({ feature, text }) =>
      (!groupFilter || feature.group === groupFilter) &&
      terms.every((term) => text.includes(term)),
  );
  const count = matchingFeatures.length;

  function clearSearch() {
    searchInput.current?.focus();
    setFilter("q", "");
  }

  return (
    <section
      id="catalogue"
      className="capabilities-browser"
      aria-labelledby="capability-browser-title"
    >
      <div className="container-x">
        <noscript>
          <style>{".capabilities-toolbar { display: none !important; }"}</style>
        </noscript>
        <div className="capabilities-browser-head">
          <h2 className="astra-title" id="capability-browser-title">
            Find a capability
          </h2>
          <p className="capabilities-count" role="status">
            {count} {count === 1 ? "capability" : "capabilities"}
          </p>
        </div>

        <div className="capabilities-toolbar">
          <div
            className="capabilities-search"
            role="search"
            aria-label="Capability catalogue"
          >
            <Search aria-hidden="true" />
            <label className="sr-only" htmlFor="capability-search">
              Search capabilities
            </label>
            <input
              autoComplete="off"
              id="capability-search"
              name="q"
              onChange={(event) => setFilter("q", event.currentTarget.value)}
              placeholder="Try “systemd” or “verification”…"
              ref={searchInput}
              type="search"
              value={query}
            />
            {query && (
              <button type="button" onClick={clearSearch} aria-label="Clear search">
                <X aria-hidden="true" />
              </button>
            )}
          </div>
          <div
            className="capabilities-filters"
            role="group"
            aria-label="Filter by operational job"
          >
            <button
              type="button"
              aria-pressed={!groupFilter}
              onClick={() => setFilter("job", "")}
            >
              All
            </button>
            {featureGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                aria-pressed={group.id === groupFilter}
                onClick={() => setFilter("job", group.id)}
              >
                {group.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {count === 0 ? (
          <div className="capabilities-empty">
            <h3>No matching capabilities</h3>
            <p>
              Try a different search term or select All to search across
              operational jobs.
            </p>
            <button type="button" onClick={clearSearch}>
              Clear search
            </button>
          </div>
        ) : (
          <div className="capabilities-groups">
            {featureGroups.map((group) => {
              const entries = matchingFeatures.filter(
                ({ feature }) => feature.group === group.id,
              );
              if (!entries.length) return null;
              const Icon = groupIcons[group.id];
              const [label, href] = examples[group.id];

              return (
                <section
                  className="capabilities-group"
                  id={group.id}
                  key={group.id}
                  aria-labelledby={group.id + "-title"}
                >
                  <header className="capabilities-group-heading">
                    <span>
                      <Icon aria-hidden="true" />
                    </span>
                    <div>
                      <h3 id={group.id + "-title"}>{group.title}</h3>
                      <p>{group.description}</p>
                      <a href={href}>
                        {label} <ArrowRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </header>
                  <div className="capabilities-entries">
                    {entries.map(({ feature }) => (
                      <details
                        className="capabilities-entry"
                        id={feature.id}
                        key={feature.id}
                      >
                        <summary>
                          <span className="capabilities-entry-main">
                            <span className="capabilities-entry-meta">
                              <code>{feature.index}</code>
                              <span>{feature.scope}</span>
                            </span>
                            <strong>{feature.title}</strong>
                            <span className="capabilities-entry-summary">
                              {feature.summary}
                            </span>
                          </span>
                          <ChevronDown aria-hidden="true" />
                        </summary>
                        <dl>
                          <div>
                            <dt>Supports</dt>
                            <dd>{feature.supports}</dd>
                          </div>
                          <div>
                            <dt>Requires</dt>
                            <dd>{feature.requires}</dd>
                          </div>
                          <div>
                            <dt>Limits</dt>
                            <dd>{feature.limits}</dd>
                          </div>
                        </dl>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
