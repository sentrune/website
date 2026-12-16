"use client";

import type { KeyboardEvent } from "react";

type TabsProps = {
  id: string;
  name: string;
  labels: readonly string[];
  selected: number;
  onSelect: (index: number) => void;
  available?: number;
};

export function GuideTabs({
  id,
  name,
  labels,
  selected,
  onSelect,
  available = labels.length,
}: TabsProps) {
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const shortcuts: Record<string, number> = {
      ArrowLeft: (index + available - 1) % available,
      ArrowRight: (index + 1) % available,
      Home: 0,
      End: available - 1,
    };
    if (!Object.hasOwn(shortcuts, event.key)) return;
    event.preventDefault();
    const next = shortcuts[event.key];
    onSelect(next);
    document.getElementById(id + "-" + next)?.focus();
  }

  return (
    <div className="guide-tabs" role="tablist" aria-label={name}>
      {labels.map((label, index) => (
        <button
          key={label}
          type="button"
          id={id + "-" + index}
          role="tab"
          aria-controls={id + "-panel"}
          aria-selected={selected === index}
          tabIndex={selected === index ? 0 : -1}
          disabled={index >= available}
          onKeyDown={(event) => handleKey(event, index)}
          onClick={() => onSelect(index)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export type Facts = readonly (readonly [string, string])[];

export function Readings({ facts }: { facts: Facts }) {
  return (
    <dl className="guide-facts">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
