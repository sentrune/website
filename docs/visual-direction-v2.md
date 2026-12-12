# Sentrune visual direction v2 — Operational Editorial

Status: implemented for the homepage, Product, How It Works and Features.
This document supersedes the old marketing UI-Contract as the working visual
authority for these pages. It does not replace `BRAND.md`, `DESIGN_SYSTEM.md`
or `brand.tokens.json`; treat those as historical references.

## Thesis

Sentrune is an AI engineer for real Linux infrastructure. The site should read
like a precise operations publication: quiet paper surfaces for explanation,
and instrument-grade product surfaces where evidence is shown.

One coherent system, two materials:

- **Paper** (theme-aware): headings, prose, rules, tables, capability reference.
- **Instrument** (always dark): Manager chrome, topology, authorization planes,
  failure paths, CTA bands. The product UI keeps one reading environment in both
  themes.

The memorable moment is the product surface itself — not decoration.

## What was borrowed, adapted and rejected

- **Linear** — instrument density, dark application chrome, hairline dividers,
  small control radii, contrast carrying emphasis. Adapted to teal and Geist.
- **Vercel** — Geist Sans / Geist Mono, oversized quiet headlines, deep negative
  tracking, generous vertical rhythm, one-hairline composition. Adapted to a
  darker graphite foundation.
- **Stripe** — each section owns one explanatory visual (topology, planes,
  boundary columns, stage ledger) rather than repeating cards. Adapted without
  indigo gradients or illustration libraries.
- **Plane / Twenty** — sidebar, table, record and detail-panel density for the
  product demos. Adapted from the authenticated Sentrune app conventions
  (read-only source audit): sidebar workspace, incident journey, evidence list,
  governed-remediation facts, verification facts.

Deliberately rejected: pill navigation, purple/blue gradients, glow effects,
generic bento grids, repeated four-card features, invented dashboard screenshots,
metadata-chip overload, status-matrix marketing, and any pilot/early-access
messaging on these four pages.

## Typography

- Geist Sans for display and body; Geist Mono for IDs, timestamps, commands,
  scope strings and other technical values. No third family.
- Display: weight 520–570, tracking −0.035 to −0.043em, line-height ≈ 0.97–1.03.
  Page H1 ≈ 40–74px; section H2 ≈ 31–51px; Workflow H1 is capped lower so it
  holds two lines.
- Body 15–16px / 1.6; leads max ≈ 54ch; copy never below 12px; meaningful mono
  labels never below 9px.
- Numbers in records, timestamps and ledgers use tabular numerals.
- Sentence case for headings and buttons, consistent with existing brand voice.

## Surfaces and color

- Graphite paper: `--base`, `--raised`, `--panel`; teal accent (`--accent`) only
  for action, authorized state and live instrument markers.
- Instrument palette (fixed in both themes): `#080c0b` base, `#101615` panel,
  ink `#eef4f1`, muted `#b6beba`, quiet `#939d99`, teal `#5ce0c3`, status
  `#4ad49a / #ebb957 / #f27762`.
- Operational colors are reserved for status. Crit/warn never decorate a normal
  section.
- Radii: 3–6px on instrument frames, 8–9px on buttons. No large rounded cards on
  paper sections; rules, definition lists and tables do the grouping.
- Depth: one inset highlight plus a soft drop shadow on instrument frames. No
  glows, no floating ornament.

## Composition ownership

| Page | Owns | Signature composition |
| --- | --- | --- |
| Home | Positioning, product intro, coordinated team, governance | Hero + Manager workbench, orchestration run, incident explorer, envelope, architecture strip |
| Product | Platform components, boundaries, data, isolation | Three-node map, specialist routing roster, component topology, authority planes, boundary columns |
| How It Works | End-to-end operational workflow | Case dossier, six-stage chain, ten-stage ledger with sticky index, roles table, failure path |
| Features | Capability reference | Index strip, grouped reference rows with Supports / Requires / Limits |

No page repeats another's headline, diagram or explanation.

## Responsive rules

- 320/375/390/430: single-column paper; instrument demos reorganize (map stacks,
  topology becomes vertical, stage index becomes a two-column jump grid).
- 768: mixed; product topology stacks, capability rows keep a set of definition
  columns only while readable.
- 1024/1280: two-column editorial grids; instrument panels keep their three zones.
- 1440/1920: container caps at 1240/1320px; no stretching product chrome.
- No horizontal page overflow. Long IDs, hashes and scope strings wrap.

## Interaction and motion

- Static server-rendered product evidence; only navigation, theme and the
  homepage incident explorer are client-interactive.
- Links and buttons get colour/border transitions only, 140–220ms.
- `prefers-reduced-motion` disables transitions and smooth scroll.
- Visible `:focus-visible` outline; anchor targets clear the sticky header.

## Quality gates

- One H1, sequential headings, semantic tables and lists, labelled figures.
- WCAG AA contrast in both themes; status is never colour-only.
- `pnpm lint`, `pnpm build`; rendered checks at 320–1920 in both themes.
- Lighthouse measured on the static preview, not promised: desktop 100 across
  accessibility / best practices / SEO / performance; mobile accessibility,
  best practices and SEO 100, performance 81–97 depending on host load.
