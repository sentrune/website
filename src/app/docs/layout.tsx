import Sidebar from "@/documentation/Sidebar";
import { Suspense } from "react";
import Link from "next/link";
import { docGroups, docsSearchIndex } from "@/documentation/content";
import "./docs.css";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs" data-color-context="docs">
      <div className="docs-shell">
        <Suspense fallback={<aside className="docs-sidebar"><Link href="/docs/">Documentation overview</Link><p>Search and guide navigation are loading.</p></aside>}><Sidebar entries={docsSearchIndex} groups={docGroups} /></Suspense>
        <div className="docs-content">{children}</div>
      </div>
    </div>
  );
}
