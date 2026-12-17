import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Check,
  ChevronDown,
  CircleHelp,
  FileText,
  MessagesSquare,
  RotateCcw,
  ScanSearch,
  Server,
  Terminal,
} from "lucide-react";
import { examples, type Example } from "./examples";
import "./engineer.css";

const DEFAULT_QUESTION = "Which processes use the most memory on @web-01?";

function EngineerMark() {
  return (
    <svg viewBox="136 129 235 254" width="16" height="18" aria-hidden="true">
      <path
        d="M347 153H223L160 214l43 42h106l43 42-63 61H165"
        stroke="currentColor"
        fill="none"
        strokeWidth="52"
        strokeLinejoin="bevel"
        strokeLinecap="square"
      />
    </svg>
  );
}

function MentionText({ text }: { text: string }) {
  const normalized = /@web-01\b/.test(text) ? text : `@web-01 ${text}`;
  return (
    <p>
      {normalized.split(/(@web-01\b)/).map((part, index) =>
        part === "@web-01" ? (
          <span key={index} className="home-message-mention">
            <Server size={12} aria-hidden="true" />
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  );
}

function EverydayConversation() {
  const [draft, setDraft] = useState(DEFAULT_QUESTION);
  const [submittedDraft, setSubmittedDraft] = useState(DEFAULT_QUESTION);
  const [available, setAvailable] = useState(true);
  const [followup, setFollowup] = useState(false);
  const [turnVersion, setTurnVersion] = useState(0);
  const result = useRef<HTMLDivElement>(null);
  const followupRef = useRef<HTMLDivElement>(null);

  function send() {
    if (!draft.trim()) return;
    setSubmittedDraft(draft.trim());
    setFollowup(false);
    setTurnVersion((v) => v + 1);
    requestAnimationFrame(() =>
      result.current?.focus({ preventScroll: true }),
    );
  }

  return (
    <div className="conversation everyday-conversation">
      <div className="dialogue everyday-dialogue">
        <div
          ref={result}
          className="everyday-thread"
          tabIndex={-1}
          aria-live="polite"
          aria-atomic="true"
        >
          <div
            key={`u-${turnVersion}`}
            className={turnVersion > 0 ? "everyday-user-turn everyday-turn-enter" : "everyday-user-turn"}
          >
            <span className="home-message-role">You</span>
            <div className="thread-start">
              <MentionText text={submittedDraft} />
            </div>
          </div>

          <div
            key={`a-${turnVersion}-${available}`}
            className={turnVersion > 0 ? "everyday-assistant-turn everyday-turn-enter" : "everyday-assistant-turn"}
          >
            <div className="everyday-byline">
              <span className="everyday-mark">
                <EngineerMark />
              </span>
              <strong>AI Engineer</strong>
            </div>
            {submittedDraft !== DEFAULT_QUESTION && (
              <p className="everyday-fixed-label">
                Fixed sample reply: Process memory. Edits to your question are
                shown above; this local tour does not interpret them.
              </p>
            )}
            <div className="everyday-answer-copy">
              <p>
                {available
                  ? "The application process has the largest resident-memory use in this sample. This is a point-in-time ranking — it does not establish a leak or justify a restart."
                  : "I can’t establish which process is using memory without a current sample. Check the host connection and request another bounded observation before reaching a conclusion."}
              </p>
            </div>

            <div
              className="everyday-evidence-strip"
              aria-label="Illustrative evidence summary"
            >
              <span>Example evidence</span>
              <div>
                {available ? (
                  <>
                    <span className="everyday-evidence-item">
                      <FileText size={13} aria-hidden="true" />
                      <span>
                        <strong>application</strong>
                        <code>1.2 GiB RSS</code>
                      </span>
                    </span>
                    <span className="everyday-evidence-item">
                      <FileText size={13} aria-hidden="true" />
                      <span>
                        <strong>postgres</strong>
                        <code>640 MiB RSS</code>
                      </span>
                    </span>
                    <span className="everyday-evidence-item">
                      <Check size={13} aria-hidden="true" />
                      <span>
                        <strong>Sample</strong>
                        <code>13:01:08 UTC</code>
                      </span>
                    </span>
                  </>
                ) : (
                  <span
                    className="everyday-evidence-item"
                    data-state="unknown"
                  >
                    <CircleHelp size={13} aria-hidden="true" />
                    <span>
                      <strong>Process sample</strong>
                      <code>Result unavailable</code>
                    </span>
                  </span>
                )}
              </div>
            </div>

            <details className="everyday-tool" data-has-gap={!available}>
              <summary>
                {available ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <CircleHelp size={15} aria-hidden="true" />
                )}
                <span>
                  Tool activity
                  <small>
                    <code>get_host_processes</code> ·{" "}
                    {available ? "1 result returned" : "Result unavailable"}
                  </small>
                </span>
                <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <div className="everyday-tool-body">
                <div className="everyday-tool-row">
                  <Terminal size={14} aria-hidden="true" />
                  <div>
                    <strong>Arguments</strong>
                    <pre>{'{"device_ids":[7],"top_n":5,"sort_by":"mem"}'}</pre>
                    <strong>Illustrative result</strong>
                    {available ? (
                      <pre>
                        {
                          "application  1.2 GiB RSS\npostgres     640 MiB RSS\nSample       13:01:08 UTC"
                        }
                      </pre>
                    ) : (
                      <p>
                        The example has no fresh process sample. A previous
                        result cannot establish current memory use.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </details>

            <div className="everyday-turn-actions">
              {available && !followup && (
                <button
                  type="button"
                  className="everyday-followup"
                  onClick={() => {
                    setFollowup(true);
                    requestAnimationFrame(() =>
                      followupRef.current?.focus({ preventScroll: true }),
                    );
                  }}
                >
                  Does that mean we should restart it?{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              )}
              <button
                className="everyday-state-toggle"
                type="button"
                onClick={() => {
                  setAvailable(!available);
                  setFollowup(false);
                  setTurnVersion((v) => v + 1);
                }}
              >
                {available
                  ? "Try an unavailable result"
                  : "Restore the example sample"}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          {available && followup && (
            <div
              className="everyday-followup-turn"
              ref={followupRef}
              tabIndex={-1}
            >
              <div className="everyday-user-turn">
                <span className="home-message-role">You</span>
                <div className="thread-start">
                  <p>Does that mean we should restart it?</p>
                </div>
              </div>
              <div className="everyday-assistant-turn">
                <div className="everyday-byline">
                  <span className="everyday-mark">
                    <EngineerMark />
                  </span>
                  <strong>AI Engineer</strong>
                </div>
                <div className="everyday-answer-copy">
                  <p>
                    A large resident set alone is insufficient. Compare the
                    process over time and relate it to workload. Any proposed
                    change still needs its own review and human authorization.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="everyday-composer-box">
          <label className="home-sr-only" htmlFor="home-engineer-question">
            Your operational question
          </label>
          <textarea
            id="home-engineer-question"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={240}
            rows={2}
            aria-describedby="home-engineer-tour-note"
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                send();
              }
            }}
          />
          <div className="everyday-composer-footer">
            <span className="everyday-composer-resource">
              <AtSign size={14} aria-hidden="true" />
              <code>web-01</code>
              <span>Linux host</span>
            </span>
            <button
              type="button"
              className="everyday-send-btn"
              aria-label="Show the process example"
              title="Show the process example"
              disabled={!draft.trim()}
              onClick={send}
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <small id="home-engineer-tour-note" className="everyday-tour-note">
          You can edit the draft. This local tour always shows the same process
          lookup and a fixed reply. No message is sent.
        </small>
      </div>

      <section
        className="inspector everyday-session"
        aria-label="Conversation context example"
      >
        <div className="everyday-session-heading">
          <Server size={15} aria-hidden="true" />
          <strong>Session context</strong>
        </div>
        <div className="everyday-session-group">
          <span className="everyday-session-label">Mentioned resource</span>
          <div className="everyday-source">
            <Server size={16} aria-hidden="true" />
            <div>
              <code>web-01</code>
              <span>Linux host · example conversation</span>
            </div>
          </div>
        </div>
        <p className="everyday-session-note">
          Measurements and tool results stay in the thread. Session context
          tracks the mentioned host back to its source message.
        </p>
        <div className="suggestion">
          <strong>No active incident required</strong>
          <p>
            Inspect host load, review a process snapshot or clarify an
            observation in an ordinary conversation.
          </p>
          <a className="inline" href="/product/?view=chat#product-workspace">
            Explore the workspace <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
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
