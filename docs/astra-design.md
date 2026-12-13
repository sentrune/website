# Sentrune marketing design system

Status: current Astra 3 implementation, reviewed on 2026-12-13. This is the
active marketing visual direction. The design tokens in src/styles/tokens.css
and layout/type rules in src/app/globals.css are the executable source of truth.

## Design intent

Present Sentrune as a credible infrastructure product by letting a realistic,
synthetic incident record carry the product story. Warm-neutral paper and
graphite provide the reading surfaces. Steel cobalt shows connections and
brand actions. Operational colors carry real status meaning. A routed signal
connects the visual story across pages.

The system uses broad, balanced compositions, readable display type, large
product experiences, contrasting section bands and page-specific storytelling.
Each page chooses section forms that fit its own content and narrative.

## References and provenance

Linear and Vercel are the primary craft references. Linear informed the scale
and clarity of application surfaces. Vercel informed the Geist hierarchy and
controlled whitespace. Stripe was considered as a secondary reference for
changing section composition. Plane and Twenty informed application information
architecture such as workspaces, record views and responsive operational
panels. Their public-facing patterns informed original Sentrune layouts and
product presentations.

Independent reference analyses are organized in docs/reference-designs/.
Community-sourced files retain their attribution and license metadata. They are
research notes, not official company specifications. Databricks and HashiCorp
analyses remain archived for context and are not active design authorities.
No reference assets, logos or CSS are used in the implementation.

## Brand and theme roles

| Role | Light theme | Dark theme | Use |
| --- | --- | --- | --- |
| Canvas | Warm paper, #f8f7f4 | Graphite, #0f1113 | Main reading surface |
| Raised band | Warm stone, #efede7 | Raised graphite, #16191c | Section transition |
| Primary text | Charcoal, #16181b | Soft white, #f1f2f0 | Headings and body |
| Brand accent | Steel cobalt, #1b4a8f | Steel cobalt, #7fa6ea | Links, focus and brand actions |
| Pending gate | Amber, #8a5a08 | Amber, #edbb63 | Human approval pending |
| Operational state | Semantic tokens | Semantic tokens | Healthy, warning, critical and informational evidence |

The product frame and evidence surfaces use the console and visualization token
families. Keep them legible in both themes. Exact component colors live in
tokens.css and are not duplicated in page styles.

## Type, layout and component geometry

- Geist Sans handles display, body and interface text. Geist Mono is for concise
  technical details, never long paragraphs.
- Display and title sizes are fluid tokens. Page styles may set narrower measures
  and page-specific caps to protect line breaks and reading width.
- The shared content container is fluid and currently capped at 1360px. The
  header is 64px high. Gutters and section spacing use responsive CSS values.
- Common geometry comes from the frame and control radius tokens. Use surface
  contrast, borders and spacing intentionally. Do not turn every section into a
  card.
- Keep prose measures narrower than product frames. Align major content to the
  shared container and make responsive transitions deliberate.

## Page ownership

| Page | Owns | Signature composition |
| --- | --- | --- |
| Home | Value, specialist coordination, incident outcome, approval boundary and short architecture introduction | Product-led hero, orchestration view and outcome-to-authorization story |
| Product | Manager, Frontier, Edge, deployment, authority, data boundaries and product workbench | Architecture map followed by an interactive incident / authorization / verification workbench |
| How It Works | One incident's full lifecycle, actors, evidence handoffs, approval transitions and recovery failures | Connected timeline with ten focused stages and distinct success/failure evidence |
| Features | Capability discovery, prerequisites and limits | Searchable capability groups with progressive disclosure |

Do not repeat a full page story, diagram or product panel across the four pages.
The shared synthetic incident may appear from different operational viewpoints.

## Product fidelity and interactions

The central demonstration is synthetic. It must distinguish observed probe output,
AI hypotheses, reviewer assessment, human authorization, Edge execution and
independent verification. A failed recovery check leaves the incident open. The
verifier is read-only. Do not imply that every specialist runs on every incident.

Reuse current surfaces in src/components/surfaces/ when they fit. The Product
workbench has keyboard-operable tabs and shareable view state. The Features
catalogue exposes its search and job filter in the URL. Stage navigation remains
keyboard-operable and anchor-linkable. Only working controls should look and
behave as interactive controls.

## Responsive and accessibility rules

Verify 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS-pixel widths.
Mobile layouts should reorder or simplify dense application chrome without
hiding essential product facts. Reflow operational content in reading order and
avoid horizontal overflow. Keep visible focus, semantic headings, accessible
names and readable contrast in both themes. Respect reduced motion.

## Review evidence and limitations

The Astra 3 screenshot package is stored locally under ~/astra/after3 and
contains the four core routes at 768, 1024 and 1920px in both themes. Smaller
mobile captures and browser audit results are stored alongside it. Lighthouse
has not been rerun for this review; run it after optimization on a controlled
host before reporting final scores. The configured canonical URL remains a
placeholder until the official site origin is supplied.
