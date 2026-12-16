import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessagesSquare,
  RotateCcw,
  ScanSearch,
  Send,
  Server,
} from "lucide-react";
import { examples, type Example } from "./examples";
import "./engineer.css";

function EverydayConversation() {
  const [draft, setDraft] = useState("Which processes use the most memory on web-01?");
  const [submittedDraft, setSubmittedDraft] = useState("");
  const [sent, setSent] = useState(false);
  const [available, setAvailable] = useState(true);
  const [followup, setFollowup] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  function send() {
    setSubmittedDraft(draft);
    setSent(true);
    setFollowup(false);
    requestAnimationFrame(() => result.current?.focus({ preventScroll: false }));
  }
  return (
    <div className="conversation everyday-conversation">
      <div className="dialogue">
        <div className="everyday-context"><Server size={17} aria-hidden="true" /><code>web-01</code><span>Mentioned Linux host</span></div>
        <div className="reply"><strong>AI Engineer</strong><p>Find where memory is being used before deciding whether anything needs to change.</p></div>
        <label className="everyday-composer" htmlFor="home-engineer-question">
          Your operational question
          <textarea id="home-engineer-question" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={240} rows={2} aria-describedby="home-engineer-tour-note" />
        </label>
        <div className="everyday-send"><button type="button" className="pill green" disabled={!draft.trim()} onClick={send}>Show the process example <Send size={17} aria-hidden="true" /></button></div>
        <small id="home-engineer-tour-note">You can edit the draft. This local tour always shows the same process lookup and a fixed reply. No message is sent.</small>
        {sent && <div ref={result} className="everyday-result" tabIndex={-1}>
          <div className="thread-start"><code>@web-01</code> {submittedDraft}</div>
          <details className="everyday-tool"><summary>{available ? <Check size={16} aria-hidden="true" /> : <ScanSearch size={16} aria-hidden="true" />}<code>get_host_processes</code><span>{available ? "Completed" : "Result unavailable"}</span></summary><div><strong>Arguments</strong><pre>{'{"device_ids":[7],"top_n":5,"sort_by":"mem"}'}</pre><strong>Illustrative result</strong>{available ? <pre>{'application  1.2 GiB RSS\npostgres     640 MiB RSS\nSample       13:01:08 UTC'}</pre> : <p>The example has no fresh process sample. A previous result cannot establish current memory use.</p>}</div></details>
          <div className="reply" aria-live="polite" aria-atomic="true"><strong>AI Engineer</strong><p>{available ? "The application process has the largest resident-memory use in this sample. This is a point-in-time ranking. It does not establish a leak or justify a restart." : "I can’t establish which process is using memory without a current sample. Check the host connection and request another bounded observation before reaching a conclusion."}</p></div>
          {available && !followup && <button type="button" className="everyday-followup" onClick={() => setFollowup(true)}>Does that mean we should restart it? <ArrowUpRight size={17} aria-hidden="true" /></button>}
          {available && followup && <div className="reply" aria-live="polite"><strong>Follow-up</strong><p>A large resident set alone is insufficient. Compare the process over time and relate it to workload. Any proposed change still needs its own review and human authorization.</p></div>}
          <button className="inline" type="button" onClick={() => { setAvailable(!available); setFollowup(false); }}>{available ? "Try an unavailable result" : "Restore the example sample"}<ArrowRight size={17} aria-hidden="true" /></button>
        </div>}
      </div>
      <section className="inspector everyday-session" aria-label="Conversation context example">
        <div className="evidence-heading"><strong>Session context</strong></div>
        <p>The resource mentioned in this example is <code>web-01</code>. In the Console, Session context links mentioned objects and available knowledge references back to their source messages.</p>
        <div className="everyday-source"><Server size={18} aria-hidden="true" /><div><strong>web-01</strong><span>Linux host · mentioned resource</span></div></div>
        <p>Measurements and tool results belong to the conversation. Context identifies the resource being discussed.</p>
        <div className="suggestion"><strong>No active incident required</strong><p>Inspect host load, review a process snapshot or clarify an observation in an ordinary conversation.</p><a className="inline" href="/product/?view=chat#product-workspace">Explore the workspace <ArrowRight size={17} aria-hidden="true" /></a></div>
      </section>
    </div>
  );
}

