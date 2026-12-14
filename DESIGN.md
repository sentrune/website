---
name: Sentrune
description: Operational Editorial marketing system for an autonomous AI infrastructure engineer
colors:
  accent-light: "#1b4a8f"
  accent-dark: "#7fa6ea"
  accent-strong-light: "#143a73"
  accent-strong-dark: "#a0c0f5"
  paper: "#f8f7f4"
  paper-raised: "#efede7"
  graphite: "#0f1113"
  graphite-raised: "#16191c"
  panel-light: "#ffffff"
  panel-warm-light: "#f3f1eb"
  panel-dark: "#1b1f23"
  ink-charcoal: "#16181b"
  ink-soft-white: "#f1f2f0"
  ink-muted-light: "#4b5057"
  ink-muted-dark: "#a9afb6"
  amber-light: "#8a5a08"
  amber-dark: "#edbb63"
  ok-light: "#1f6b43"
  ok-dark: "#5fd19a"
  crit-light: "#a62d22"
  crit-dark: "#f58472"
  info-light: "#4a5a6e"
  info-dark: "#9aa8b8"
typography:
  hero:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5.8vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.036em"
  display:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 4.2vw, 3.75rem)"
    fontWeight: 580
    lineHeight: 1.02
    letterSpacing: "-0.034em"
  section:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.3vw, 3.05rem)"
    fontWeight: 580
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  lead:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.25vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "-0.008em"
  body:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.66
    letterSpacing: "0em"
  label-mono:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 560
    lineHeight: 1.4
    letterSpacing: "0.12em"
rounded:
  xs: "2px"
  sm: "3px"
  md: "6px"
  lg: "10px"
  control: "8px"
spacing:
  section: "clamp(3rem, 5.8vw, 5.25rem)"
  section-tight: "clamp(2.25rem, 4.2vw, 3.75rem)"
  gutter: "clamp(1rem, 3.1vw, 2.5rem)"
  header: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.accent-light}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong-light}"
  button-secondary:
    backgroundColor: "{colors.panel-light}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
    typography: "{typography.body}"
  button-secondary-hover:
    backgroundColor: "{colors.panel-warm-light}"
  badge:
    rounded: "{rounded.md}"
    padding: "4px 10px"
    typography: "{typography.label-mono}"
  card:
    backgroundColor: "{colors.panel-light}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.md}"
---

# Design System: Sentrune

## Overview

**Creative North Star: "Operational Editorial"**

Sentrune reads like an operations record set in editorial typography. Warm-neutral paper carries explanation; graphite instrument panels carry evidence; a single steel-cobalt signal connects the two. The system presents a credible infrastructure product by showing a realistic synthetic incident record — detection, evidence, investigation, approval, execution and verification — rather than claiming outcomes in decorative chrome. Typography does the persuading: large, tightly tracked display type for the claim, quiet lead paragraphs for the reasoning, and mono labels for the facts an operator would actually read.

The palette is deliberately unglamorous. Warm paper and graphite form a duotone reading environment; steel cobalt is reserved for connection, focus and brand action; amber appears only at a pending human gate; operational green, rust and slate carry state meaning and stay independent of the brand. Bands alternate between reading surfaces and instrument surfaces so the visitor can tell explanation from product evidence at a glance.

The system rejects SaaS gloss (glassmorphism, glow gradients, oversized rounded cards, decorative AI sparkle), consumer-AI product language (chat-first layouts, purple gradients, anthropomorphic assistant personas) and terminal cosplay (fake scanlines, CRT green, hacker clichés as ornament). It also rejects generic dashboard marketing: no KPI walls, repetitive metric grids, excessive information density or full application dashboards used indiscriminately as illustration. Product previews, interactive demonstrations, technical vectors and motion stay only where they communicate an actual capability.

**Key Characteristics:**
- Warm paper and graphite bands alternate; instrument surfaces stay theme-true and crisp.
- One steel-cobalt brand accent; amber is a gate, not a decoration; status colors keep their own meaning.
- Hairline borders and tonal layering carry structure; shadows are functional and shallow.
- Geist Sans editorial display with a hard tracking floor; Geist Mono only for identifiers and short technical values.
- Near-square geometry: 2–10px radii on controls, cards and surfaces.
- Observation, hypothesis, authorization and verification states are always visually separable.

## Colors

A warm-neutral paper/graphite duotone with one steel-cobalt signal and a separate operational status set.

