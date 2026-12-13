# Sentrune visual direction v3 — Enterprise Infrastructure

Status: approved and implemented for Home, Product, How It Works and Features.
Supersedes `docs/visual-direction-v2.md` for these pages; v2 is retained as a
historical record. `SENTRUNE_DESIGN.md` is the design authority; this document
owns the page matrix and the migration record.

## Approved direction

**Databricks × HashiCorp × Sentrune**

- Composition: Databricks — alternating wide bands, display scale, square
  actions, one primary action per view.
- Product surfaces: HashiCorp — near-black/charcoal instruments, hairlines,
  product-specific panels, technical density.
- SaaS interaction grammar: Plane and Twenty — sidebar, records, tables,
  contextual panels and responsive application structure.
- Craft checks: Linear, Vercel, Stripe.
- Typography: Geist Sans and Geist Mono.
- Brand: Sentrune cool graphite and warm-neutral paper, one steel-cobalt
  action accent; amber is reserved for a pending human gate.
- Marketing default: light-first, with a designed dark counterpart.

Precedence when references conflict: product truth and identity → composition →
surface language → application grammar. A reference never wins over a Sentrune
fact or an accessibility requirement.

## Page ownership matrix

| Page | Purpose | Owns | Must not own | Signature composition | Primary action |
| --- | --- | --- | --- | --- | --- |
| **Home** | Introduce the product and make the outcome legible | Positioning, differentiators, product introduction, coordinated team, governance summary, architecture strip | Ten-stage mechanics, full capability reference, deployment/isolation detail | Hero + incident surface, orchestration run, incident explorer, approval boundary, architecture strip | Explore the platform |
| **Product** | Explain the machine | Manager / Frontier / Edge, coordinator and specialist routing, authority split, data boundaries, deployment and workspace isolation | Sales narrative, ten-stage walkthrough, capability catalogue | Platform map, routing roster, component topology, authority planes, **incident + approval + verification surfaces** | Follow an incident |
| **How It Works** | Follow one incident end to end | Ten-stage record, responsibilities and limits, failure behaviour, verification rule | Platform component deep dive, capability reference, marketing pitch | Case dossier, six-stage chain, ten-stage ledger, roles table, **approval envelope + verification ledger** | Browse capabilities |
| **Features** | Provide a scannable capability reference | Supported capabilities, requirements, current limits, scope boundaries | Product story, architecture diagrams, incident narrative | Grouped reference rows with Supports / Requires / Limits | Explore the platform |

No page repeats another's headline, full diagram or explanation. The Home page
sells the outcome; Product explains the platform; How It Works proves the
workflow with records; Features answers "can it do X?".

## v4 delta — band architecture

The first viewport and the band rhythm now carry the Databricks/HashiCorp
read, not the type tokens alone:

- **Hero product split.** Copy left, compact Manager incident console right,
  both above the fold. The console hides its sidebar, keeps a four-column
  journey, shows the hypothesis and evidence citations, and is cropped hard at
  the bottom. No browser frame, no fake controls.
- **Operating-facts ledger.** Four hairline modules with mono indices replace
  the previous text row.
- **Full graphite bands.** The AI team, governance, Product workbench, failure
  record and closing CTA are near-black sections. Paper, graphite and warm stone
  alternate; the footer is graphite in both themes.
- **Topology instead of prose.** Manager and Frontier sit in a control-plane
  module, Edge inside a customer-host module, with a drawn authenticated gate
  and a three-part boundary ledger beneath.
- **Square geometry.** Marketing actions are 2px, product surfaces 0px, general
  cards 6px. No shadows on product frames; hairlines and surface lift separate.
- **Enterprise type.** Display weight 600, line-height 1.03–1.10, H1 54–60px on
  Home; section H2 30–44px. The magazine-tight 0.96 leading is gone.

## What changed from v2

1. **Composition, not just tokens.** Page sections use a wide heading and
   alternating fills, not a numbered rule above every section. The Product
   workbench is a full-bleed instrument band with a keyboard-accessible tablist;
   paper sections no longer carry report furniture.
2. **Steel cobalt replaces jade.** Deep cobalt `#1b4a8f` on light, `#7fa6ea` on
   dark, `#93b7f2` in instruments. The light canvas is warm neutral `#f8f7f4`
   with a `#eeede9` stone band — no green cast. Pending human approval uses
   amber, so it cannot be mistaken for the brand accent.
