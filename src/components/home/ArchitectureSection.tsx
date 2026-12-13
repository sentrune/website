import Link from "next/link";
import { ArrowLeft, ArrowRight, Cable, Network, Server } from "lucide-react";
import { DeploymentBoundaryVector } from "@/components/vectors/DeploymentBoundaryVector";

const components = [
  {
    Icon: Network,
    zone: "Sentrune control plane",
    name: "Manager",
    description:
      "Coordinates investigations, enforces workspace policy, governs approvals and records the audit trail.",
    spec: "Identity · policy · approvals · audit",
    linkLabel: "outbound TLS",
    linkDir: "right" as const,
  },
  {
    Icon: Cable,
    zone: "Authenticated tunnel broker",
    name: "Frontier",
    description:
      "Brokers authenticated connections opened outbound by both Manager and Edge. Never stores credentials or executes actions.",
    spec: "Zero inbound host ports",
  },
  {
    Icon: Server,
    zone: "Customer-owned Linux host",
    name: "Edge",
    description:
      "Go agent running as a systemd service. Collects bounded diagnostics and verifies signed grants locally before acting.",
    spec: "Allowlisted probes · signed grants",
    linkLabel: "outbound TLS",
    linkDir: "left" as const,
  },
] as const;

export function ArchitectureSection() {
  return (
    <section
      className="astra-home-section astra-architecture"
      aria-labelledby="architecture-title"
    >
      <div className="container-x">
        <div className="astra-split-head">
          <div className="astra-home-heading">
            <p className="astra-label">Deployment boundary</p>
            <h2 className="astra-title" id="architecture-title">
              Your workloads stay on your Linux hosts.
            </h2>
          </div>
          <div className="astra-split-intro">
            <p className="astra-lead">
              Edge initiates outbound TLS to Frontier—your servers require no
              inbound firewall ports and never send unrestricted telemetry.
            </p>
            <Link href="/product/" className="astra-text-link">
              Explore the architecture <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <DeploymentBoundaryVector />

        <ol className="astra-stack" aria-label="Sentrune deployment components">
          {components.map(({ Icon, zone, name, description, spec, ...rest }) => (
            <li key={name}>
              <div className="astra-stack-zone">
                <span>{zone}</span>
                {"linkLabel" in rest && rest.linkLabel ? (
                  <code>
                    {rest.linkDir === "left" ? (
                      <ArrowLeft size={12} aria-hidden="true" />
                    ) : null}
                    {rest.linkLabel}
                    {rest.linkDir === "right" ? (
                      <ArrowRight size={12} aria-hidden="true" />
                    ) : null}
                  </code>
                ) : null}
              </div>
              <div className="astra-stack-head">
                <Icon aria-hidden="true" size={22} />
                <h3>{name}</h3>
              </div>
              <p>{description}</p>
              <div className="astra-stack-spec">{spec}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
