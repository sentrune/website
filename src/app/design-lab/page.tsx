import Link from "next/link";
import type { Metadata } from "next";
import { assertLabEnabled } from "@/components/lab/assertLabEnabled";

export const metadata: Metadata = {
  title: "Design lab",
  robots: { index: false, follow: false },
};

export default function DesignLabIndex() {
  assertLabEnabled();
  return (
    <div className="la" style={{ padding: "120px 0" }}>
      <div className="lab-wrap">
        <span className="la-eyebrow">Design lab · internal</span>
        <h1 style={{ marginTop: 20, fontSize: "clamp(2.5rem,5vw,4rem)", letterSpacing: "-0.04em", lineHeight: 1 }}>
          Two homepage directions.
        </h1>
        <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
          <Link className="la-btn la-btn-primary" href="/design-lab/concept-a">
            Concept A — product-first
          </Link>
          <Link className="la-btn la-btn-ghost" href="/design-lab/concept-b">
            Concept B — operational editorial
          </Link>
        </div>
      </div>
    </div>
  );
}
