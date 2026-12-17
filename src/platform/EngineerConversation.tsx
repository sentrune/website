"use client";

import { useId, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, AtSign, Check, ChevronDown, CircleHelp, FileText, Server, Terminal } from "lucide-react";
import { conversations } from "./product-data";

type Props = {
  activeIndex: number;
  onSend: (index: number) => void;
  inspect: (index: number) => void;
};

function EngineerMark() {
  return <svg viewBox="136 129 235 254" width="18" height="20" aria-hidden="true"><path d="M347 153H223L160 214l43 42h106l43 42-63 61H165" stroke="currentColor" fill="none" strokeWidth="52" strokeLinejoin="bevel" strokeLinecap="square" /></svg>;
}

function Question({ text }: { text: string }) {
  return <p>{text.split(/(@(?:web-01|apps-02)\b)/).map((part, index) => part.startsWith("@") ? <span key={index} className="product-message-mention"><Server size={12} aria-hidden="true" />{part}</span> : part)}</p>;
}


export function EngineerSessionContext({ activeIndex }: { activeIndex: number }) {
  const conversation = conversations[activeIndex];
  const resources = conversation.resource === "workspace" ? ["web-01", "apps-02"] : [conversation.resource];
  return <section className="product-chat-context" aria-label="Conversation Session context">
    <div className="product-chat-context-heading"><Server size={15} aria-hidden="true" /><strong>Session context</strong></div>
    <div className="product-chat-context-resources"><strong>Mentioned resources</strong>{resources.map((resource) => <div key={resource}><Server size={16} aria-hidden="true" /><span><code>{resource}</code><small>Linux host · example conversation</small></span></div>)}</div>
    <div className="product-chat-context-knowledge"><strong>Knowledge references</strong><p>No knowledge references in this sample.</p></div>
    <p className="product-chat-context-note">Resources referenced in the example question or answer. Diagnostic tool results remain in the conversation.</p>
  </section>;
}

