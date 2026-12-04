import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { securityHighlights } from "@/content/home";

export function SecurityHighlights() {
  return (
    <Section className="border-b border-line">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Security and accountability"
              title="Access is scoped. Actions are signed. History is verifiable."
              description="The same governance model that constrains remediation also shapes tenancy, roles and audit. Sentrune is designed to make every meaningful action attributable."
            />
            <p className="mt-5 max-w-md text-[0.75rem] leading-[1.6] text-ink-3">
              No SOC 2, ISO 27001 or other certification is claimed today. Controls
              are described as designed and validated, not as independently certified.
            </p>
            <Link
              href="/security/"
              className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent transition-colors hover:text-accent-strong"
            >
              Read the security model
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
            {securityHighlights.map((item) => (
              <li key={item.title} className="bg-panel/60 p-5">
                <item.icon className="size-4 text-accent" aria-hidden="true" />
                <h3 className="mt-3 text-[0.875rem] font-semibold tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[0.75rem] leading-[1.6] text-ink-3">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
