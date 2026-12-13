# SENTRUNE_DESIGN.md

Status: approved visual authority for the marketing site. Implemented on Home,
Product, How It Works and Features. `docs/visual-direction-v3.md` holds the
page-ownership matrix and migration record. The old `DESIGN_SYSTEM.md` and
`UI-Contract` remain historical references only.

## 1. Direction

**Operational authority, editorial clarity.**

Sentrune is an AI infrastructure engineer for real Linux estates. The site must
read like software with consequence: quiet paper for explanation, instrument-grade
product surfaces for evidence, and a visible human boundary around every change.

The composition comes from Databricks: wide alternating bands, large confident
headings, generous vertical rhythm, square-ish actions, and product storytelling
that changes register from section to section. The surface language comes from
HashiCorp: near-black infrastructure panels, charcoal elevation, restrained
hairlines, technical density and product-specific presentation. The identity is
Sentrune: Geist Sans/Mono, graphite, and one jade accent.

Marketing is **light-first** with a deliberately designed dark counterpart. Dark
bands are an interruption used for product evidence and the closing CTA, not the
default reading environment.

## 2. Precedence

When references disagree, resolve in this order:

1. Sentrune product truth, brand and accessibility.
2. Databricks page composition and band rhythm.
3. HashiCorp instrument surfaces and technical density.
4. Plane / Twenty application grammar for demo structure.
5. Linear / Vercel / Stripe craft checks.

## 3. References

| Source | Take | Do not take |
| --- | --- | --- |
| Databricks | Band alternation, display scale, square actions, product-led sections, one primary action | Lava red, DM Sans/Mono, its complete brand palette |
| HashiCorp | Near-black/charcoal surfaces, hairline borders, elevation, technical product panels | Per-product rainbow accents, dark-only marketing, proprietary font |
| Plane / Twenty | Sidebar, table, record and detail-panel grammar; responsive application layouts | Their complete visual identity |
| Linear | Product-interface craft, density, contrast carrying hierarchy | Purple accent, pill navigation, clone compositions |
| Vercel | Geist, oversized quiet headlines, negative tracking, whitespace | Its complete monochrome minimalism |
| Stripe | One explanatory visual per section, technical storytelling | Indigo gradients, illustration-library look |

The reference analyses live in `docs/reference-designs/`. They are third-party
documents with their own license lines; keep attribution intact and do not
present them as official specifications.

## 4. Brand and color

- **Fonts:** Geist Sans for display, body and UI; Geist Mono for IDs,
  timestamps, commands, hashes, scope strings and eyebrow labels. No third family.
- **Accent:** one steel-cobalt. Action, selection, focus, authorized state and
  live instrument markers only. It is deliberately not the human-gate color.
- **Human gate:** amber/oxide. Pending human approval must never look like an
  authorized action, so it uses `warn`, not the brand accent.
- **Operational status:** `ok`, `warn`, `crit`, `info`, fixed in both themes.
  Status is never decoration and never colour-only.
- **Paper:** light theme `#f8f7f4` base, white panels, warm-stone band
  `#f3f1eb`, ink `#16181b`, muted `#4b5057`, faint `#6c7178`. Dark theme:
  cool graphite `#0f1113`, raised `#16191c`, ink `#f1f2f0`. No sage or green
  cast in either paper theme.
- **Instrument:** fixed in both themes. Base `#0a0b0c`, panel `#13161a`,
  raised `#1a1e23`, line `rgb(239 241 239 / 0.1)`, ink `#eff1ef`, muted
  `#b0b6bc`, quiet `#8a9098`, cobalt `#93b7f2`, status
  `#5cd49b / #ebbb66 / #f68678`. Instrument surfaces never inherit paper colors.
- **Brand override:** light-mode navigation-level actions may use ink; cobalt is
  still the focus, link, selection and live-signal color. Do not reintroduce
  teal, jade, mint or a green-tinted canvas.

