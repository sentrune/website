import type { Metadata } from "next";
import { Activity, ArrowRight, Globe2, Network, ServerCog } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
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

const observations = [
  { label: "Service state", detail: "systemd", Icon: ServerCog },
  { label: "Listener socket", detail: "TCP", Icon: Network },
  { label: "Endpoint health", detail: "HTTP", Icon: Globe2 },
];

export default function FeaturesPage() {
  return (
    <div className="capabilities">
      <section className="container-x capabilities-hero" aria-labelledby="capabilities-title">
        <div>
          <p className="astra-label">Sentrune capabilities</p>
          <h1 className="astra-display" id="capabilities-title">
            What Sentrune can do on Linux.
          </h1>
          <p className="astra-lead">
            Find the capabilities you need to monitor services, investigate failures
            and verify recovery. Check the requirements and limits for your estate.
          </p>
        </div>
        <figure className="capabilities-observations">
          <figcaption>
            <Activity aria-hidden="true" /> Signals from a monitored service
          </figcaption>
          <ul>
            {observations.map(({ label, detail, Icon }) => (
              <li key={detail}>
                <span className="capabilities-observation-icon">
                  <Icon aria-hidden="true" />
                </span>
                <b>{label}</b>
                <span className="capabilities-observation-source" translate="no">{detail}</span>
              </li>
            ))}
          </ul>
        </figure>
      </section>

      <CapabilityBrowser />

      <section className="capabilities-next" aria-labelledby="capabilities-next-title">
        <div className="container-x capabilities-next-inner">
          <div>
            <h2 className="astra-title" id="capabilities-next-title">
              See the capabilities in action.
            </h2>
            <p>Follow an incident through initial evidence, human approval and recovery checks.</p>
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
      </section>
    </div>
  );
}
