"use client";

import { memo, useEffect, useState } from "react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import "./timeline.css";

const checks = [
  { name: "HTTP response", target: "GET /health", failure: "Refused" },
  { name: "Service", target: "orders.service", failure: "Inactive" },
  { name: "Port", target: "TCP 8080", failure: "No listener" },
];

const milestones = [
  {
    minute: 0,
    label: "Monitoring",
    detail:
      "The service is running, port 8080 is open and the health check returns HTTP 200.",
  },
  {
    minute: 42,
    label: "Detected",
    detail:
      "The host still responds, but the Orders API refuses connections. Sentrune collects the failed checks.",
  },
  {
    minute: 48,
    label: "Investigation",
    detail:
      "Operations AI finds the service inactive. Network AI confirms that nothing is listening on port 8080.",
  },
  {
    minute: 62,
    label: "Approval",
    detail:
      "Two administrators approve the restart. Edge runs the approved action on web-01.",
  },
  {
    minute: 68,
    label: "Verified",
    detail:
      "Fresh checks independently confirm an active service, an open port and an HTTP 200 response.",
  },
];

const minutes = Array.from({ length: 120 }, (_, i) => i);
const lastMinute = minutes.length - 1;
const ticks = minutes.filter((i) => i % 15 === 0 || i === lastMinute);
const position = (i: number) => ((i + 0.5) / minutes.length) * 100;
const time = (i: number) =>
  12 + Math.floor(i / 60) + ":" + String(i % 60).padStart(2, "0");
const failed = (i: number) => i >= 42 && i < 68;

function latency(i: number) {
  const baseline =
    58 +
    20 * Math.sin(i * 0.17) +
    14 * Math.cos(i * 1.2) +
    11 * Math.sin(i * 4);
  const slowdown = i > 31 && i < 42 ? (i - 31) * 10 : 0;
  return Math.round(baseline + slowdown);
}

const height = (i: number, check: number) =>
  failed(i) ? 18 : check === 0 ? latency(i) * 0.85 : 87;

const Samples = memo(function Samples({ check }: { check: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 192" preserveAspectRatio="none">
      {ticks.map((i) => (
        <path
          key={i}
          d={"M" + (i * 10 + 5) + " 34V192"}
          stroke="var(--rule)"
          strokeDasharray="2 4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {minutes.map((i) => (
        <rect
          key={i}
          x={i * 10 + 1.3}
          y={186 - height(i, check)}
          width="7.4"
          height={height(i, check)}
          rx="1.6"
          fill={failed(i) ? "var(--fail)" : "var(--ok)"}
        />
      ))}
      <path
        d="M422 108v-10h256v10"
        stroke="var(--fail)"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
});

export default function Timeline() {
  const [check, setCheck] = useState(0);
  const [minute, setMinute] = useState(83);
  const [dragging, setDragging] = useState(false);
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused">(
    "idle",
  );
  const playing = playback === "playing";
  const active = milestones.reduce((latest, event) =>
    minute >= event.minute ? event : latest,
  );
  const layer = checks[check];
  const value = failed(minute)
    ? layer.failure
    : [latency(minute) + " ms", "Active", "Listening"][check];
  const cursor = position(minute) + "%";

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const delay = reduced ? 3400 : active.minute === minute ? 2400 : 150;
    const next = reduced
      ? (milestones.find((event) => event.minute > minute)?.minute ??
        lastMinute)
      : minute + 1;
    const timer = window.setTimeout(() => {
      if (next === lastMinute) setPlayback("idle");
      setMinute(next);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [active, minute, playing]);

  function seek(i: number) {
    setPlayback(i >= 68 ? "idle" : "paused");
    setMinute(i);
  }

  function togglePlayback() {
    if (playback === "idle") setMinute(0);
    setPlayback(playing ? "paused" : "playing");
  }

  return (
    <section id="monitoring" aria-labelledby="monitoring-title">
      <div className="wrap">
        <div className="history-intro">
          <h2 id="monitoring-title">See when a service changes.</h2>
          <p>
            Sentrune continuously checks your Linux hosts, services, ports and
            HTTP endpoints. Follow two hours of checks on one API to see what
            changed and when it recovered.
          </p>
        </div>
        <figure className="history">
          <div className="history-toolbar">
            <div className="history-name">
              <strong>Orders API</strong> <code>web-01</code>
            </div>
            <div
              className="history-layers"
              role="group"
              aria-label="Check type"
            >
              {checks.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={i === check}
                  onClick={() => setCheck(i)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="history-play"
              onClick={togglePlayback}
            >
              <svg
                aria-hidden="true"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
              >
                <path
                  d={playing ? "M1 0h3v12H1zM8 0h3v12H8z" : "M2 0l10 6-10 6z"}
                />
              </svg>
              {playing
                ? "Pause"
                : playback === "idle"
                  ? "Replay checks"
                  : "Play checks"}
            </button>
          </div>
          <div
            className="history-plot"
            data-dragging={dragging}
            data-playing={playing}
          >
            <Samples check={check} />
            <code className="history-outage" aria-hidden="true">
              {check === 0 && <span>Connection </span>}
              {layer.failure.toLowerCase()}
            </code>
            <div
              aria-hidden="true"
              className="history-cursor"
              style={{ left: cursor }}
            >
              <span
                style={{
                  top: ((186 - height(minute, check)) / 192) * 100 + "%",
                }}
              />
            </div>
            <code
              className="history-label"
              aria-hidden="true"
              style={{ left: cursor, transform: "translateX(-" + cursor + ")" }}
            >
              {time(minute)} · {value}
            </code>
            <input
              type="range"
              min={0}
              max={lastMinute}
              value={minute}
              aria-label="Inspect a minute of check history"
              aria-valuetext={
                time(minute) +
                " UTC, " +
                layer.target +
                ", " +
                value +
                ", " +
                active.label
              }
              onPointerDown={() => setDragging(true)}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              onBlur={() => setDragging(false)}
              onChange={(event) => seek(Number(event.target.value))}
            />
          </div>
          <div className="history-ticks" aria-hidden="true">
            {ticks.map((i) => (
              <code key={i} style={{ left: position(i) + "%" }}>
                {time(i)}
              </code>
            ))}
          </div>
          <div
            className="history-events"
            role="group"
            aria-label="Jump to a milestone"
          >
            {milestones.map((event) => (
              <button
                key={event.minute}
                type="button"
                aria-pressed={active === event}
                onClick={() => seek(event.minute)}
              >
                <code>{time(event.minute)}</code>
                {event.label}
              </button>
            ))}
          </div>
          <figcaption>
            <div
              className="history-readout"
              data-failed={failed(minute)}
              aria-live={playing ? "off" : "polite"}
              aria-atomic="true"
            >
              <code>
                {layer.target} · {value}
              </code>
              <span>{active.detail}</span>
            </div>
            <small>Illustrative example · synthetic data</small>
          </figcaption>
        </figure>
        <div className="history-footer">
          <small>
            Drag to inspect <MoveHorizontal size={17} aria-hidden="true" /> 2
            hours · UTC
          </small>
          <a href="#intelligence">
            Follow the investigation <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