Contrast must pass WCAG AA in both themes, including tinted bands, instrument
panels and disabled-looking sample controls.

## 5. Typography

| Page | H1 (desktop) | Section H2 | Lead |
| --- | --- | --- | --- |
| Home | 54–60px | 30–44px | 18–19px |
| Product | 52–60px | 30–42px | 17–18px |
| How It Works | 50–56px | 30–42px | 17–18px |
| Features | 48–50px | 30–42px | 17–18px |

- Display weight 600; tracking −0.022 to −0.032em; line-height 1.03–1.10.
  Hierarchy is carried by size and weight, not by line-height compression.
- Body 16–17px / 1.6; leads max 58ch; no meaningful copy below 12px; mono labels
  never below 9px. Display leading stays relaxed enough to read as enterprise,
  not editorial.
- Numbers in facts, ledgers, timestamps and tables use tabular numerals.
- Sentence case for headings and actions.

The largest size appears once per page. Four pages must not all shout at 80px.

## 6. Composition

- **Container:** 1280px maximum; gutters `clamp(20px, 4vw, 48px)`. Header,
  footer and page content share the same measure.
- **Band rhythm:** paper → graphite → paper → graphite → warm stone → graphite.
  Databricks' alternating band architecture with HashiCorp's near-black
  register. The footer is graphite in both themes; it closes the page as an
  instrument panel, not a paper footnote. Full-bleed graphite bands carry the
  AI team, governance, the Product workbench and the closing CTA.
- **Hero:** copy left, a real Manager incident console right, both in the first
  viewport. The console is cropped hard at its bottom edge and squared at 0px;
  it is the argument, not a screenshot below the copy. No browser chrome, no
  fake window frame.
- **Operating facts:** a four-up hairline ledger with mono indices directly
  under the hero. Rules and whitespace, not four cards.
- **Section header:** a large H2 and a short lead. Do not prefix every section
  with a numbered rule or a permanent metadata rail; band fills and whitespace
  separate sections. If a number is needed, it belongs to a record or table, not
  to the page chrome.
- **Controls:** 2px radius for marketing actions, 0px for product-surface
  frames; rounding is reserved for pills and the application's small chips.
  Solid primary actions with no inset highlight, glow or gradient. Header keeps
  one compact primary action.
- **Grouping:** rules, tables, definition lists and surfaces do the work.
  Cards are a deliberate object, not the default container.
- **Architecture:** a bounded topology with a control-plane module, a drawn
  authenticated gate and a customer-host module. Not three columns of prose.
- **Asymmetry:** heading/lead 5/7 or 6/6; product surfaces break the grid and
  run wider than prose. At least one section per page should not be a two-column
  text block.

Avoid: generic AI gradients, purple/blue headings, bento grids, four-card
features, floating decoration, glows, artificial 3D, repeated number rails,
metadata-chip walls, and tiny mono label carpets.

## 7. Product surfaces

The three surfaces are the primary deliverable. Tokens and backgrounds support
them; they are not the finish line.

### 7.1 Incident surface

A complete Manager incident view: application chrome, workspace sidebar, incident
header, seven-stage journey, evidence-backed diagnosis, probe table, timeline and
a proposal awaiting approval. It must show that the diagnosis is a hypothesis and
that execution is blocked. At mobile widths the sidebar is replaced by a compact
context bar; evidence rows stack; the key facts remain readable. On the homepage
it appears in the hero as a compact console (sidebar hidden, journey in four
columns), cropped after the diagnosis and evidence citations.

### 7.2 Approval envelope

The governance boundary as an object: typed action, exact target, risk, blast
radius, expiry, action hash, reviewer result and the human signature line. The
proposer, reviewer, approver, executor and verifier are visibly different actors.
"No grant issued" and "execution blocked" are states, not buttons. The surface
must never imply that a model recommendation is authorization.

### 7.3 Verification ledger

