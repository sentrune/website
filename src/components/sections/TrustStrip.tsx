import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const signals = [
  "Deterministic detection",
  "Evidence-backed investigation",
  "Signed human approval",
  "Independent verification",
];

export function TrustStrip() {
  return (
    <div className="border-b border-line bg-base-raised">
      <div className="container-x flex flex-col gap-3 py-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {signals.map((signal) => (
            <li
              key={signal}
              className="flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3"
            >
              <span className="size-1 rounded-full bg-accent/70" aria-hidden="true" />
              {signal}
            </li>
          ))}
        </ul>
        <Link
          href="/changelog/"
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-3 transition-colors hover:text-ink-2"
        >
          Product notes
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
