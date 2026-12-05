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
          eyebrow="The incident experience"
          title="See the system. Understand the failure."
          description="Follow one connected Linux service incident across detection, read-only evidence collection, human-gated remediation, and independent recovery verification."
        />

        <div className="mt-10 lg:mt-12">
          <IncidentJourney />
        </div>
      </Container>
    </Section>
  );
}
