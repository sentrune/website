import Link from "next/link";
import { ArrowRight, Check, FileSearch } from "lucide-react";
import { surfaceIncident } from "@/content/product-surfaces";

export function IncidentSection() {
  return (
    <section className="astra-home-section astra-outcome" aria-labelledby="incident-title">
      <div className="container-x astra-outcome-grid">
        <div className="astra-home-heading">
          <p className="astra-label">From evidence to outcome</p>
          <h2 className="astra-title" id="incident-title">See what failed. Know when it’s back.</h2>
          <p className="astra-lead">The investigation cites the probes behind its diagnosis. After an approved fix, fresh service, listener and HTTP checks establish whether recovery holds.</p>
          <Link href="/how-it-works/" className="astra-text-link">Follow incident INC-2481 <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure className="astra-outcome-record">
          <figcaption><code>{surfaceIncident.displayId}</code><span>Illustrative example · synthetic data</span></figcaption>
          <div className="astra-record-stop">
            <FileSearch aria-hidden="true" size={20} />
            <div><p>AI hypothesis</p><h3>{surfaceIncident.diagnosis.title}</h3><span>The reload log showed a bind error. A later probe showed no listener. Together, they support a reload race as the likely cause.</span></div>
          </div>
          <div className="astra-record-stop astra-record-stop-ok">
            <Check aria-hidden="true" size={20} />
            <div><p>Recovery verified</p><h3>HTTPS serving again</h3><span>Service active · port 443 listening · HTTP 200</span></div>
          </div>
        </figure>
      </div>
    </section>
  );
}