### Primary
- **Steel Cobalt** (#1b4a8f on paper, #7fa6ea on graphite): links, focus rings, brand actions, connection wires and the active path in diagrams. Its soft tint (9–10% alpha) fills chips, selection and the hero halo.
- **Cobalt Strong** (#143a73 on paper, #a0c0f5 on graphite): hover for primary actions and emphasized accent text. Never used as a second accent.

### Tertiary
- **Amber Gate** (#8a5a08 on paper, #edbb63 on graphite): a human decision is pending. Approval chips, gate borders and the one moment a visitor must act. Not decoration, not a warning about product quality.
- **Healthy Green** (#1f6b43 on paper, #5fd19a on graphite): verified, recovered, ok.
- **Critical Rust** (#a62d22 on paper, #f58472 on graphite): failed checks, rejected hypotheses, critical incidents.
- **Info Slate** (#4a5a6e on paper, #9aa8b8 on graphite): neutral information and not-observed states.
Each operational color has a matching soft tint at roughly 9–12% alpha for badge fills and tinted rows.

### Neutral
- **Warm Paper** (#f8f7f4): light-theme canvas and the scoped paper band inside the dark theme.
- **Warm Stone** (#efede7): raised light band and alternate section surface.
- **Graphite** (#0f1113): dark-theme canvas and the footer instrument panel.
- **Raised Graphite** (#16191c): dark raised band and console bars.
- **Panel White / Panel Graphite** (#ffffff / #1b1f23): cards, panels and framed records.
- **Charcoal Ink / Soft White Ink** (#16181b / #f1f2f0): primary text in each theme, with two muted steps for secondary and tertiary copy.

### Named Rules
**The One Accent Rule.** Steel cobalt is the only brand accent. If a second color attracts attention, it is status, not brand — label it accordingly or remove it.

**The Amber Gate Rule.** Amber appears only where a human decision is pending. It never marks urgency, marketing emphasis or ordinary warnings.

**The No Green Cast Rule.** Neutrals stay neutral: cool graphite and charcoal, warm paper and stone. Never tint neutrals sage or green.

**The Status Independence Rule.** Operational colors mean the same thing in both themes and are never restyled as brand colors. Meaning survives theme switching.

## Typography

**Display / Body / Interface Font:** Geist Sans (self-hosted through `next/font`), a rational grotesque that stays open at display sizes and calm at reading sizes. **Label-Mono Font:** Geist Mono, used for identifiers, commands, timestamps, eyebrows and badges — never paragraphs.

### Hierarchy
- **Display** (600, clamp(2rem, 5.8vw, 4.5rem), line-height 0.99, tracking -0.036em): the homepage hero claim only.
- **Headline** (580–590, clamp(2.35rem, 4.2vw, 3.75rem) page / clamp(2rem, 3.3vw, 3.05rem) section, line-height 1.02–1.04, tracking -0.034em to -0.028em): page and section headings.
- **Title** (570, 1.0625rem, line-height 1.35, tracking -0.014em): card and record titles.
- **Body** (400, 1rem, line-height 1.66; lead at clamp(1.0625rem, 1.25vw, 1.1875rem) with -0.008em): running prose, lede paragraphs and descriptions. Prose measure stays under 52rem.
- **Label** (560, 0.6875rem, tracking 0.12em, uppercase mono): eyebrows, badges, timestamps and technical identifiers.

### Named Rules
**The Tracking Floor Rule.** Display tracking never exceeds -0.036em (tighter is forbidden); Geist's wider counters close up and the claim loses legibility. Body copy never drops below 16px.

**The Mono Is Not Prose Rule.** Geist Mono is for short technical values — identifiers, commands, timestamps, status labels. If it reads as a sentence, it is set in Geist Sans.

## Layout

A fluid, centered editorial container tops out at 1360px with gutters of clamp(1rem, 3.1vw, 2.5rem). The shared header is 64px high, sticky, with a bottom hairline and a translucent blurred base. Vertical rhythm uses `--section-y` (clamp(3rem, 5.8vw, 5.25rem)) with a tighter variant for dense sequences.

Section bands alternate between `base` and `base-raised` to separate stories; inside the dark theme, `[data-tone="light"]` lifts a section to warm paper without changing the global theme. The footer is always a graphite instrument panel. Page-level styles may set their own narrower measures: product and story wraps cap near 1280px, prose narrows to 52rem, and instrument panels keep their own 42ch internal measures.

Grids step from one column to two or three at 768px; dense product frames span the container and reflow in reading order on mobile rather than hiding facts. Verified widths run 320–1920 with no horizontal overflow; navigation and action groups collapse at 1024px.

## Elevation & Depth

Borders-first and mostly flat. Depth comes from band contrast and 1px hairlines; shadows are shallow and functional, never decorative glow.

**Shadow Vocabulary**
- `--shadow-panel` — inset top highlight plus a deep drop (`0 24px 60px -28px rgb(0 0 0 / 0.68)` dark; `0 18px 44px -26px rgb(20 22 26 / 0.14)` light): cards, records and steppers.
- `--shadow-float` — a larger drop for instrument surfaces and workbench panels (`0 34px 90px -32px rgb(0 0 0 / 0.82)` dark).
- `--frame-shadow` — `0 26px 80px rgb(0 0 0 / 0.24)` for large product frames.
- Hero halo — a radial cobalt wash behind page headers (`--hero-halo`), a light field rather than a shadow.

### Named Rules
**The Hairline Rule.** If a 1px border can express the boundary, do not add a shadow. Shadows separate floating instruments from reading surfaces, nothing more.

**The No Glow Rule.** No luminous gradients, glass edges or colored drop shadows. Accent light appears only as the masked hero halo or a soft tint fill.

## Shapes

Near-square, technical geometry. The radius ladder is 2px (hairline chips), 3px (small inline elements), 6px (cards, badges, records), 10px (instrument surfaces and large frames), with 8px controls for buttons and inputs. Status dots and diagram nodes are the only circles.

Borders are 1px hairlines in `--line`, `--line-strong` or `--line-accent`; dividers use top borders rather than spacing tricks. Framed product surfaces clip their content (`overflow: clip`) so corner treatment stays clean. Avoid large pill radii, 24px+ card corners and fully rounded marketing CTAs — they read as generic SaaS.

## Components

**Buttons** — compact instrument controls. Primary is solid cobalt with an inset top highlight and a faint drop; secondary is a panel fill behind a strong hairline; ghost is text-only. Heights 36/44/48px, 8px radius, 600 weight, 140ms state transitions. Hover shifts primary to cobalt-strong and secondary to a stronger border; focus is a 2px cobalt outline at 3px offset; disabled is 50% opacity with no pointer events.

**Badges** — mono uppercase labels at 11–12px with 6px radius, a tone-matched hairline border and a soft tint fill; an optional 6px dot carries state. They label state, never decorate a headline.

**Cards** — panel fill, hairline border, 6px radius, `--shadow-panel`. Interactive cards change border and background only, over 220ms; no lift, scale or tilt.

**Section headings** — optional mono eyebrow in cobalt (often with a short 14px leading rule), section title, then a lead constrained to 2xl measure. The eyebrow is the only place a small accent dash is allowed.

**Navigation and header** — 64px sticky bar, translucent base with backdrop blur and a bottom hairline. Active items use `--ink`, inactive `--ink-2`; the mobile menu is a full-width panel with keyboard-operable disclosure and Escape close. Global focus is a 2px cobalt outline at 3px offset.

**Signature: evidence surfaces (`.sf`)** — Manager record frames for incident, approval and verification views. Console tokens, 10px radius, strong hairline border, `--shadow-float`, 14px interface type and internal mono labels. They are theme-aware but always crisp, and they are the primary place product evidence is shown. A failed verification keeps the record visibly open.

**Signature: technical vectors** — diagrams use the viz tokens: hairline grid, node panels, `--viz-stroke` wires, with cobalt marking the active path. Geometry is drawn as real product topology, not background ornament; motion is limited to the signal actually traveling.

**Status dots** — 6px circles in current text color. The pulse is reserved for a live or synthetic signal and is disabled under reduced motion.

## Do's and Don'ts

### Do:
- **Do** alternate paper reading bands with graphite instrument bands so explanation and evidence stay distinct.
- **Do** use steel cobalt for exactly one job per region: connection, focus or primary action.
- **Do** keep amber for a pending human approval and label it as such.
- **Do** keep display tracking at or above -0.036em and body copy at 16px or larger.
- **Do** use Geist Mono only for identifiers, commands, timestamps and short labels.
- **Do** keep radii at 2–10px for controls, cards and records, with 8px controls.
- **Do** preserve authentic product previews, interactive demonstrations, technical vectors and meaningful motion where they communicate a real capability.
- **Do** verify both themes at 320–1920px with WCAG AA contrast, visible focus and reduced-motion support.

### Don't:
- **Don't** use glassmorphism, glow gradients, oversized rounded cards or decorative AI sparkle.
- **Don't** build chat-first layouts, purple gradients or anthropomorphic assistant treatments.
- **Don't** use scanlines, CRT green or hacker clichés as ornament.
- **Don't** ship generic dashboard templates, repetitive KPI grids, excessive information density or full application dashboards used indiscriminately as marketing illustration.
- **Don't** tint neutrals sage or green, or restyle status colors as brand accents.
- **Don't** turn every section into a card or repeat one card template across pages.
- **Don't** add scroll-triggered reveals, constant motion or permanent decorative animation.
- **Don't** set paragraphs in mono or push display tracking tighter than the floor.
