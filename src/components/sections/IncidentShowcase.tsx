import { Container } from "@/components/ui/Container";
import { IncidentJourney } from "@/components/product/IncidentJourney";

export function IncidentShowcase() {
  return (
    <section
      id="incident-experience"
      className="section relative border-y border-line bg-base-sunken"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-ink-3">
              AI incident investigation
            </p>
            <h2 className="type-section mt-4 max-w-[18ch]">
              See how Sentrune investigates an incident.
            </h2>
          </div>
          <p className="lead max-w-2xl border-t border-line pt-4 lg:pb-1">
            Explore a sample Linux service failure from the first alert through
            AI root cause analysis, human approval and recovery checks. Review
            the evidence at each step.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <IncidentJourney />
        </div>
      </Container>
    </section>
  );
}