export function EngineerConversation({ activeIndex, onSend, inspect }: Props) {
  const composerId = useId();
  const [draft, setDraft] = useState(activeIndex);
  const [message, setMessage] = useState(conversations[activeIndex].prompt);
  const [sent, setSent] = useState({ index: activeIndex, question: conversations[activeIndex].prompt });
  const [followup, showFollowup] = useState(false);
  const [turnVersion, setTurnVersion] = useState(0);
  const response = useRef<HTMLDivElement>(null);
  const followupResponse = useRef<HTMLDivElement>(null);
  const conversation = conversations[activeIndex];
  const question = sent.index === activeIndex ? sent.question : conversation.prompt;
  const hasGap = conversation.tools.some((tool) => tool.state !== "complete");
  const resources = conversation.resource === "workspace" ? ["web-01", "apps-02"] : [conversation.resource];

  function choose(index: number) {
    setDraft(index);
    setMessage(conversations[index].prompt);
  }
  function send() {
    if (!message.trim()) return;
    showFollowup(false);
    setSent({ index: draft, question: message.trim() });
    setTurnVersion((v) => v + 1);
    onSend(draft);
    requestAnimationFrame(() => response.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="product-conversation">
      <div className="product-conversation-toolbar">
        <div className="product-conversation-heading"><strong>Everyday infrastructure questions</strong><span>Your AI Engineer, with the resource in context.</span></div>
        <details className="product-session-context">
          <summary><Server size={15} aria-hidden="true" />Session context<ChevronDown size={14} aria-hidden="true" /></summary>
          <div className="product-session-content">
            <strong>Mentioned resources</strong>
            <div>{resources.map((resource) => <span key={resource}><Server size={14} aria-hidden="true" /><code>{resource}</code><small>Source: question or answer</small></span>)}</div>
            <p>Objects referenced in this conversation. Tool results appear in the thread below; no knowledge references are included in this sample.</p>
          </div>
        </details>
      </div>
      <div className="product-conversation-thread" ref={response} tabIndex={-1} aria-live="polite" aria-atomic="true">
        <div key={`q-${turnVersion}-${activeIndex}`} className={turnVersion > 0 ? "product-thread-question product-turn-enter" : "product-thread-question"}><span className="product-message-role">You</span><Question text={question} /></div>
        <div key={`r-${turnVersion}-${activeIndex}`} className={turnVersion > 0 ? "product-chat-response product-turn-enter" : "product-chat-response"}>
          <div className="product-answer-byline"><span className="product-conversation-mark"><EngineerMark /></span><strong>AI Engineer</strong></div>
          {question !== conversation.prompt && <p className="product-example-response-label">Recorded sample response: {conversation.label}. Edits to your question are shown above; this tour does not interpret them.</p>}
          <div className="product-answer-copy">{conversation.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="product-evidence-citations" aria-label="Illustrative evidence summary">
            <span>Example evidence</span>
            <div>{conversation.evidence.map((item, index) => <button type="button" key={item.label} onClick={() => inspect(index)} data-state={item.state || "neutral"} aria-label={`Explain ${item.label} evidence`}>
              {item.state === "unknown" ? <CircleHelp size={14} aria-hidden="true" /> : item.state === "healthy" ? <Check size={14} aria-hidden="true" /> : <FileText size={14} aria-hidden="true" />}
              <span><strong>{item.label}</strong><span>{item.value}</span></span><ArrowUpRight size={13} aria-hidden="true" />
            </button>)}</div>
          </div>
          <details className="product-tool-activity" data-has-gap={hasGap} key={activeIndex}>
            <summary>{hasGap ? <CircleHelp size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}<span>Tool activity<small>{hasGap ? "Partial or unavailable evidence" : `${conversation.tools.length} result returned`}</small></span><ChevronDown size={15} aria-hidden="true" /></summary>
            <ol>{conversation.tools.map((tool) => (
              <li key={tool.name} data-result-state={tool.state}>
                <Terminal size={15} aria-hidden="true" />
                <div>
                  <code>{tool.name}</code><span className="product-tool-state">{tool.state === "complete" ? "Result returned" : tool.state === "partial" ? "Partial result" : "Unavailable"} · synthetic sample</span>
                  <strong>Arguments</strong><pre>{tool.arguments}</pre>
                  <strong>Result</strong><pre>{tool.output}</pre><span>{tool.result}</span>
                </div>
                <button type="button" onClick={() => inspect(tool.evidence)}>Explain this evidence <ArrowUpRight size={14} aria-hidden="true" /></button>
              </li>
            ))}</ol>
          </details>
        </div>
        {followup && <div className="product-chat-followup" ref={followupResponse} tabIndex={-1}>
          <div className="product-thread-question"><span className="product-message-role">You</span><Question text={conversation.followup.question} /></div>
          <div className="product-chat-response"><div className="product-answer-byline"><span className="product-conversation-mark"><EngineerMark /></span><strong>AI Engineer</strong></div><p>{conversation.followup.answer}</p><button type="button" onClick={() => inspect(conversation.followup.evidence)}>Inspect supporting evidence <ArrowUpRight size={14} aria-hidden="true" /></button></div>
        </div>}
      </div>
      {!followup && <div className="product-followup-suggestion"><span>Continue the conversation</span><button className="product-chat-question" type="button" onClick={() => { showFollowup(true); requestAnimationFrame(() => followupResponse.current?.focus({ preventScroll: true })); }}>{conversation.followup.question}<ArrowUpRight size={15} aria-hidden="true" /></button></div>}
      <div className="product-chat-composer">
        <label className="sr-only" htmlFor={composerId}>Edit your question</label>
        <textarea id={composerId} value={message} onChange={(event) => setMessage(event.target.value)} maxLength={500} rows={2} aria-describedby={`${composerId}-limit`} onKeyDown={(event) => { if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); send(); } }} />
        <div className="product-chat-composer-footer">
          <div className="product-resource-picker"><AtSign size={15} aria-hidden="true" /><label className="sr-only" htmlFor={`${composerId}-resource`}>Example resource</label><select id={`${composerId}-resource`} value={conversations[draft].resource} onChange={(event) => choose(conversations.findIndex((item) => item.resource === event.target.value))}>
            <option value="workspace">Workspace hosts</option><option value="web-01">web-01 · Linux host</option><option value="apps-02">apps-02 · missing sample</option>
          </select></div>
          <button type="button" aria-label="Show example reply" title="Show the recorded example reply" disabled={!message.trim()} onClick={send}><span>Show example reply</span><ArrowUp size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="product-conversation-options">
        <details className="product-example-options"><summary>Try another question<ChevronDown size={14} aria-hidden="true" /></summary><div role="group" aria-label="Example questions">{conversations.map((item, index) => <button type="button" key={item.label} aria-pressed={draft === index} onClick={() => choose(index)}><span>{item.label}</span><small>{item.resource === "workspace" ? "Workspace" : item.resource}</small></button>)}</div></details>
        <p id={`${composerId}-limit`} className="product-composer-limit">Fixed example replies. No live AI or host connection.</p>
      </div>
      <p className="product-simulation-note">Illustrative conversation · synthetic data. Real Console responses depend on the available tools, evidence and policy.</p>
    </div>
  );
}
