# Sentrune brand foundation

This file records shared brand and product-truth rules. The public marketing
website's visual implementation is documented in docs/astra-design.md. The
product console maintains its own implementation in its separate repository.

## Product truth

Sentrune is an autonomous AI infrastructure engineer for applications, services
and infrastructure running on customer-owned Linux hosts. Its operational path
is monitor, investigate, propose, authorize, execute and verify. Investigation
and recommendations do not authorize production changes. A human approves each
production action.

Manager coordinates workspaces, policy, approvals and audit. Frontier brokers
authenticated outbound connections. Edge runs locally on customer-owned hosts
for bounded diagnostics and approved supported actions.

Never invent integrations, customers, testimonials, certifications, prices,
SLAs, automatic rollback, unrestricted data collection or unsupervised
production remediation. Availability and commercial facts remain sourced from
src/config/capabilities.ts and src/config/commercial.ts.

## Shared identity

- Use the established Sentrune rune mark.
- The marketing system uses warm-neutral paper, graphite and a controlled steel
  cobalt accent. Amber identifies a pending human gate. Operational status
  colors remain separate from the brand accent.
- Geist Sans is the marketing display, body and interface family. Geist Mono is
  reserved for concise technical values, identifiers, commands and timestamps.
- Observations, hypotheses, authorization and verification must remain visually
  and verbally distinct.
- Synthetic product demonstrations must be labeled as illustrative synthetic
  data. They are not live telemetry or customer screenshots.
- Keep themes accessible and readable. A light theme and a dark theme are both
  intentionally designed, with status meaning independent of theme.

Exact marketing tokens and page composition live in docs/astra-design.md and
src/styles/tokens.css. Do not use archived design references as active
specifications.
