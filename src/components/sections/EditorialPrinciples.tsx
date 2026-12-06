import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const valuePillars = [
  {
    index: "01",
    title: "Start with the evidence.",
    body: "When a monitored Linux service fails, Sentrune collects relevant logs, service state and health checks. Responders can start investigating without gathering every clue manually.",
    tag: "Service status · Logs · Health checks",
    toneClass: "text-info",
  },
  {
    index: "02",
    title: "See what the AI found—and why.",
    body: "AI investigation connects a likely root cause to supporting evidence. Your team can review the findings and inspect alternative explanations.",
    tag: "AI root cause analysis · Supporting evidence",
    toneClass: "text-warn",
  },
  {
    index: "03",
    title: "Approve changes before they run.",
    body: "Sentrune proposes specific, policy-checked actions. An authorized team member must approve a production change before the Linux agent executes it.",
    tag: "Scoped actions · Human approval",
    toneClass: "text-accent",
  },
  {
    index: "04",
    title: "Check that the service really recovered.",
    body: "Fresh health checks confirm whether an approved action restored the service. If recovery checks fail, the incident stays open.",
    tag: "Recovery verification · Incident history",
    toneClass: "text-ok",
  },
] as const;

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        {/* Asymmetric editorial intro for varied section rhythm */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-12">
          <SectionHeading
            eyebrow="Why Sentrune"
            title="Know what failed. Decide what happens next."
          />
          <p className="lead max-w-xl lg:pb-1">
            Sentrune helps teams monitor and troubleshoot applications and
            services running on Linux. When a check fails, AI investigates the
            evidence and recommends a next step.
          </p>
        </div>

        {/* Spacious 2x2 architectural hairline matrix (zero nested cards) */}
        <div className="mt-8 grid border-t border-line sm:mt-12 md:grid-cols-2 lg:mt-14">
          {valuePillars.map((pillar, idx) => {
            const isLeftCol = idx % 2 === 0;
            const isTopRow = idx < 2;
            return (
              <article
                key={pillar.index}
                className={[
                  "min-w-0 py-6 sm:py-8 lg:py-10",
                  isLeftCol ? "md:border-r md:border-line md:pr-10 lg:pr-12" : "md:pl-10 lg:pl-12",
                  isTopRow ? "border-b border-line" : "border-b border-line md:border-b-0",
                  idx === 3 ? "border-b-0 pb-1 md:pb-10" : "",
                ].join(" ")}
              >
                <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent numeric">
                  {pillar.index}
                </span>
                <h3 className="type-subsection mt-2 text-ink sm:mt-2.5">
                  {pillar.title}
                </h3>
                <p className="copy-lg mt-2.5 max-w-[34rem] text-ink-2 sm:mt-3">
                  {pillar.body}
                </p>
                <p
                  className={`mt-3 font-mono text-[0.75rem] font-medium sm:mt-4 ${pillar.toneClass}`}
                >
                  {pillar.tag}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
