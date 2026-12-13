import { GitBranch, ShieldCheck } from "lucide-react";
import { coordinatorRunMeta } from "@/content/ai-team";
import { surfaceIncident } from "@/content/product-surfaces";
import { WorkbenchTabs } from "@/components/pages/WorkbenchTabs";

function finding(id: string, label: string, hint: string, title: string, probe: typeof surfaceIncident.evidence[number]) {
  return {
    id, label, hint,
    content: (
      <div className="astra-finding">
        <span>Evidence returned · <code>{probe.id}</code></span>
        <h3>{title}</h3>
        <div translate="no"><code>{probe.probe}</code><samp>{probe.output}</samp></div>
      </div>
    ),
  };
}

export function SpecialistSection() {
  const probes = surfaceIncident.evidence;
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
          <div className="astra-coordinator">
            <GitBranch aria-hidden="true" />
            <div><strong>Coordinator</strong><p>Critical HTTPS failure on one host. Investigate the reload, service state and listener.</p></div>
            <code>{coordinatorRunMeta.host}</code>
          </div>
          <WorkbenchTabs
            label="Specialist findings"
            queryKey="specialist"
            variant="specialists"
            panels={[
              finding("investigator", "Investigator", "INV-1", "The worker exited during reload", probes[1]),
              finding("ops", "Operations", "OPS-1", "The nginx unit failed", probes[0]),
              finding("network", "Network", "NET-1", "Port 443 had no listener", probes[3]),
            ]}
          />
          <details>
            <summary>Not dispatched (3)</summary>
            <dl>
              <div><dt>SRE &amp; observability</dt><dd>The failure was isolated to one service.</dd></div>
              <div><dt>Compute</dt><dd>No CPU or memory pressure signal prompted a probe.</dd></div>
              <div><dt>Storage</dt><dd>Filesystem checks showed space available on both mounts.</dd></div>
            </dl>
          </details>
          <div className="astra-synthesis">
            <div><strong>Coordinator synthesis</strong><p>The bind error, failed unit and missing listener point to a reload race on port 443.</p></div>
            <div><strong><ShieldCheck aria-hidden="true" size={18} /> Critic review</strong><p>Diagnosis supported by INV-1, OPS-1 and NET-1.</p></div>
          </div>
        </figure>
      </div>
    </section>
  );
}
