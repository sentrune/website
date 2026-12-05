import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const valuePillars = [
  {
    index: "01",
    title: "Understand failures faster.",
    body: "When a service check fails, the Edge captures bounded systemd, journald, socket, and HTTP diagnostics right away. Responders open an incident that already carries host evidence instead of starting from scratch over SSH.",
    tag: "Observed at detection · systemd, journald, sockets, HTTP",
    toneClass: "text-info",
  },
  {
    index: "02",
    title: "Reduce investigation guesswork.",
    body: "Observed probe output and AI reasoning never share an unlabeled surface. Every hypothesis cites specific diagnostic probes, states its confidence, and records the alternative causes ruled out by evidence.",
    tag: "Cited AI inference · Falsified causes retained",
    toneClass: "text-warn",
  },
  {
    index: "03",
    title: "Retain control of production changes.",
    body: "A model recommendation is never authorization to act. Proposed remediations are typed, allowlisted actions checked against workspace policy and held until a distinct human approver signs a short-lived grant.",
    tag: "Human approval gate · proposer != approver · No free-form shell",
    toneClass: "text-accent",
  },
  {
    index: "04",
    title: "Verify outcomes using evidence.",
    body: "A zero exit code does not prove a healthy service. Sentrune runs fresh, independent health checks across a post-action observation window before confirming recovery, leaving failed checks open for operators.",
    tag: "Sustained recovery proof · No automatic rollback claimed",
    toneClass: "text-ok",
  },
] as const;

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        {/* Asymmetric editorial intro for varied section rhythm */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-12">
          <SectionHeading
            eyebrow="Why Sentrune"
            title="Move from raw alerts to governed recovery."
          />
          <p className="lead max-w-xl lg:pb-1">
            Most tools either stop at disconnected symptom alerts or hide AI
            actions behind opaque automation. Sentrune pairs rapid,
            evidence-grounded diagnosis with strict human authority over
            production hosts.
          </p>
        </div>

        {/* Spacious 2x2 architectural hairline matrix (zero nested cards) */}
        <div className="mt-12 grid border-t border-line md:grid-cols-2 lg:mt-14">
          {valuePillars.map((pillar, idx) => {
            const isLeftCol = idx % 2 === 0;
            const isTopRow = idx < 2;
            return (
              <article
                key={pillar.index}
                className={[
                  "min-w-0 py-8 lg:py-10",
                  isLeftCol ? "md:border-r md:border-line md:pr-10 lg:pr-12" : "md:pl-10 lg:pl-12",
                  isTopRow ? "border-b border-line" : "border-b border-line md:border-b-0",
                  idx === 3 ? "border-b-0 pb-2 md:pb-10" : "",
                ].join(" ")}
              >
                <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent numeric">
                  {pillar.index}
                </span>
                <h3 className="type-subsection mt-2.5 text-ink">
                  {pillar.title}
                </h3>
                <p className="copy-lg mt-3 max-w-[34rem] text-ink-2">
                  {pillar.body}
                </p>
                <p
                  className={`mt-4 font-mono text-[0.75rem] font-medium ${pillar.toneClass}`}
                >
                  {pillar.tag}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
