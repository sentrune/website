import type { Metadata } from "next";
import { Activity, ArrowRight, Network, ServerCog, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import { featureGroups, features } from "@/content/features";
import { CapabilityBrowser } from "./CapabilityBrowser";
import "./features.css";

export const metadata: Metadata = pageMetadata({
  title: "Capabilities",
  description:
    "Explore Linux service monitoring, coordinated AI investigation, governed remediation, independent verification and outbound Edge connectivity.",
  path: "/features/",
  ogTitle:
    "Sentrune capabilities — monitoring, AI investigation and governed remediation",
});

const icons = {
  monitoring: Activity,
  investigation: Network,
  governance: ShieldCheck,
  operations: ServerCog,
};

export default function FeaturesPage() {
  return (
    <div className="capabilities">
      <section className="container-x capabilities-hero" aria-labelledby="capabilities-title">
        <div className="capabilities-hero-copy">
          <p className="astra-label">Sentrune capabilities</p>
          <h1 className="astra-display" id="capabilities-title">
            Explore by task.
          </h1>
          <p className="astra-lead">
            See how Sentrune monitors applications and services on Linux, investigates failures
            and verifies approved fixes. Expand any capability for its requirements and limits.
          </p>
        </div>

        <nav className="capabilities-index" aria-label="Browse capability groups">
          {featureGroups.map((group) => {
            const Icon = icons[group.id];
            const count = features.filter((entry) => entry.group === group.id).length;
            return (
              <a key={group.id} href={"?job=" + group.id + "#catalogue"}>
                <Icon aria-hidden="true" />
                <span>
                  {group.title}
                  <small>{count} capabilities</small>
                </span>
                <ArrowRight aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </section>

      <CapabilityBrowser />

      <section className="capabilities-next" aria-labelledby="capabilities-next-title">
        <div className="container-x">
          <div className="capabilities-next-inner">
            <div>
              <p className="astra-label">Workflow</p>
              <h2 className="astra-title" id="capabilities-next-title">
                See the capabilities in action.
              </h2>
              <p>
                Follow an incident through initial evidence, human approval and
                recovery checks.
              </p>
            </div>
            <div className="capabilities-actions">
              <Button href="/how-it-works/" size="lg">
                Follow an incident <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/product/" size="lg" variant="secondary">
                Explore the platform
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
