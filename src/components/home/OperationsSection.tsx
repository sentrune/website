import Link from "next/link";
import { ArrowRight, Boxes, MessageSquare, ShieldCheck, Terminal } from "lucide-react";
import {
  fleetSummary,
  interactiveEngineerSample,
  workloadMonitors,
} from "@/content/operations";

export function OperationsSection() {
  return (
    <section
      className="astra-home-section astra-ops"
      aria-labelledby="operations-title"
    >
      <div className="container-x">
        <div className="astra-split-head">
          <div className="astra-home-heading">
            <p className="astra-label">Continuous monitoring &amp; interactive AI</p>
            <h2 className="astra-title" id="operations-title">
              Always watching. Ready when you ask.
            </h2>
          </div>
          <div className="astra-split-intro">
            <p className="astra-lead">
              Sentrune does not sit idle waiting for an outage. Edge discovers
              your Linux workloads, runs scheduled service checks continuously,
              and lets engineers query live host state directly through the AI
              coordinator.
            </p>
            <Link href="/product/#continuous-ops" className="astra-text-link">
              Explore discovery and AI chat <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="astra-ops-grid">
          <figure className="astra-gate astra-ops-card">
            <figcaption>
              <span>
                <Boxes size={13} aria-hidden="true" />
                <code>/apps</code> &amp; <code>/monitor</code> ·{" "}
                <code>{fleetSummary.workspace}</code>
              </span>
              <span>Illustrative example · synthetic data</span>
            </figcaption>

            <div className="astra-ops-strip">
              <span>{fleetSummary.edgesOnline}</span>
              <span>{fleetSummary.cadence}</span>
              <span>{fleetSummary.profiles}</span>
            </div>

            <div className="astra-workload-table" role="region" aria-label="Discovered services and monitors">
              {workloadMonitors.map((row) => (
                <div className="astra-workload-row" key={row.id}>
                  <div className="astra-workload-id">
                    <b translate="no">{row.service}</b>
                    <span>
                      <code translate="no">{row.profile}</code> · {row.manager} ·{" "}
                      <code translate="no">{row.host}{row.port}</code>
                    </span>
                  </div>
                  <div className="astra-workload-check">
                    <span>{row.check}</span>
                  </div>
                  <span className={`astra-state-tag astra-state-${row.tone}`}>
                    <i aria-hidden="true" />
                    {row.stateLabel}
                  </span>
                </div>
              ))}
            </div>

            <div className="astra-record-footer">
              <span>
                Supports systemd units, pm2 apps and standalone listeners with
                adaptive log-error fingerprinting
              </span>
            </div>
          </figure>

          <figure className="astra-gate astra-ops-card astra-chat-card">
            <figcaption>
              <span>
                <MessageSquare size={13} aria-hidden="true" />
                Interactive AI Engineer · <code>{interactiveEngineerSample.sessionId}</code>
              </span>
              <span>Illustrative example · synthetic data</span>
            </figcaption>

            <div className="astra-chat-body">
              <div className="astra-chat-msg astra-chat-user">
                <div className="astra-chat-meta">
                  <b>On-call responder</b>
                  <span>{interactiveEngineerSample.route}</span>
                </div>
                <p>{interactiveEngineerSample.prompt}</p>
              </div>

              <div className="astra-chat-tools" aria-label="Read-only tool calls">
                {interactiveEngineerSample.tools.map((tool) => (
                  <div className="astra-chat-tool" key={tool.name}>
                    <div className="astra-chat-tool-head">
                      <Terminal size={12} aria-hidden="true" />
                      <code translate="no">{tool.name}</code>
                      <span>{tool.scope}</span>
                    </div>
                    <samp>{tool.result}</samp>
                  </div>
                ))}
              </div>

              <div className="astra-chat-msg astra-chat-ai">
                <div className="astra-chat-meta">
                  <b>{interactiveEngineerSample.coordinator}</b>
                  <span>read-only session</span>
                </div>
                <p>{interactiveEngineerSample.reply}</p>
              </div>
            </div>

            <div className="astra-record-footer">
              <span>
                <ShieldCheck size={14} aria-hidden="true" />
                {interactiveEngineerSample.note}
              </span>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
