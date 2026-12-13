import Link from "next/link";
import { ArrowRight, Cable, Network, Server } from "lucide-react";

const components = [
  { Icon: Network, name: "Manager", description: "Coordinates investigations, enforces policy and records decisions." },
  { Icon: Cable, name: "Frontier", description: "Brokers authenticated connections opened outbound by Edge." },
  { Icon: Server, name: "Edge", description: "Collects diagnostics and runs approved actions on your Linux host." },
];

export function ArchitectureSection() {
  return (
    <section className="astra-home-section astra-architecture" aria-labelledby="architecture-title">
      <div className="container-x">
        <div className="astra-home-heading">
          <p className="astra-label">Deployment</p>
          <h2 className="astra-title" id="architecture-title">Your workloads stay on your Linux hosts.</h2>
          <Link href="/product/" className="astra-text-link">Explore the architecture <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className="astra-stack">
          {components.map(({ Icon, name, description }) => (
            <li key={name}><Icon aria-hidden="true" size={27} /><h3>{name}</h3><p>{description}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
