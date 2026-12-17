"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, RotateCcw } from "lucide-react";
import "./relay.css";

import { examples } from "./examples";
import Engineer from "./Engineer";

// [stage, stage, horizontal bend controls, vertical bend controls]
const routes = [
  [0, 1, 0, 136, 0, 40],
  [1, 2, 308, 290, 108, 90],
  [1, 3, 308, 290, 108, 90],
  [2, 4, 674, 628, 214, 197],
  [3, 4, 674, 628, 214, 197],
  [4, 5, 914, 946, 310, 318],
  [5, 6, 1170, 1200, 412, 420],
] as const;

// Positions are expressed along and across the flow, for either orientation.
const landscape = [
  [0, 174],
  [136, 174],
  [500, 69],
  [500, 279],
  [800, 174],
  [1060, 174],
  [1310, 174],
];
const portrait = [
  [0, 200],
  [40, 200],
  [153, 97],
  [153, 303],
  [263, 200],
  [365, 200],
  [467, 200],
];

function strands(vertical: boolean) {
  const points = vertical ? portrait : landscape;
  const count = vertical ? 5 : 8;
  const point = (along: number, across: number) =>
    vertical ? across + " " + along : along + " " + across;

  return routes.map(([from, to, x1, x2, y1, y2]) => {
    const [start, a] = points[from];
    const [end, b] = points[to];
    const entry = vertical ? y1 : x1;
    const exit = vertical ? y2 : x2;
    const lines = Array.from({ length: count * 2 + 1 }, (_, index) => {
      const depth = (index - count) / count;
      const spread = depth * (vertical ? 14 : 25);
      // Widen the outer curves through each turn, tapering into the next stage.
      const bend = depth * Math.sign(b - a) * (vertical ? 18 : 40);
      const d = [
        "M",
        point(start, a + spread),
        "C",
        point(entry + bend, a + spread * 1.15),
        point(exit + bend, b + spread * 1.15),
        point(end, b + spread),
      ].join(" ");
      return { d, depth };
    });
    return { from, to, lines, spine: lines[count].d };
  });
}

const horizontalRoutes = strands(false);
const verticalRoutes = strands(true);

function Ribbons({
  vertical,
  selected,
}: {
  vertical: boolean;
  selected: number;
}) {
  const paths = vertical ? verticalRoutes : horizontalRoutes;
  return (
    <svg
      className={vertical ? "relay-portrait" : "relay-wide"}
      aria-hidden="true"
      viewBox={vertical ? "0 0 400 508" : "0 0 1440 348"}
      fill="none"
      preserveAspectRatio="none"
    >
      {paths.map(({ from, to, lines, spine }) => {
        const active = selected === from || selected === to;
        const dim = selected > 0 && !active;
        const color = from === 3 || to === 3 ? "var(--diagram-flow)" : "var(--active)";
        return (
          <g key={to + "-" + from} stroke={color} opacity={dim ? 0.28 : 1}>
            {lines.map(({ d, depth }) => (
              <path
                key={depth}
                d={d}
                strokeWidth={(active && selected ? 1.65 : 1.2) + depth * 0.32}
                strokeOpacity={0.88 + depth * 0.12}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {!dim && (
              <path
                key={selected}
                d={spine}
                className="relay-pulse"
                style={{
                  animationDelay:
                    (selected ? 0 : (to > 2 ? to - 1 : to) * 0.52) + "s",
                }}
                pathLength="100"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function Relay() {
  const [scenario, setScenario] = useState(0);
  const [selected, setSelected] = useState(0);
  const stream = useRef<HTMLDivElement>(null);
  const explanation = useRef<HTMLDivElement>(null);
  const { checks, findings, summary, readings } = examples[scenario];
  const [source, , detail] = selected
    ? findings[selected - 1]
    : ["Why this team?", "", summary];

  useEffect(() => {
    if (selected && window.matchMedia("(max-width: 880px)").matches) {
      explanation.current?.scrollIntoView({ block: "nearest" });
    }
  }, [selected]);

  useEffect(() => {
    const element = stream.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.started = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function choose(index: number) {
    setScenario(index);
    setSelected(0);
  }
  const stageNote = [
    "",
    "Observed symptom",
    "Specialist finding",
    "Specialist finding",
    "Combined findings",
    "What remains uncertain",
    scenario === 0 ? "Recommended action" : "Recommended check",
  ][selected];
  return (
    <>
      <section id="intelligence" aria-labelledby="relay-title">
        <div className="wrap relay-intro">
          <h2 id="relay-title">The right AI specialists for each problem.</h2>
          <p>
            Change the symptom to see who investigates. An AI investigator
            connects the findings. A critic can challenge the diagnosis where
            the configured workflow calls for it. Your team reviews the
            evidence and any recommendation before a change.
          </p>
        </div>
        <div className="wrap relay-controls">
          <div role="group" aria-label="Choose a symptom">
            {examples.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === scenario}
                onClick={() => choose(index)}
              >
                {label}
              </button>
            ))}
          </div>
          <small>Illustrative example · synthetic data</small>
        </div>
        <p className="wrap relay-hint">
          Select a stage to inspect its evidence.
        </p>
        <div
          ref={stream}
          className="relay-stream"
          data-authorization={scenario === 0}
          role="group"
          aria-label="Select a stage to inspect its evidence"
        >
          <Ribbons
            key={"wide-" + scenario}
            selected={selected}
            vertical={false}
          />
          <Ribbons key={"portrait-" + scenario} selected={selected} vertical />
          {checks.map((check) => (
            <code key={check} className="relay-check" aria-hidden="true">
              {check}
            </code>
          ))}
          {findings.map(([name, signal], i) => (
            <button
              type="button"
              key={i}
              className="relay-stop"
              data-stage={i + 1}
              aria-pressed={selected === i + 1}
              aria-controls="relay-explanation"
              aria-describedby={selected === i + 1 ? "relay-detail" : undefined}
              onClick={() => setSelected(selected === i + 1 ? 0 : i + 1)}
            >
              <strong>
                <svg
                  viewBox="0 0 18 18"
                  width="18"
                  height="18"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="8" stroke="currentColor" />
                  <path
                    d="M5 9h8M9 5v8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                {name}
              </strong>
              <code>{signal}</code>
            </button>
          ))}
        </div>
        <div className="wrap relay-outcome">
          <div
            id="relay-explanation"
            ref={explanation}
            aria-live="polite"
            aria-atomic="true"
          >
            <div key={`label-${scenario}-${selected}`} className="relay-swap">
              <strong>{source}</strong>
              {selected > 0 && <small>{stageNote}</small>}
            </div>
            <div key={`detail-${scenario}-${selected}`} className="relay-swap">
              <p id="relay-detail">{detail}</p>
              <div className="relay-records">
                {readings
                  .filter(
                    ([who]) =>
                      (selected !== 2 && selected !== 3) || who === source,
                  )
                  .map(([, name, result]) => (
                    <code key={name}>
                      {name} · {result}
                    </code>
                  ))}
              </div>
            </div>
          </div>
          <div className="relay-actions">
            <button onClick={() => setSelected((selected + 1) % 7)}>
              {selected === 6
                ? "Start again"
                : selected === 0
                  ? "Trace the investigation"
                  : "Next finding"}
              {selected === 6 ? (
                <RotateCcw size={16} aria-hidden="true" />
              ) : (
                <ArrowRight size={17} aria-hidden="true" />
              )}
            </button>
            <a href="#engineer">
              Ask the AI Engineer <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <Engineer scenario={scenario} choose={choose} />
    </>
  );
}
