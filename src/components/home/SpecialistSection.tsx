import { Activity, GitBranch, Network, Server, ShieldCheck } from "lucide-react";
import { coordinatorRunMeta, dispatchedSpecialists, specialistRoster } from "@/content/ai-team";

const routed = [
  { name: "Incident investigator", finding: "Reload preceded the worker exit", evidence: "INV-1", Icon: Activity },
  { name: "Operations", finding: "nginx.service failed with exit code 1", evidence: "OPS-1", Icon: Server },
  { name: "Network", finding: "No listener remained on port 443", evidence: "NET-1", Icon: Network },
];

export function SpecialistSection() {
  const held = specialistRoster.filter((specialist) => !dispatchedSpecialists.includes(specialist.id));
  return (
    <section className="astra-home-section astra-team" aria-labelledby="specialists-title">
      <div className="container-x">
        <div className="astra-home-heading">
          <p className="astra-label">Specialist AI team</p>
          <h2 className="astra-title" id="specialists-title">One incident. The right specialists.</h2>
          <p className="astra-lead">A coordinator routes read-only work by failure domain, then reconciles the findings into one diagnosis with cited evidence.</p>
        </div>
        <figure className="astra-routing">
          <figcaption><code>{coordinatorRunMeta.runId} / {coordinatorRunMeta.incidentId}</code><span>Illustrative example · synthetic data</span></figcaption>
          <div className="astra-coordinator"><GitBranch size={20} aria-hidden="true" /><div><strong>Coordinator</strong><span>Scoped to nginx.service on web-edge-03</span></div></div>
          <div className="astra-fan" aria-hidden="true" />
          <div className="astra-routed">
            {routed.map(({ name, finding, evidence, Icon }) => (
              <div className="astra-specialist" key={name}>
                <div><Icon size={21} aria-hidden="true" /><code>{evidence}</code></div>
                <strong>{name}</strong><p>{finding}</p>
              </div>
            ))}
          </div>
          <div className="astra-fan astra-fan-in" aria-hidden="true" />
          <div className="astra-coordinator"><ShieldCheck size={20} aria-hidden="true" /><div><strong>Critic review</strong><span>Checks conclusions against evidence in this critical incident</span></div></div>
          <p className="astra-held">Not dispatched in this run <span>{held.map((specialist) => specialist.name).join(" · ")}</span></p>
        </figure>
      </div>
    </section>
  );
}
