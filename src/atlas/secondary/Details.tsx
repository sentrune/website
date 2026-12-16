import { Plus } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Answers({ title, items }: {
  title: string;
  items: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <section className="wrap sa-split sa-answers">
      <h2>{title}</h2>
      <div>
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus aria-hidden="true" size={21} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function PilotLink() {
  return (
    <Link className="pill green" href={siteConfig.links.earlyAccess}>
      Request a guided pilot <span aria-hidden="true">→</span>
    </Link>
  );
}
