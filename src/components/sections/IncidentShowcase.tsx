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
          eyebrow="Interactive incident deep dive"
          title="Step inside each stage of the record."
          description="Follow one Linux service incident across correlated detection, falsifiable investigation, human-gated authorization, and sustained post-action verification."
        />

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <IncidentJourney />
        </div>
      </Container>
    </Section>
  );
}