function Conversation({ example }: { example: Example }) {
  const { intro, host, time, turns, readings, findings, guidance } = example;
  const [asked, ask] = useState<number[]>([]);
  const [source, inspect] = useState<number | null>(null);
  const reply = useRef<HTMLDivElement>(null);
  const last = asked.at(-1);
  const [question, answer, reference] = turns[last ?? 0];
  function followUp(index: number) {
    ask([...asked.filter((n) => n !== index), index]);
    inspect(turns[index][2]);
    if (window.matchMedia("(max-width: 880px)").matches)
      reply.current?.scrollIntoView({ block: "nearest" });
  }
  return (
    <div className="conversation">
      <div className="dialogue">
        <div className="thread-start">
          <code>@{host}</code> {intro}
        </div>
        <div className="reply">
          <strong>AI Engineer</strong>
          <p>{findings[3][2]}</p>
        </div>
        {asked.length > 1 && (
          <details className="earlier" key={asked.join("-")}>
            <summary>Earlier follow-ups ({asked.length - 1})</summary>
            {asked.slice(0, -1).map((n) => (
              <div key={n}>
                <strong>{turns[n][0]}</strong>
                <p>{turns[n][1]}</p>
              </div>
            ))}
          </details>
        )}
        <div
          className="exchange"
          ref={reply}
          tabIndex={-1}
          aria-live="polite"
          aria-atomic="true"
        >
          {last !== undefined ? (
            <div key={question} className="turn">
              <div className="thread-start">{question}</div>
              <div className="reply">
                <strong>AI Engineer</strong>
                <p>{answer}</p>
                <small>
                  Source · {readings[reference][0]} · {readings[reference][1]}
                </small>
              </div>
            </div>
          ) : (
            <div className="critique-note">
              <ScanSearch size={19} aria-hidden="true" />
              <p>
                <strong>AI critic</strong> {findings[4][2]}
              </p>
            </div>
          )}
        </div>
        <div className="follow-ups">
          <div>
            <strong>Ask a follow-up</strong>
            {asked.length > 0 && (
              <button
                onClick={() => {
                  ask([]);
                  inspect(null);
                  reply.current?.focus();
                }}
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reset chat
              </button>
            )}
          </div>
          <div
            role="group"
            aria-label="Choose a sample follow-up"
            className="prompts"
          >
            {turns.map(([q], i) => (
              <button
                key={q}
                aria-pressed={last === i}
                onClick={() => followUp(i)}
              >
                {q}
                {asked.includes(i) ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={16} aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="inspector">
        <div className="evidence-heading">
          <strong>Inspect evidence</strong>
          <code>{time} UTC</code>
        </div>
        {readings.map(([owner, name, value, note], i) => {
          return (
            <div key={name} className="source">
              <button
                aria-expanded={source === i}
                onClick={() => inspect(source === i ? null : i)}
              >
                <span>
                  <small>{owner}</small>
                  <code>{name}</code>
                </span>
                <span>{value}</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              {source === i && <p>{note}</p>}
            </div>
          );
        })}
        <div className="suggestion">
          <strong>{guidance}</strong>
          <p>{findings[5][2]}</p>
        </div>
      </div>
    </div>
  );
}
export default function Engineer({
  scenario,
  choose,
}: {
  scenario: number;
  choose: (index: number) => void;
}) {
  const current = examples[scenario];
  const [everyday, setEveryday] = useState(true);
  return (
    <section id="engineer" className="wrap" aria-labelledby="engineer-title">
      <div className="engineer-intro lead">
        <h2 id="engineer-title">Work alongside your AI Engineer.</h2>
        <p>
          Mention a host and ask a useful operational question. Inspect the
          tools behind the answer and follow up in the same conversation.
          When a service has a problem, bring its evidence into the investigation.
        </p>
      </div>
      <figure className="chat" data-authorization={!everyday && scenario === 0}>
        <div className="thread">
          <div className="chat-head">
            <strong>
              <MessagesSquare size={22} aria-hidden="true" />
              AI Engineer
            </strong>
            <select
              aria-label="Example conversation"
              value={everyday ? "everyday" : String(scenario)}
              onChange={(e) => {
                setEveryday(e.target.value === "everyday");
                if (e.target.value !== "everyday") choose(Number(e.target.value));
              }}
            >
              <option value="everyday">Everyday assistance · Process memory</option>
              {examples.map((item, i) => (
                <option key={item.label} value={String(i)}>
                  {item.findings[0][0]} · {i === 0 ? "Offline" : item.label}
                </option>
              ))}
            </select>
          </div>
          {everyday ? <EverydayConversation /> : <><p className="incident-conversation-note">Illustrative investigation discussion. The adjacent measurement explanation is conceptual, separate from the Console’s Session context.</p><Conversation key={scenario} example={current} /></>}
        </div>
        <figcaption>
          <small>Illustrative conversation · synthetic data</small>
          <a className="inline" href={everyday ? "/docs/platform/ai-engineer/" : "#approval"}>
            {everyday ? "Work with your AI Engineer" : scenario === 0
              ? "Review the restart"
              : "Explore the Orders API approval example"}{" "}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
