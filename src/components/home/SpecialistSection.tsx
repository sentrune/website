import { GitBranch, ShieldCheck } from "lucide-react";
import { coordinatorRunMeta, criticRun } from "@/content/ai-team";
import { surfaceIncident } from "@/content/product-surfaces";
import { WorkbenchTabs } from "@/components/pages/WorkbenchTabs";

function finding(
  id: string,
  label: string,
  hint: string,
  title: string,
  note: string,
  probe: (typeof surfaceIncident.evidence)[number],
) {
  return {
    id,
    label,
    hint,
    content: (
      <div className="astra-finding">
        <div className="astra-finding-head">
          <span>
            Evidence returned · <code>{probe.id}</code>
          </span>
          <em>Read-only probe · {probe.at}</em>
        </div>
        <h3>{title}</h3>
        <p>{note}</p>
        <div className="astra-finding-well" translate="no">
          <code>$ {probe.probe}</code>
          <samp>{probe.output}</samp>
        </div>
      </div>
    ),
  };
}

const heldSpecialists = [
  { name: "SRE & observability", reason: "Isolated to one service" },
  { name: "Compute", reason: "No CPU or memory signal" },
  { name: "Storage", reason: "31% root disk used" },
] as const;

export function SpecialistSection() {
  const probes = surfaceIncident.evidence;

  return (
    <section className="astra-home-section astra-team" aria-labelledby="specialists-title">
      <div className="container-x">
        <div className="astra-split-head">
          <div className="astra-home-heading">
            <p className="astra-label">Specialist AI team</p>
            <h2 className="astra-title" id="specialists-title">
              One incident. The right specialists.
            </h2>
          </div>
          <div className="astra-split-intro">
            <p className="astra-lead">
              A coordinator routes read-only work strictly by failure domain,
              then reconciles the findings into one cited diagnosis. Unrelated
              specialists stay idle.
            </p>
          </div>
        </div>

        <figure className="astra-routing">
          <figcaption>
            <span>
              Run <code>{coordinatorRunMeta.runId}</code> ·{" "}
              <code>{coordinatorRunMeta.incidentId}</code> ·{" "}
              <code>{coordinatorRunMeta.host}</code>
            </span>
            <span>Illustrative example · synthetic data</span>
          </figcaption>

          <div className="astra-routing-top">
            <div className="astra-coordinator">
              <GitBranch size={18} aria-hidden="true" />
              <div>
                <strong>Coordinator routing</strong>
                <p>
                  Critical HTTPS failure on one host. Scoped to reload history,
                  unit state and port 443 listener.
                </p>
              </div>
            </div>

            <div className="astra-held-strip" aria-label="Not dispatched specialists">
              <span className="astra-held-label">Held · 3 not dispatched</span>
              <ul>
                {heldSpecialists.map((item) => (
                  <li key={item.name}>
                    <b>{item.name}</b>
                    <span>{item.reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <WorkbenchTabs
            label="Specialist findings"
            queryKey="specialist"
            variant="specialists"
            panels={[
              finding(
                "investigator",
                "Investigator",
                "INV-1",
                "The worker exited during reload",
                "Correlates systemd reload timing with the port 443 bind failure.",
                probes[1],
              ),
              finding(
                "ops",
                "Operations",
                "OPS-1",
                "The nginx unit failed with exit 1",
                "Confirms the unit exited during config sync while nginx.conf remains valid.",
                probes[0],
              ),
              finding(
                "network",
                "Network",
                "NET-1",
                "Port 443 has no active listener",
                "Verifies no process is bound to :443; TLS certificate remains valid for 64 days.",
                probes[3],
              ),
            ]}
          />

          <div className="astra-synthesis">
            <div>
              <strong>Coordinator synthesis</strong>
              <p>
                The bind error, failed unit and missing listener point to a
                reload race on port 443.
              </p>
            </div>
            <div>
              <strong>
                <ShieldCheck aria-hidden="true" size={16} /> Critic audit
              </strong>
              <p>
                {criticRun.verdict}. {criticRun.rejected}.
              </p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