Fresh post-execution evidence: pass-by-pass checks across the observation window,
systemd/listener/HTTP/TLS results, the hash-chained audit trail, and the closure
rule. Show both outcomes where useful: a verified record and a failed pass that
keeps the incident open. The verifier cannot mutate the host and does not close
the incident on its own.

### Surface rules

- Reuse real Sentrune console conventions from the authenticated app (sidebar,
  breadcrumb, journey, facts, evidence, governed remediation, verification).
- Surface content is server-rendered. The only interaction is the Product
  workbench tablist, which is a real keyboard-accessible tab set. Inside the
  sample application chrome there are no fake buttons, tabs, inputs or toggles;
  states are rendered as states. If an interaction is added it must work.
- Every surface carries a visible `Illustrative interface · synthetic data`
  label. No customer telemetry, logos or live status claims.
- Surfaces are labelled figures with captions where they carry an argument.
- Use semantic tables/lists and one heading level below the page H2.

## 8. Page ownership

| Page | Owns | Signature |
| --- | --- | --- |
| Home | Positioning, differentiation, product introduction, coordinated team, governance, architecture strip | Hero + live-looking incident console in the first viewport, operating-facts ledger, graphite team band, incident explorer, approval boundary, topology, graphite CTA/footer |
| Product | Platform components, authority split, data boundaries, deployment and isolation | Platform map, specialist routing, component topology, authority planes, **incident + approval + verification surfaces** |
| How It Works | End-to-end workflow and failure behaviour | Case dossier, six-stage chain, ten-stage ledger, roles table, **approval envelope + verification ledger** |
| Features | Capability reference with requirements and limits | Index strip, grouped reference rows with Supports / Requires / Limits |

No page repeats another page's headline, diagram or full explanation. Home sells
the outcome; Product explains the machine; How It Works follows the record;
Features is the reference.

## 9. Motion, interaction and accessibility

- Server Components by default. Client interactivity is limited to navigation,
  theme, the mobile menu, the homepage incident explorer and the Product
  workbench tablist. The tablist supports arrow keys, Home and End.
- CSS-first motion; 140–220ms colour/border/transform only. No scroll reveal.
- `prefers-reduced-motion` disables transitions and smooth scroll.
- Semantic HTML, one H1 per page, sequential headings, visible `:focus-visible`
  outlines, labelled icon buttons, decorative icons `aria-hidden`.
- No horizontal overflow at 320/375/390/430/768/1024/1280/1440/1920. Use
  `min-w-0` and `overflow-wrap:anywhere` for technical strings.
- Touch targets ≥ 44px where interactive. Sample surfaces are not focus traps.

## 10. Content truth

Follow `AGENTS.md` without exception. In particular:

- No invented prices, domains, logos, testimonials, certifications, SLAs, launch
  dates, automatic rollback or unsupervised remediation.
- No pilot, early-access, signup, billing or "in development" messaging on the
  four marketing pages.
- Investigation is read-only; execution is human-authorized and restricted;
  verification is independent. Never collapse these into one AI actor.
- The synthetic incident stays labelled. Public availability facts come from
  `src/config/capabilities.ts` and `src/config/commercial.ts`.

## 11. Quality gates

- `pnpm lint` and `pnpm build` clean; static export present in `out/`.
- Rendered review at 320–1920 in both themes; overflow, console errors, heading
  order, keyboard, focus, reduced motion, tab keyboard behavior and internal
  links checked.
- Lighthouse measured on the static preview, not promised. Report actual values
  and host conditions.
- Screenshot critique at least twice: composition, product fidelity, typography,
  density, contrast and mobile reorganization. Fix what the renders show.

## 12. What this system is not

It is not a copy of Databricks or HashiCorp. It is not an application component
library for the control plane. It is not a reason to add heavy dependencies,
generated dashboard images, or a fourth page that repeats the homepage. The
surfaces must remain recognisably Sentrune even with the references removed.
