import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IncidentJourney } from "@/components/product/IncidentJourney";

export function IncidentShowcase() {
  return (
    <Section
      id="incident-experience"
      tone="surface"
      className="border-b border-line"
    >
      <Container>
        <SectionHeading
          eyebrow="AI incident investigation"
          title="See how Sentrune investigates an incident."
          description="Explore a sample Linux service failure from the first alert through AI root cause analysis, human approval and recovery checks. Review the evidence at each step."
        />

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <IncidentJourney />
        </div>
      </Container>
    </Section>
  );
}
