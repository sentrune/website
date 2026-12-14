# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: on-call engineers, platform/DevOps/SRE practitioners, and IT
operations teams running Linux-based applications and services at small and
mid-sized organizations, where dedicated SRE capacity is limited and on-call
burden is high. The product should also be able to serve larger enterprise
teams; exact company-size and host-count segmentation remain open commercial
decisions.

The typical visit happens under pressure: an engineer has just been pulled into
an incident and is re-deriving context from alerts. That engineer meets
Sentrune through a real incident, champions a scoped pilot, and an engineering
leader approves it after checking the authorization model, audit trail and
operational fit.

## Product Purpose

Sentrune is an autonomous AI infrastructure engineer for applications, services
and infrastructure running on Linux. It continuously monitors infrastructure,
investigates incidents autonomously from bounded evidence, collaborates with
operators, recommends evidence-backed remediation, and independently verifies
recovery after human-authorized changes.

The accountable loop is: detect → evidence → investigate → propose → approve →
execute → verify. Success means an incident closes with its evidence, human
decision, executed action and proof of recovery joined in one record — without
turning production access into an unsupervised shell.

## Positioning

Sentrune's differentiators are human-gated autonomy and the complete accountable
operational lifecycle. Investigation and recommendation never authorize a
production change; a human approves each action for one target and one time
window, and only fresh evidence closes the incident. Most neighboring tooling
stops at the alert or an opaque runbook automation. Sentrune carries the same
incident through investigation, authorization, execution and verification while
keeping observations, hypotheses and approvals visibly separate.

## Operating Context

- Customer-owned Linux hosts; no inbound port. Manager and Edge both dial
  outbound through the authenticated Frontier tunnel broker.
- Evaluation begins non-production with synthetic incidents on one Linux host,
  using guided onboarding by the Sentrune team. Public self-serve signup is not
  open.
- Evidence is bounded and read-only: systemd state, journal excerpts, ports,
  processes, HTTP and application logs, with size caps, redaction and
  untrusted-output fencing.
- Pilot investigations are team-managed in Sentrune-managed capacity. Approval
  binds one action to one target and one time window; proposers cannot approve
  their own actions; the control plane never executes host commands directly.
- Operators work under on-call pressure and need to tell confirmed findings,
  rejected hypotheses, the human decision and post-execution verification apart
  at a glance.

## Capabilities and Constraints

Confirmed capabilities: Linux monitoring and deterministic incident detection;
bounded diagnostic evidence; evidence-grounded AI investigation with provenance
labels and stated confidence; typed, allowlisted remediation proposals; signed,
time-bounded human approval with proposer/approver separation; restricted
execution on the Edge; fresh-probe recovery verification; append-only,
hash-chained audit; outbound-only connectivity; tenant-scoped authorization
from authenticated claims.

Constraints and absences that copy must respect:

- No SOC 2, ISO 27001 or other certification; no uptime or SLA commitment.
- No automatic rollback and no fully unsupervised remediation.
- No complete metrics, logging or tracing collection; diagnostics are bounded.
- No public signup, checkout, invoices or commercial billing; no published
  prices, plans, launch dates or free tier.
- No standalone shared-worker offering. Bring-your-own-key providers and
  customer-owned investigation workers are implemented in development and are
  not generally qualified; worker support is not general availability.
- Pilot access is invitation-only, starts with one non-production Linux host,
  and investigations are managed with the Sentrune team.
- A model recommendation is never authorization to act.

Explicitly undecided: official domain, support address, docs URL and console
URL (all supplied through `NEXT_PUBLIC_*`), pricing and launch timing, public
company-size and host-count segmentation. The planned commercial hierarchy is
Company Account → Workspaces: billing sits at the Company Account level, usage
is recorded per workspace; no billing exists today.

Public availability facts live in `src/config/capabilities.ts`; commercial
assumptions in `src/config/commercial.ts`. Public copy stays evergreen: no
internal phase identifiers, staging milestones or prelaunch notices.

## Brand Commitments

- Name: Sentrune. Established rune mark; Geist Sans for display/body/UI and
  Geist Mono for technical identifiers, commands and timestamps.
- Voice: precise, calm and evidence-led. No hype, no invented proof, no
  development-status reporting on marketing pages.
- Observations, hypotheses, human authorization and verification stay visually
  and verbally distinct; amber marks a pending human gate.
- The incident demo is synthetic and must stay labelled as illustrative
  synthetic data, never live telemetry or a customer screenshot.
- Light and dark themes are both intentional and accessible; operational status
  colors stay independent of the steel cobalt brand accent, with warm-neutral
  paper and graphite surfaces.

## Evidence on Hand

Real material: product truth in `README.md`, `BRAND.md` and `AGENTS.md`;
availability facts in `src/config/capabilities.ts`; commercial assumptions in
`src/config/commercial.ts`; customer-facing product history in
`src/content/changelog.ts`; design conventions in `docs/astra-design.md`.

Not available and must never be fabricated: customer logos, testimonials, case
studies, production deployment claims, real product screenshots presented as
live telemetry, pricing, launch dates, certifications, uptime figures.

## Product Principles

1. Autonomy never authorizes execution: every production change is
   human-approved, one action, one target, one time window.
2. Evidence before inference: confirmed findings, rejected hypotheses and
   confidence are stated and kept separate from conclusions.
3. Verification closes incidents, not successful commands; fresh probes decide
   recovery, and failed verification returns the incident to human review.
4. Collect the minimum: bounded, read-only diagnostics with caps, redaction and
   fencing rather than broad data capture.
5. Claim only what is proven; when a capability is private-preview or in
   development, say so plainly rather than implying availability.

## Accessibility & Inclusion

WCAG AA contrast in both light and dark themes (including tinted surfaces),
visible focus outlines, keyboard-operable menus/tabs/details, reduced-motion
respected, no horizontal overflow at 390/768/1440/1920, and meaningful
technical labels kept legible.
