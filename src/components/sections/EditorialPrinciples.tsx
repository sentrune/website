import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import {
  EvidenceGlyph,
  type EvidenceRole,
} from "@/components/product/EvidenceGlyphs";

const evidencePillars: ReadonlyArray<{
  index: string;
  role: EvidenceRole;
  roleLabel: string;
  title: string;
  body: string;
  glyphClass: string;
}> = [
  {
    index: "01",
    role: "observed",
    roleLabel: "Observed",
    title: "The evidence comes first.",
    body: "When a monitored Linux service fails, Sentrune collects logs, service state and health checks from your host and cites the command and timestamp behind each fact.",
    glyphClass: "text-info",
  },
  {
    index: "02",
    role: "inferred",
    roleLabel: "Inferred",
    title: "Causes are explained, not guessed.",
    body: "AI states a likely cause, records its confidence and keeps the explanations it ruled out—each tied to the probe that eliminated it.",
    glyphClass: "text-warn",
  },
  {
    index: "03",
    role: "authorized",
    roleLabel: "Authorized",
    title: "A person owns the change.",
    body: "Proposed actions are policy-checked and scoped. An authorized teammate who did not propose the change must approve it before it runs.",
    glyphClass: "text-accent",
  },
  {
    index: "04",
    role: "verified",
    roleLabel: "Verified",
    title: "Recovery is proven.",
    body: "Fresh probes confirm the service actually recovered. If a check fails, the incident stays open—recovery is never assumed.",
    glyphClass: "text-ok",
  },
];

const columnClasses = [
  "sm:border-r sm:pr-8 lg:border-r lg:pl-0 lg:pr-7",
  "sm:pl-8 lg:border-r lg:px-7",
  "sm:border-r sm:pr-8 lg:border-r lg:px-7",
  "sm:pl-8 lg:pl-7 lg:pr-0",
] as const;

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow">Why Sentrune</p>
            <h2 className="type-display mt-5 max-w-[22ch] text-ink">
              Alerts tell you what broke. Sentrune shows what happened next.
            </h2>
          </div>
          <p className="lead max-w-xl border-t border-line pt-4 lg:col-span-4 lg:border-t-0 lg:pb-1 lg:pt-0">
            Sentrune helps teams monitor and troubleshoot applications and
            services running on Linux. When a check fails, AI investigates the
            evidence and recommends a next step.
          </p>
        </div>

        <div className="mt-12 grid border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {evidencePillars.map((pillar, idx) => (
            <article
              key={pillar.role}
              className={[
                "min-w-0 border-b border-line py-7 sm:py-8 lg:py-9",
                columnClasses[idx],
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex size-9 items-center justify-center rounded-full border border-line-strong bg-panel ${pillar.glyphClass}`}
                >
                  <EvidenceGlyph role={pillar.role} className="size-4" />
                </span>
                <span className="font-mono text-[0.6875rem] tabular-nums text-ink-3">
                  {pillar.index}
                </span>
              </div>
              <p
                className={`mt-5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] ${pillar.glyphClass}`}
              >
                {pillar.roleLabel}
              </p>
              <h3 className="mt-2 text-[1.125rem] font-[570] leading-[1.3] tracking-[-0.018em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-ink-2">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
