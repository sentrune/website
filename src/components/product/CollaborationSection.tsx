import { MessageSquare, ShieldCheck, Terminal, Users } from "lucide-react";
import { WorkbenchTabs } from "@/components/pages/WorkbenchTabs";
import {
  incidentGroupThreadSample,
  interactiveEngineerSample,
} from "@/content/operations";

function EngineerChatPanel() {
  return (
    <figure className="product-collab-frame">
      <figcaption>
        <span>
          <Terminal size={14} aria-hidden="true" />
          <code>{interactiveEngineerSample.route}</code> ·{" "}
          <code>{interactiveEngineerSample.workspace}</code>
        </span>
        <span>Illustrative example · synthetic data</span>
      </figcaption>

      <div className="product-collab-body">
        <div className="product-chat-bubble user">
          <div className="product-chat-head">
            <b>On-call responder · Workspace Admin</b>
            <span>Interactive session</span>
          </div>
          <p>{interactiveEngineerSample.prompt}</p>
        </div>

        <div className="product-tool-stack" aria-label="Coordinator read-only tool calls">
          {interactiveEngineerSample.tools.map((tool) => (
            <div className="product-tool-row" key={tool.name}>
              <div>
                <code translate="no">{tool.name}</code>
                <span>{tool.scope}</span>
              </div>
              <samp>{tool.result}</samp>
            </div>
          ))}
        </div>

        <div className="product-chat-bubble ai">
          <div className="product-chat-head">
            <b>{interactiveEngineerSample.coordinator}</b>
            <span>Grounded synthesis · no write tools executed</span>
          </div>
          <p>{interactiveEngineerSample.reply}</p>
        </div>
      </div>

      <div className="product-collab-foot">
        <ShieldCheck size={14} aria-hidden="true" />
        <span>{interactiveEngineerSample.note}</span>
      </div>
    </figure>
  );
}

function IncidentGroupPanel() {
  return (
    <figure className="product-collab-frame">
      <figcaption>
        <span>
          <Users size={14} aria-hidden="true" />
          <code>/alerts/incidents/2494</code> ·{" "}
          <code translate="no">{incidentGroupThreadSample.service}</code> on{" "}
          <code translate="no">{incidentGroupThreadSample.host}</code>
        </span>
        <span>Illustrative example · synthetic data</span>
      </figcaption>

      <div className="product-group-bar">
        <div className="product-phase-strip" aria-label="Incident loop phases">
          {incidentGroupThreadSample.phases.map((phase) => (
            <span key={phase.label} data-phase={phase.status}>
              {phase.label}
            </span>
          ))}
        </div>
        <div className="product-members-strip">
          <b>Members:</b>
          <span>{incidentGroupThreadSample.members.join(" · ")}</span>
        </div>
      </div>

      <div className="product-collab-body">
        {incidentGroupThreadSample.stream.map((entry, idx) =>
          entry.kind === "event" ? (
            <div className="product-stream-event" key={idx}>
              <span>{entry.text}</span>
              <time>{entry.at}</time>
            </div>
          ) : (
            <div
              key={idx}
              className={`product-chat-bubble ${
                entry.author === "On-call responder" ? "user" : "ai"
              }`}
            >
              <div className="product-chat-head">
                <b>{entry.author}</b>
                <span>
                  {entry.role} · {entry.at}
                </span>
              </div>
              <p>{entry.text}</p>
            </div>
          ),
        )}
      </div>

      <div className="product-collab-foot">
        <ShieldCheck size={14} aria-hidden="true" />
        <span>
          Operators ask follow-up questions in the incident group while alert
          timeline events, specialist replies and approval decisions stay
          together.
        </span>
      </div>
    </figure>
  );
}

export function CollaborationSection() {
  return (
    <section
      className="product-collaboration"
      id="ai-collaboration"
      aria-labelledby="collaboration-title"
    >
      <div className="container-x">
        <div className="product-workbench-heading">
          <div>
            <p className="astra-label">Collaborate with AI</p>
            <h2 className="astra-title" id="collaboration-title">
              Ask across the fleet, or follow up inside an incident.
            </h2>
          </div>
          <p className="astra-lead">
            Operators open interactive sessions in{" "}
            <code translate="no">/home</code> to inspect databases, processes or
            host load before deploys, or post follow-up questions directly in an
            incident group chat.
          </p>
        </div>

        <WorkbenchTabs
          label="Interactive AI collaboration modes"
          queryKey="mode"
          variant="outcomes"
          panels={[
            {
              id: "engineer",
              label: "AI Engineer (/home)",
              icon: <Terminal size={15} aria-hidden="true" />,
              content: <EngineerChatPanel />,
            },
            {
              id: "group",
              label: "Incident thread (/alerts)",
              icon: <MessageSquare size={15} aria-hidden="true" />,
              content: <IncidentGroupPanel />,
            },
          ]}
        />
      </div>
    </section>
  );
}
