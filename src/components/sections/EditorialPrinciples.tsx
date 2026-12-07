import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

const valuePillars = [
  {
    title: "Start with the evidence.",
    body: "When a monitored Linux service fails, Sentrune collects relevant logs, service state and health checks. Responders can start investigating without gathering every clue manually.",
    tag: "Service status, logs, health checks",
  },
  {
    title: "See what the AI found—and why.",
    body: "Each proposed cause is tied to the host probes behind it, with confidence recorded and ruled-out explanations kept in the record.",
    tag: "AI root cause analysis, supporting evidence",
  },
  {
    title: "Approve changes before they run.",
    body: "Sentrune proposes specific, policy-checked actions. An authorized team member must approve a production change before the Linux agent executes it.",
    tag: "Scoped actions, human approval",
  },
  {
    title: "Check that the service really recovered.",
    body: "Fresh health checks confirm whether an approved action restored the service. If recovery checks fail, the incident stays open.",
    tag: "Recovery verification, incident history",
  },
] as const;

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div className="min-w-0 lg:self-start lg:border-r lg:border-line lg:pr-16">
            <p className="text-[0.8125rem] font-medium tracking-[0.01em] text-ink-3">
              Why Sentrune
            </p>
            <h2 className="type-section mt-4">
              Know what failed. Decide what happens next.
            </h2>
            <p className="lead mt-5 max-w-xl">
              Sentrune helps teams monitor and troubleshoot applications and
              services running on Linux. When a check fails, AI investigates the
              evidence and recommends a next step.
            </p>
            <div
              aria-hidden="true"
              className="mt-8 hidden h-px w-full bg-line lg:block"
            />
          </div>

          <div className="min-w-0 border-t border-line lg:border-t-0">
            {valuePillars.map((pillar) => (
              <article key={pillar.title} className="min-w-0 py-6 first:pt-6 sm:py-8 lg:first:pt-0">
                <h3 className="type-subsection text-ink">{pillar.title}</h3>
                <p className="copy-lg mt-2.5 max-w-[36rem] text-ink-2">
                  {pillar.body}
                </p>
                <p className="mt-3 border-t border-line-subtle pt-2 text-[0.75rem] font-medium leading-[1.5] tracking-[0.02em] text-ink-3">
                  {pillar.tag}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
