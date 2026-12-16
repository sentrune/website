"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleHelp, CircleX, Globe, Network, ScanSearch, Server, Settings2 } from "lucide-react";

const applications = [
  { name: "Web gateway", host: "web-01", profile: "nginx", unit: "nginx.service", port: 80, path: "/ready", latency: 18, source: "journald · nginx.service" },
  { name: "Orders API", host: "web-01", profile: "Node.js", unit: "orders.service", port: 8080, path: "/health", latency: 64, source: "journald · orders.service" },
  { name: "Billing service", host: "apps-02", profile: "Python", unit: "billing.service", port: 9000, path: "/ready", latency: 42, source: "journald · billing.service" },
];
const samples = ["Healthy sample", "Endpoint fails", "Sample missing"];
type Reading = { label: string; value: string; detail: string; state: "healthy" | "failed" | "unknown" };

export function ProductDiscovery() {
  const [selected, select] = useState(0);
  const [monitored, setMonitored] = useState([false, false, false]);
  const [sample, setSample] = useState(0);
  const [checked, setChecked] = useState<(number | null)[]>([null, null, null]);
  const [logs, setLogs] = useState<("unconfigured" | "configured" | "sampled")[]>(["unconfigured", "unconfigured", "unconfigured"]);
  const app = applications[selected];
  const watching = monitored[selected];
  const result = checked[selected];
  const hasSample = watching && result !== null;
  const state = !hasSample || result === 2 ? "unknown" : result === 1 ? "failed" : "healthy";
  const readings: Reading[] = [
    { label: "Linux host", value: app.host, detail: "connected · 13:00 snapshot", state: "healthy" },
    { label: "Service", value: app.unit, detail: hasSample ? "active (running)" : "discovered snapshot only", state: hasSample ? "healthy" : "unknown" },
    { label: "Local port", value: `TCP ${app.port}`, detail: hasSample ? "listening" : "not checked", state: hasSample ? "healthy" : "unknown" },
    { label: "HTTP check", value: `GET ${app.path}`, detail: !watching ? "not configured" : !hasSample ? "not checked" : result === 2 ? "no fresh sample" : result === 1 ? "503 unavailable" : `200 OK · ${app.latency} ms`, state },
  ];
  function choose(index: number) { select(index); setSample(checked[index] ?? 0); }
  function saveConfiguration() { setMonitored((current) => current.map((value, index) => index === selected ? true : value)); }
  function checkSample() { setChecked((current) => current.map((value, index) => index === selected ? sample : value)); }
  function updateLog(value: "configured" | "sampled") { setLogs((current) => current.map((old, index) => index === selected ? value : old)); }
  return (
    <div className="product-discovery">
      <div className="product-discovery-caption"><span><ScanSearch size={17} aria-hidden="true" />From inventory to continuous checks</span><small>Illustrative example · synthetic data</small></div>
      <div className="product-discovery-setup" data-color-context="console">
        <div className="product-discovery-inventory">
          <div className="product-discovery-label"><strong>Discovered applications</strong><span>2 Linux hosts</span></div>
          <div role="group" aria-label="Discovered application">
            {applications.map((item, index) => <button type="button" key={item.unit} aria-pressed={selected === index} onClick={() => choose(index)}><span><strong>{item.name}</strong><small>{item.host} · {item.profile}</small></span><span>{checked[index] !== null ? "Sample checked" : monitored[index] ? "Configured" : "Discovered"}<ArrowRight size={15} aria-hidden="true" /></span></button>)}
          </div>
        </div>
        <div className="product-discovery-config">
          <div className="product-discovery-label"><strong>Monitoring scope</strong><span>{app.host}</span></div>
          <dl><div><dt>systemd unit</dt><dd><code>{app.unit}</code></dd></div><div><dt>Local endpoint</dt><dd><code>127.0.0.1:{app.port}{app.path}</code></dd></div><div><dt>Candidate log source</dt><dd>{app.source}</dd></div></dl>
          <div className="product-discovery-action">
            {watching ? <span><Check size={16} aria-hidden="true" />Example configuration saved · health {hasSample ? "sampled separately" : "not checked"}</span> : <button type="button" onClick={saveConfiguration}>Save example check configuration <ArrowRight size={15} aria-hidden="true" /></button>}
            <p>Saving configures the selected systemd unit, required TCP port and local HTTP path. It does not collect or verify a reading.</p>
            <div className="product-log-sample"><strong>Log collection · {logs[selected] === "unconfigured" ? "not configured" : logs[selected] === "configured" ? "configured, sample not verified" : "stored sample inspected"}</strong>{logs[selected] === "unconfigured" ? <button type="button" onClick={() => updateLog("configured")}>Configure example log source <ArrowRight size={14} aria-hidden="true" /></button> : logs[selected] === "configured" ? <button type="button" onClick={() => updateLog("sampled")}>Verify and inspect stored log sample <ArrowRight size={14} aria-hidden="true" /></button> : <div><code>13:01:00 · {app.unit} · service started</code><p>Synthetic stored journald sample. Collection evidence does not establish current service health.</p></div>}</div>
          </div>
        </div>
      </div>
      <figure className="product-anatomy" aria-label={`${app.name}: separate host, service, port and HTTP observations`}>
        <div className="product-anatomy-drawing">
          <svg viewBox="0 0 1200 300" fill="none" aria-hidden="true" preserveAspectRatio="none">
            {[0, 1, 2].map((link) => <g key={link} stroke={`var(--status-${readings[link + 1].state})`}>{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${236 + link * 286} ${160 - link * 20 + i * 2} C${310 + link * 286} ${160 - link * 20 + i * 2} ${250 + link * 286} ${96 - link * 20 + i * 2} ${338 + link * 286} ${96 - link * 20 + i * 2}`} opacity={0.3 + i * 0.035} />)}</g>)}
          </svg>
          {readings.map((reading, i) => {
            const Icon = [Server, Settings2, Network, Globe][i];
            const StateIcon = reading.state === "healthy" ? Check : reading.state === "failed" ? CircleX : CircleHelp;
            return <div className="product-anatomy-plane" key={reading.label} data-layer={i} data-state={reading.state}>
              <svg viewBox="0 0 300 180" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path d="M26 22H274V150H26Z" fill="var(--anatomy-face)" />
                {Array.from({ length: 9 }, (_, j) => <path key={j} d={`M${42 - j * 1.9} ${22 + j * 2.1} H${26 - j * 1.9} V${150 + j * 2.1} H${42 - j * 1.9} M${258 + j * 1.9} ${22 + j * 2.1} H${274 + j * 1.9} V${150 + j * 2.1} H${258 + j * 1.9}`} stroke="currentColor" opacity={0.65 - j * 0.067} />)}
                <path d="M42 22H26V150H42M258 22H274V150H258" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span><Icon size={15} aria-hidden="true" />{reading.label}</span><code>{reading.value}</code><small><StateIcon size={13} aria-hidden="true" />{reading.detail}</small>
            </div>;
          })}
        </div>
        <figcaption><span>{app.name}. Four independent observations.</span><small>Discovery is a snapshot, not a health verdict.</small></figcaption>
      </figure>
      <div className="product-discovery-history">
        <div role="group" aria-label="Monitoring sample">{samples.map((label, index) => <button type="button" key={label} aria-pressed={sample === index} disabled={!watching} onClick={() => setSample(index)}><span>Choose outcome</span>{label}</button>)}</div>
        <div aria-live="polite" aria-atomic="true" data-state={state}><strong>{!watching ? "Discovered. Not yet configured." : !hasSample ? "Configuration saved. Health is not checked." : result === 0 ? "A healthy endpoint, backed by a fresh example check." : result === 1 ? "The process is running. The application needs attention." : "No fresh endpoint sample. Health remains unknown."}</strong><p>{!watching ? "Review the unit and local endpoint, then save the example configuration. Discovery alone is a snapshot." : !hasSample ? "Choose a synthetic outcome, then check a sample. Saving configuration is not evidence of collection or health." : result === 0 ? "Sampled at 13:01 UTC. Host connection, service state, port and HTTP response answer different questions." : result === 1 ? "Sampled at 13:01 UTC. HTTP 503 is an application symptom even while systemd and the local port look healthy. Investigate before proposing a change." : "At 13:01 UTC, the example returned no HTTP sample. Previous success is historical evidence; do not claim current health."}</p>{watching && <button type="button" className="product-discovery-check" onClick={checkSample}>{hasSample ? "Check selected example again" : "Check a fresh example sample"}<ArrowRight size={15} aria-hidden="true" /></button>}{hasSample && sample !== result && <p className="product-sample-pending">The selected outcome has not been checked. Readings above still show the last checked sample.</p>}</div>
      </div>
      <div className="product-discovery-footer"><p>Local simulation only. Configuration, log collection and health samples are separate examples; no host or backend is contacted.</p><Link className="inline" href="/docs/start/first-service/">Connect your first service <ArrowRight size={16} aria-hidden="true" /></Link></div>
    </div>
  );
}
