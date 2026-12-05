import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const valuePillars = [
  {
    index: "01",
    title: "Understand failures faster.",
    body: "When a check fails, Edge captures bounded systemd, journald, socket, and HTTP diagnostics immediately so responders open an incident with host evidence instead of starting cold over SSH.",
    tag: "Observed at detection · systemd, journald, sockets, HTTP",
    toneClass: "text-info",
  },
  {
    index: "02",
    title: "Reduce investigation guesswork.",
    body: "Observed probe output and AI reasoning never share an unlabeled surface. Every hypothesis cites exact diagnostic probes, states confidence, and records falsified causes.",
    tag: "Cited AI inference · Falsified causes retained",
    toneClass: "text-warn",
  },
  {
    index: "03",
    title: "Retain control of production changes.",
    body: "A model recommendation is never authorization to act. Remediations are typed, allowlisted actions checked against policy and held until a distinct human approver signs a short-lived grant.",
    tag: "Human approval gate · proposer != approver · No free-form shell",
    toneClass: "text-accent",
  },
  {
    index: "04",
    title: "Verify outcomes using evidence.",
    body: "A zero exit code does not prove a healthy service. Independent multi-pass checks confirm recovery across a stabilization window and keep failed checks open for operators.",
    tag: "Multi-pass recovery proof · No automatic rollback claimed",
    toneClass: "text-ok",
  },
] as const;

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        {/* Asymmetric editorial intro for varied section rhythm */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-12">
          <SectionHeading
            eyebrow="Why Sentrune"
            title="Move from raw alerts to governed recovery."
          />
          <p className="lead max-w-xl lg:pb-1">
            Most tools stop at symptom alerts or hide AI actions behind opaque
            automation. Sentrune pairs evidence-grounded diagnosis with strict
            human authority over production hosts.
          </p>
        </div>

        {/* Spacious 2x2 architectural hairline matrix (zero nested cards) */}
        <div className="mt-8 grid border-t border-line sm:mt-12 md:grid-cols-2 lg:mt-14">
          {valuePillars.map((pillar, idx) => {
            const isLeftCol = idx % 2 === 0;
            const isTopRow = idx < 2;
            return (
              <article
                key={pillar.index}
                className={[
                  "min-w-0 py-6 sm:py-8 lg:py-10",
                  isLeftCol ? "md:border-r md:border-line md:pr-10 lg:pr-12" : "md:pl-10 lg:pl-12",
                  isTopRow ? "border-b border-line" : "border-b border-line md:border-b-0",
                  idx === 3 ? "border-b-0 pb-1 md:pb-10" : "",
                ].join(" ")}
              >
                <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent numeric">
                  {pillar.index}
                </span>
                <h3 className="type-subsection mt-2 text-ink sm:mt-2.5">
                  {pillar.title}
                </h3>
                <p className="copy-lg mt-2.5 max-w-[34rem] text-ink-2 sm:mt-3">
                  {pillar.body}
                </p>
                <p
                  className={`mt-3 font-mono text-[0.75rem] font-medium sm:mt-4 ${pillar.toneClass}`}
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
