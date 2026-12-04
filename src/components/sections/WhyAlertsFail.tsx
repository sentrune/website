import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { alertFailures } from "@/content/home";

const alertRows = [
  { service: "checkout-api", message: "3 health probes failed", time: "14:32", tone: "crit" },
  { service: "prod-web-03", message: "CPU steal above 20%", time: "14:33", tone: "warn" },
  { service: "checkout-api", message: "5xx rate 18.4%", time: "14:33", tone: "warn" },
] as const;

export function WhyAlertsFail() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="Beyond alerting"
              title="Monitoring says something broke. It rarely says what to do."
              description="Pages are good at waking someone up. They are not designed to assemble evidence, separate a probable cause from a guess, or authorize the next safe action."
            />
            <p className="mt-6 max-w-xl border-l border-line-accent pl-4 text-[0.875rem] leading-[1.65] text-ink-2">
              Sentrune does not replace metrics or paging. It starts after a signal
              fires and stays with the incident through recovery — with a record of
              every decision.
            </p>
          </div>

          <div>
            <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-panel/60">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink-3">
                  On-call pager · 14:32
                </span>
                <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-crit">
                  3 alerts
                </span>
              </div>
              <ul>
                {alertRows.map((row) => (
                  <li
                    key={`${row.service}-${row.message}`}
                    className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-1.5 shrink-0 rounded-full ${
                        row.tone === "crit" ? "bg-crit" : "bg-warn"
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[0.6875rem] text-ink-2">
                        {row.service}
                      </span>
                      <span className="block text-[0.75rem] text-ink-3">
                        {row.message}
                      </span>
                    </span>
                    <span className="font-mono text-[0.5625rem] text-ink-3">
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-line bg-base/40 px-4 py-2.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-ink-3">
                0 linked evidence · 0 proposed actions · 0 authorizations
              </div>
            </div>

            <ol className="mt-10 divide-line">
              {alertFailures.map((item, index) => (
                <li key={item.title} className="grid gap-3 py-6 first:pt-0 sm:grid-cols-[3rem_minmax(0,1fr)]">
                  <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="type-card">{item.title}</h3>
                    <p className="copy mt-2 max-w-xl">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
