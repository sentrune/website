import { Check, LockKeyhole, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function EditorialPrinciples() {
  return (
    <Section tone="light" className="border-b border-line">
      <Container>
        <SectionHeading
          eyebrow="Why Sentrune is different"
          title="Less guesswork. More accountability."
          description="Most tools either stop at a noisy alert or blur AI suggestions into opaque automation. Sentrune keeps facts, reasoning, human authority, and proof structurally distinct."
        />

        <div className="mt-10 divide-y divide-line border-t border-line lg:mt-12">
          {/* Principle 01: Evidence before inference (distinct systemd/db example) */}
          <article className="grid gap-7 py-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 lg:py-10">
            <div className="min-w-0">
              <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent numeric">
                01 / PROVENANCE
              </span>
              <h3 className="type-subsection mt-2.5">Evidence before inference</h3>
              <p className="copy-lg mt-3 max-w-[34rem]">
                Observed diagnostic facts and AI-generated hypotheses never share
                an unlabeled box. Every probe carries its exact command and UTC
                timestamp; every inference states its confidence, cited evidence,
                and rejected causes.
              </p>
              <p className="mt-3 font-mono text-[0.75rem] text-ink-3">
                Bounded read-only probes · Capped and redacted before modeling
              </p>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-panel shadow-[var(--shadow-panel)]">
              <div className="border-b border-line p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-info">
                    <Terminal className="size-3.5" aria-hidden="true" />
                    Observed probe · db-replica-02
                  </span>
                  <Badge tone="info">Fact</Badge>
                </div>
                <p className="mt-2 rounded-[var(--radius-xs)] border border-line bg-panel-2 px-3 py-2 font-mono text-[0.8125rem] text-ink">
                  dmesg --level=err -&gt; 0 OOM kills · pg_isready -&gt; rejecting
                  connections
                </p>
              </div>
              <div className="bg-warn-soft p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-warn">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    AI hypothesis · Confidence 0.87
                  </span>
                  <Badge tone="warn">Inferred</Badge>
                </div>
                <p className="mt-2 text-[0.9375rem] leading-[1.55] text-ink">
                  WAL archive stall filled{" "}
                  <code className="font-mono text-[0.8125rem]">/var/lib/postgresql</code>{" "}
                  to 99%. Memory exhaustion is ruled out by clean kernel logs.
                </p>
              </div>
            </div>
          </article>

          {/* Principle 02: Operators retain authority (distinct checkout-api example) */}
          <article className="grid gap-7 py-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 lg:py-10">
            <div className="min-w-0">
              <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent numeric">
                02 / GOVERNANCE
              </span>
              <h3 className="type-subsection mt-2.5">Operators retain authority</h3>
              <p className="copy-lg mt-3 max-w-[34rem]">
                A model recommendation is never authorization to act. Every
                proposed remediation is checked against workspace allowlists and
                target scope, then waits for a signed decision from a separate
                human approver before the Edge runs anything.
              </p>
              <p className="mt-3 font-mono text-[0.75rem] text-ink-3">
                No arbitrary shell · Separation of duties · Short-lived grants
              </p>
            </div>

            <div className="min-w-0 rounded-[var(--radius-md)] border border-line-strong bg-panel p-4 shadow-[var(--shadow-panel)]">
              <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-ink">
                  <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
                  Pre-execution policy gate
                </span>
                <Badge tone="accent">Human required</Badge>
              </div>
              <ol className="mt-3 space-y-2">
                {[
                  {
                    step: "Typed proposal",
                    value: "reload_systemd_service checkout-api",
                    status: "Allowlisted",
                    ok: true,
                  },
                  {
                    step: "Workspace policy",
                    value: "api-node-01 in prod-payments",
                    status: "Scoped",
                    ok: true,
                  },
                  {
                    step: "Human approval",
                    value: "org_admin (distinct from proposer)",
                    status: "Signed HMAC",
                    ok: false,
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-xs)] border border-line bg-panel-2 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.05em] text-ink-3">
                        {item.step}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.8125rem] font-medium text-ink">
                        {item.value}
                      </p>
                    </div>
                    <span
                      className={
                        item.ok
                          ? "inline-flex items-center gap-1 font-mono text-[0.75rem] font-medium text-ok"
                          : "inline-flex items-center gap-1 font-mono text-[0.75rem] font-medium text-accent"
                      }
                    >
                      {item.ok ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : (
                        <LockKeyhole className="size-3.5" aria-hidden="true" />
                      )}
                      {item.status}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </article>

          {/* Principle 03: Recovery requires proof */}
          <article className="grid gap-7 py-8 pb-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 lg:py-10 lg:pb-1">
            <div className="min-w-0">
              <span className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent numeric">
                03 / VERIFICATION
              </span>
              <h3 className="type-subsection mt-2.5">Recovery requires proof</h3>
              <p className="copy-lg mt-3 max-w-[34rem]">
                A completed command does not automatically mean a recovered
                service. Sentrune runs fresh, independent health checks across an
                observation window before confirming recovery. If checks fail, the
                incident remains open for human review.
              </p>
              <p className="mt-3 font-mono text-[0.75rem] text-ink-3">
                Fresh post-action probes · No automatic rollback claimed
              </p>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-panel shadow-[var(--shadow-panel)]">
              <div className="flex items-center justify-between border-b border-line bg-panel-2 px-4 py-2.5">
                <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-ink">
                  Independent verification · Sustained window
                </span>
                <Badge tone="ok" dot>
                  Verified
                </Badge>
              </div>
              <dl className="divide-y divide-line px-4">
                {[
                  ["Service process", "exited (status 1)", "active (running)"],
                  ["Listening socket", "refused", "LISTEN (healthy)"],
                  ["Endpoint error rate", "elevated 5xx", "0.0% sustained"],
                ].map(([label, before, after]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 py-2.5 text-[0.875rem]"
                  >
                    <dt className="font-medium text-ink">{label}</dt>
                    <dd className="font-mono text-[0.8125rem] text-crit line-through decoration-crit/50">
                      {before}
                    </dd>
                    <dd className="font-mono text-[0.8125rem] font-medium text-ok">
                      {after}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
