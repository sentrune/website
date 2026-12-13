import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Masthead } from "@/components/pages/Masthead";
import { PageCTA } from "@/components/pages/PageCTA";
import { Button } from "@/components/ui/Button";
import { featureGroups, features } from "@/content/features";
import { pageMetadata } from "@/lib/seo";
import "./../pages.css";

export const metadata: Metadata = pageMetadata({
  title: "Capabilities",
  description:
    "A capability reference for Sentrune on Linux: service monitoring, bounded diagnostic probes, coordinated AI investigation, governed remediation, independent verification, audit history and outbound Edge connectivity.",
  path: "/features/",
  ogTitle:
    "Sentrune capabilities — monitoring, AI investigation and governed remediation",
});

const scopeFacts = [
  ["Target estate", "Linux hosts · systemd"],
  ["Specialist domains", "6 · read-only"],
  ["Fixed probes", "6 diagnostic checks"],
  ["Host changes", "Human approval required"],
  ["Audit record", "Hash-chained · append-only"],
] as const;

export default function FeaturesPage() {
  return (
    <div className="pg">
      <Masthead
        className="pg-mast--features"
        eyebrow="Capabilities · Linux estate"
        title="The capability reference."
        lead="What Sentrune observes on a Linux host, how it investigates with specialist agents, and what it will never do without human authorization. Each entry states what the capability supports, what it requires and the limits enforced today."
        actions={
          <>
            <Button href="/product/" size="lg">
              Explore the platform
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/how-it-works/" size="lg" variant="secondary">
              Follow an incident
            </Button>
          </>
        }
        aside={
          <div>
            <p className="pg-aside-label">Scope of this reference</p>
            <dl className="pg-facts">
              {scopeFacts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="pg-aside-note">
              Sentrune monitors services you declare. It does not replace APM,
              log aggregation or synthetic uptime monitoring.
            </p>
          </div>
        }
        rail={
          <ol className="pg-index-strip" aria-label="Capability groups">
            {featureGroups.map((group, index) => {
              const count = features.filter(
                (feature) => feature.group === group.id,
              ).length;
              return (
                <li key={group.id}>
                  <a href={`#${group.id}`}>
                    <span className="n">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <b>{group.title}</b>
                    <em>
                      {count} {count === 1 ? "capability" : "capabilities"}
                    </em>
                  </a>
                </li>
              );
            })}
          </ol>
        }
      />

      <section className="pg-sec pg-sec--warm" aria-labelledby="reference-title">
        <div className="pg-wrap">
          <div className="pg-sec-grid">
            <div className="pg-index" aria-hidden="true">
              <b>01</b>
              Reference
            </div>
            <div className="pg-sec-body">
              <div className="pg-head">
                <h2 className="pg-h2" id="reference-title">
                  What Sentrune supports, requires and bounds today.
                </h2>
                <p className="pg-lead">
                  The reference is grouped by operational job. Requirements are
                  stated so a Linux estate can be assessed before anything is
                  connected; limits are stated so a capability is never mistaken
                  for something broader.
                </p>
              </div>

              <div className="pg-caps-body">
                {featureGroups.map((group, groupIndex) => {
                  const groupFeatures = features.filter(
                    (feature) => feature.group === group.id,
                  );
                  return (
                    <section
                      key={group.id}
                      id={group.id}
                      className="pg-group"
                      aria-labelledby={`${group.id}-title`}
                    >
                      <div className="pg-group-head">
                        <span className="pg-group-num" aria-hidden="true">
                          {String(groupIndex + 1).padStart(2, "0")}
                        </span>
                        <h2 id={`${group.id}-title`}>{group.title}</h2>
                        <p>{group.description}</p>
                      </div>

                      <div className="pg-caps">
                        {groupFeatures.map((feature) => (
                          <article
                            key={feature.id}
                            id={feature.id}
                            className="pg-cap"
                          >
                            <div className="pg-cap-head">
                              <div className="pg-cap-title">
                                <span className="n" aria-hidden="true">
                                  {feature.index}
                                </span>
                                <h3>{feature.title}</h3>
                              </div>
                              <p className="pg-cap-summary">
                                {feature.summary}
                              </p>
                              <span className="pg-cap-scope">
                                {feature.scope}
                              </span>
                            </div>

                            <dl className="pg-cap-defs">
                              <div>
                                <dt>Supports</dt>
                                <dd>{feature.supports}</dd>
                              </div>
                              <div>
                                <dt>Requires</dt>
                                <dd>{feature.requires}</dd>
                              </div>
                              <div>
                                <dt>Current limits</dt>
                                <dd>{feature.limits}</dd>
                              </div>
                            </dl>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              <div className="pg-caps-close">
                <h2>What this reference does not claim.</h2>
                <p>
                  Sentrune is not a metrics, logging or tracing platform, and it
                  does not ingest a continuous telemetry stream. It opens no
                  inbound port into your network, and it does not execute an
                  unapproved or free-form shell action. Recovery is only marked
                  verified when fresh probes pass.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        eyebrow="Capabilities"
        title="Every capability has a boundary."
        description="Follow a synthetic incident to see the capabilities work together, or explore how the platform keeps read-only investigation separate from human-authorized execution."
        primaryHref="/how-it-works/"
        primaryLabel="Follow an incident"
        secondaryHref="/product/"
        secondaryLabel="Explore the platform"
      />
    </div>
  );
}
