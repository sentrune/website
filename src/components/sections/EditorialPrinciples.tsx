import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

const valuePillars = [
  {
    title: "Start with the evidence.",
    body: "When a monitored Linux service fails, Sentrune collects relevant logs, service state and health checks. Responders can start investigating without gathering every clue manually.",
    role: "Observed",
    roleClass: "text-info",
    dotClass: "bg-info",
    tag: "Service status, logs, health checks",
  },
  {
    title: "See what the AI found—and why.",
    body: "Each proposed cause is tied to the host probes behind it, with confidence recorded and ruled-out explanations kept in the record.",
    role: "Inferred",
    roleClass: "text-warn",
    dotClass: "bg-warn",
    tag: "AI root cause analysis, supporting evidence",
  },
  {
    title: "Approve changes before they run.",
    body: "Sentrune proposes specific, policy-checked actions. An authorized team member must approve a production change before the Linux agent executes it.",
    role: "Authorized",
    roleClass: "text-accent",
    dotClass: "bg-accent",
    tag: "Scoped actions, human approval",
  },
  {
    title: "Check that the service really recovered.",
    body: "Fresh health checks confirm whether an approved action restored the service. If recovery checks fail, the incident stays open.",
    role: "Verified",
    roleClass: "text-ok",
    dotClass: "bg-ok",
    tag: "Recovery verification, incident history",
  },
] as const;

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-14">
          <div className="min-w-0">
            <p className="text-[0.8125rem] font-medium tracking-[0.01em] text-ink-3">
              Why Sentrune
            </p>
            <h2 className="type-section mt-3 max-w-[18ch]">
              Know what failed. Decide what happens next.
            </h2>
          </div>
          <p className="lead max-w-xl border-t border-line pt-4 lg:pb-1">
            Sentrune helps teams monitor and troubleshoot applications and
            services running on Linux. When a check fails, AI investigates the
            evidence and recommends a next step.
          </p>
        </div>

        <div className="mt-10 grid border-t border-line sm:mt-12 md:grid-cols-2">
          {valuePillars.map((pillar, idx) => (
            <article
              key={pillar.title}
              className={[
                "flex min-w-0 flex-col border-b border-line py-7 sm:py-8",
                idx % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10",
              ].join(" ")}
            >
              <h3 className="type-subsection text-ink">{pillar.title}</h3>
              <p className="copy mt-3 max-w-[34rem] text-ink-2">
                {pillar.body}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-4">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.09em] ${pillar.roleClass}`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${pillar.dotClass}`}
                  />
                  {pillar.role}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px bg-line-strong sm:block"
                />
                <span className="font-mono text-[0.75rem] tracking-[0.01em] text-ink-3">
                  {pillar.tag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
