import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { gettingStartedSteps } from "@/content/home";
import { siteConfig } from "@/config/site";

const metaTone = {
  "Available in pilot": "accent",
  "P15 in development": "warn",
  "P13/P14 validated on staging": "ok",
} as const;

export function GettingStarted() {
  return (
    <Section className="border-b border-line">
      <Container>
        <SectionHeading
          eyebrow="Getting started"
          title="Start with one Linux host."
          description="Pilot onboarding is deliberately small. Install the Edge, connect a workspace and validate the full investigation loop on staging before anything touches production."
        />

        <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3">
          {gettingStartedSteps.map((step) => (
            <div key={step.index} className="flex flex-col bg-base p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.625rem] text-accent">
                  {step.index}
                </span>
                <Badge tone={metaTone[step.meta]}>{step.meta}</Badge>
              </div>
              <h3 className="type-card mt-5">{step.title}</h3>
              <p className="copy mt-2">{step.description}</p>
              <p className="mt-auto border-t border-line pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-ink-3">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-[0.8125rem] leading-[1.6] text-ink-3">
            Public registration is not enabled. Workspaces are provisioned directly
            with the Sentrune team while P15 onboarding is under active development.
          </p>
          <Button href={siteConfig.links.earlyAccess} variant="secondary">
            Request a pilot conversation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
