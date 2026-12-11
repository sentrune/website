import { Container } from "@/components/ui/Container";
import { IncidentJourney } from "@/components/product/IncidentJourney";

export function IncidentShowcase() {
  return (
    <section
      id="incident-experience"
      className="section relative border-y border-line bg-base-sunken"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="eyebrow">Case file · INC-2481</p>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-line-strong sm:block"
              />
              <p className="mono-label">produced from synthetic data</p>
            </div>
            <h2 className="type-section mt-5 max-w-[22ch]">
              One failure. Four moves from alert to verified recovery.
            </h2>
          </div>
          <p className="lead max-w-xl border-t border-line pt-4 lg:col-span-5 lg:border-t-0 lg:pb-1 lg:pt-0">
            Explore a sample Linux service failure from the first correlated
            signal through coordinator-led AI investigation, a signed human
            approval and post-action recovery checks. Review the evidence at
            each step.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-14">
          <IncidentJourney />
        </div>
      </Container>
    </section>
  );
}
