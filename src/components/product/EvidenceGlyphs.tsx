import type { SVGProps } from "react";

export type EvidenceRole = "observed" | "inferred" | "authorized" | "verified";

/* Original 24px evidence-role glyphs. Geometry stays monoline so they read at
   16px and inherit currentColor from the semantic role token beside them. */
export function EvidenceGlyph({
  role,
  ...props
}: { role: EvidenceRole } & SVGProps<SVGSVGElement>) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };

  switch (role) {
    case "observed":
      return (
        <svg {...common}>
          <path d="M3 12h3.5l2-5 3 10 2.5-6 2 3H21" />
          <circle cx="3" cy="12" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
    case "inferred":
      return (
        <svg {...common}>
          <path d="M4 18V9.5A3.5 3.5 0 0 1 7.5 6H12" />
          <path d="M9 3.5 12 6 9 8.5" />
          <path d="M12 6h3.5A3.5 3.5 0 0 1 19 9.5V18" />
          <circle cx="12" cy="6" r="1.4" />
          <circle cx="4" cy="19.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="20" cy="19.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "authorized":
      return (
        <svg {...common}>
          <rect x="4" y="10" width="16" height="10.5" rx="2" />
          <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
          <path d="M12 14v3" />
          <path d="M4 4.5h4M16 4.5h4" />
        </svg>
      );
    case "verified":
      return (
        <svg {...common}>
          <path d="M12 3 19 5.9v5.5c0 4.4-2.95 8.15-7 9.6-4.05-1.45-7-5.2-7-9.6V5.9L12 3Z" />
          <path d="m8.9 12.1 2.1 2.1 4-4.2" />
        </svg>
      );
  }
}