3. **Light-first.** The initial theme is light unless the visitor has stored a
   preference. Dark remains a fully designed counterpart, not an inverted
   afterthought.
4. **Wider measure.** Container raised from 1200/1240 to 1280px across header,
   footer and the four pages. Product surfaces run wider than prose.
5. **Page-level display scale.** Home is the only page that may use the largest
   display size; Product, How It Works and Features step down.
6. **Product surfaces are first-class.** Three reusable surfaces replace
   bespoke, disconnected mock panels:
   - `IncidentSurface` — complete incident view with evidence and a blocked
     execution path.
   - `ApprovalSurface` — the authorization envelope and separation of duties.
   - `VerificationSurface` — pass-by-pass recovery evidence and audit trail.
7. **The workbench is interactive.** On Product the three surfaces are one
   keyboard-accessible tablist, not three screenshots stacked on a page. Arrow
   keys, Home and End work; all panels stay in the DOM for crawlers. This is the
   genuine product interaction, not decorative motion.
8. **Instrument consistency.** The surfaces use one fixed dark palette in both
   themes, so the product keeps a single reading environment. Workbench and
   failure sections are full-bleed instrument bands; the surface frame is one
   step darker than the band.

## Surface placement

| Surface | Home | Product | How It Works | Features |
| --- | --- | --- | --- | --- |
| Incident | Hero product demonstration | Workbench tab | — | — |
| Approval | Governance section | Workbench tab | Approval stage | — |
| Verification | — | Workbench tab | Failure/verification section | — |

All surfaces are clearly labelled `Illustrative interface · synthetic data`.
Inside the sample application chrome there are no fake controls; states render
as states. The only interaction is the Product workbench tablist, which is real
and keyboard-operable.

## Responsive rules

- **320–430:** one paper column; page H1 38–46px; section H2 30–36px; product
  chrome collapses to a compact top context bar; sidebar hidden; evidence and
  fact grids stack; journey becomes a 2-column step grid; tables become labelled
  blocks or remain horizontally readable without clipping.
- **768:** mixed; approval envelope stacks proposal above authority chain;
  verification results use 2 columns; topology stacks.
- **1024–1280:** two-column editorial grids; product surfaces keep chrome,
  sidebar and main workspace; secondary facts move under the main column.
- **1440–1920:** container caps at 1280; surfaces do not stretch to the viewport.
- No horizontal page overflow at any width. Long IDs, hashes and scope strings
  wrap with `overflow-wrap:anywhere`.

## Interaction and accessibility

- Server-rendered by default. Client state only where the user can actually do
  something: navigation, theme, mobile menu, incident explorer.
- Sample surfaces are labelled and non-interactive. They must not trap focus or
  pretend to submit.
- One H1 per page; sequential headings; semantic tables and definition lists;
  labelled figures; `aria-hidden` on decorative icons.
- WCAG AA in both themes, including instrument panels and tinted bands.
- `prefers-reduced-motion` removes transitions and smooth scroll.

## Migration record

- Added reference analyses: `docs/reference-designs/databricks.md`,
  `docs/reference-designs/hashicorp.md` (third-party, attributed).
- Added `SENTRUNE_DESIGN.md` and this document.
- Added `src/app/surfaces.css`, `src/components/surfaces/*` and
  `src/components/pages/WorkbenchTabs.tsx`.
- Replaced jade with steel cobalt across `src/styles/tokens.css`,
  `src/app/pages.css`, `src/app/home.css`, `src/app/surfaces.css` and
  `src/lib/theme.ts`; light canvas is now warm neutral, not sage.
- Updated page composition in `src/app/pages.css` and `src/app/home.css`:
  section index rails removed, dark bands use one instrument step, lead sizes
  raised, primary buttons de-glowed.
- Updated the shared container measure, header CTA and default theme.
- Home, Product, How It Works and Features integrated the new surfaces where
  the matrix assigns them; Product uses the tabbed workbench.

## Verification

Evidence lives in `~/SENTRUNE_VISUAL_LAB/shots/`. Required checks:

- `pnpm lint`, `pnpm build`; static export in `out/`.
- Full-page renders at 1440 and 390 in both themes, plus 320/375/430/768/1024/
  1280/1920 section checks.
- Overflow (`scrollWidth === clientWidth`), console errors, one H1, heading
  order, keyboard order, focus visibility, reduced motion, internal links.
- Lighthouse on the static preview with production cache headers; report
  measured scores and host conditions, not targets.
