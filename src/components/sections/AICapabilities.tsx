import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { aiCapabilities } from "@/content/home";

export function AICapabilities() {
  return (
    <Section className="border-b border-line">
      <Container>
        <SectionHeading
          eyebrow="AI investigation"
          title="Investigation that shows its work."
          description="Sentrune does not ask you to trust an opaque diagnosis. Evidence, reasoning and confidence are presented separately, and the proposed action is constrained before anyone can approve it."
        />

        <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-2">
          {aiCapabilities.map((capability) => (
            <div key={capability.title} className="bg-base p-6 lg:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-9 place-items-center rounded-[7px] border border-line bg-panel text-accent">
                  <capability.icon className="size-4" aria-hidden="true" />
                </span>
                {capability.status ? (
                  <Badge tone="outline">{capability.status}</Badge>
                ) : null}
              </div>
              <h3 className="type-card mt-5">{capability.title}</h3>
              <p className="copy mt-2 max-w-md">{capability.description}</p>
              <p className="mt-4 border-t border-line pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-ink-3">
                {capability.detail}
              </p>
            </div>
          ))}
        </div>

        <figure className="mt-10 max-w-3xl border-l-2 border-accent pl-5">
          <blockquote className="text-[1.125rem] font-medium leading-[1.45] tracking-[-0.02em] text-ink sm:text-[1.3125rem]">
            A model&apos;s recommendation is not authorization to act.
          </blockquote>
          <figcaption className="mono-label mt-2 text-[0.5625rem]">
            Sentrune product principle
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}
