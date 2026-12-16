"use client";
import { useState } from "react";
import { Pause, Play, RotateCcw, Zap } from "lucide-react";

const layers = [
  [
    "Host",
    "web-01",
    "Edge online",
    "Edge is reporting from your Linux server.",
    "Edge is still connected. The host is reachable.",
  ],
  [
    "Service",
    "orders.service",
    "unit active",
    "The Orders API process is running.",
    "The systemd unit is inactive.",
  ],
  [
    "Port",
    "TCP 8080",
    "listening",
    "The application is accepting connections.",
    "No process is listening on port 8080.",
  ],
  [
    "HTTP",
    "GET /health",
    "200 OK · 52 ms",
    "HTTP 200 in 52 ms.",
    "The endpoint refused the connection.",
  ],
];
const faults = ["", "unit inactive", "no listener", "refused"];
const samples = [
  17, 23, 14, 18, 15, 22, 29, 31, 18, 23, 25, 15, 21, 18, 24, 29, 34, 27, 19,
  25, 16, 21, 24, 28,
];
const strands = Array.from({ length: 17 }, (_, i) => i);
function Layer({
  index,
  selected,
  failed,
  choose,
}: {
  index: number;
  selected: boolean;
  failed: boolean;
  choose: () => void;
}) {
  const [, name, reading] = layers[index];
  return (
    <button
      className="record"
      aria-pressed={selected}
      onClick={choose}
      data-failed={failed}
    >
      <svg
        viewBox="0 0 320 124"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
      >
        {strands.map((i) => (
          <path
            key={i}
            d={
              "M" +
              (36 - i) +
              " " +
              (8 + i * 1.45) +
              "h-19v82h19 M" +
              (284 + i) +
              " " +
              (8 + i * 1.45) +
              "h19v82h-19"
            }
            opacity={0.74 - i * 0.043}
          />
        ))}
        <path
          d="M36 8H17v82h19M284 8h19v82h-19"
          strokeWidth={selected ? 3 : 2}
        />
        <g fill={failed ? "var(--fail)" : "var(--ok)"} stroke="none">
          {samples.map((value, i) => {
            const h =
              failed && i > 15
                ? 5
                : index === 3
                  ? value
                  : index === 0
                    ? value * 0.65 + 6
                    : 19;
            return (
              <rect
                key={i}
                x={207 + i * 3.25}
                y={77 - h}
                height={h}
                width="2.2"
                opacity={0.36 + i * 0.027}
              />
            );
          })}
        </g>
      </svg>
      <span>{name}</span> <small>{failed ? faults[index] : reading}</small>
    </button>
  );
}
// Each bundle joins the example readings on two adjacent inspection planes.
const routes = [
  "M229 191 C229 176 257 173 257 152",
  "M469 106 C508 99 492 209 531 202",
  "M744 151 C744 136 772 133 772 112",
];
function Signals({ failed, selected }: { failed: boolean; selected: number }) {
  return (
    <svg className="flow" viewBox="0 0 1000 310" fill="none" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          d={"M-50 " + (86 + i * 11) + "l1100 -194"}
          stroke="var(--wire)"
          strokeDasharray="1 5"
          opacity=".5"
        />
      ))}
      {routes.map((path, link) => (
        <g
          key={path}
          stroke={failed ? "var(--fail)" : "var(--ok)"}
          opacity={link === selected || link + 1 === selected ? 1 : 0.7}
        >
          {strands.map((j) => (
            <g
              key={j}
              transform={
                link === 1
                  ? "translate(0 " + (j - 8) * 1.9 + ")"
                  : "translate(" + (j - 8) * 4 + " " + (8 - j) * 0.7 + ")"
              }
            >
              <path
                d={path}
                opacity={failed ? 0.34 : 0.61}
                strokeWidth=".72"
                strokeDasharray={failed ? "2 4" : undefined}
              />
              {!failed && j % 5 === 1 && (
                <path
                  className="flight"
                  pathLength="100"
                  d={path}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  style={{ animationDelay: link * 0.66 - j * 0.08 - 2 + "s" }}
                />
              )}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
export default function Anatomy() {
  const [selected, select] = useState(3),
    [failed, fail] = useState(false),
    [paused, pause] = useState(false);
  return (
    <figure
      className="anatomy wrap"
      aria-label="Orders API monitoring example"
      data-paused={paused}
    >
      <div className="cutaway">
        <Signals selected={selected} failed={failed} />
        <div className="subject">
          <strong>Orders API</strong>
          <button
            aria-pressed={failed}
            onClick={() => {
              fail(!failed);
              select(failed ? 3 : 1);
            }}
          >
            {failed ? (
              <RotateCcw size={14} aria-hidden="true" />
            ) : (
              <Zap size={14} aria-hidden="true" />
            )}
            {failed ? "Reset example" : "Simulate failure"}
          </button>
        </div>
        {layers.map(([type], i) => (
          <Layer
            key={type}
            index={i}
            selected={selected === i}
            choose={() => select(i)}
            failed={failed && i > 0}
          />
        ))}
        <button
          className="motion"
          aria-label={paused ? "Play signal motion" : "Pause signal motion"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <figcaption>
        <div role="group" aria-label="Inspect a check">
          {layers.map(([label], i) => (
            <button
              key={label}
              aria-pressed={selected === i}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <code>{layers[selected][1]}</code>
          <span>{layers[selected][failed ? 4 : 3]}</span>
        </div>
        <small>Illustrative example · synthetic data</small>
      </figcaption>
    </figure>
  );
}
