# Sentrune Design System

This is the implemented design system for the Sentrune marketing site. It
describes what exists in code, not an aspirational style guide. Tokens live in
`src/styles/tokens.css`; base styles and type utilities live in
`src/app/globals.css`.

## 1. Identity

**Positioning:** an AI infrastructure engineer for Linux servers that detects
failures, investigates probable causes with AI and helps teams execute approved,
evidence-grounded remediation with independent recovery verification.

**Visual direction:** premium technical editorial. Deep graphite surfaces,
restrained cyan-teal accent, Geist Sans display typography, Geist Mono
for evidence and infrastructure metadata. One light "paper" band is used to
separate observed facts, hypotheses and authorization. The Sentrune rune is the
only decorative brand motif.

**Quality references:** Linear (precision, type), Vercel (editorial hierarchy),
incident.io and Sentry (authentic operational storytelling). These are references,
not templates.

### Direction record: Editorial Technical (2026-12-11)

- **Concept:** a precisely typeset engineering field report: large evidence-led product
  demonstrations inside asymmetric editorial grids, hairline rules, one teal accent and
  technical metadata in Geist Mono.
- **Signature motifs:** the evidence-role vocabulary (observed, inferred, authorized,
  verified) reused as semantic metadata; the synthetic Manager console; the
  Manager/Frontier/Edge topology; the signed authorization envelope.
- **Rejected:** aurora/glass gradients, cyberpunk/3D scene-building, generic bento card
  collages and decorative network wallpaper. Each would obscure the evidence chain or
  fake product depth the marketing site does not have.
- **Mobile interpretation:** the console is deliberately cropped like a product surface
  (not reflowed into a fake mobile dashboard) and made inert below 1024px; editorial
  headline blocks break on sentence boundaries below 640px.

## 2. Colour tokens

Semantic tokens only. Components never use raw hex values.

### Dark (default)

| Token | Value | Use |
| --- | --- | --- |
| `--base` | `#0a0e0d` | Page background |
| `--base-raised` | `#0d1211` | Header/footer bands |
| `--panel` | `#111716` | Primary surfaces |
| `--panel-2` | `#161d1b` | Secondary surfaces / hover |
| `--panel-3` | `#1b2421` | Deep fills |
| `--line` | `rgb(233 243 240 / .08)` | Hairlines |
| `--line-strong` | `rgb(233 243 240 / .15)` | Controls, stronger dividers |
| `--ink` | `#eef4f1` | Primary text |
| `--ink-2` | `#a8b3b0` | Body / secondary text |
| `--ink-3` | `#7c8784` | Metadata (passes AA down to 9px) |
| `--accent` | `#5ce0c3` | Brand accent, focus, active |
| `--accent-ink` | `#05211b` | Text on accent |
| `--ok` | `#4ed49a` | Verified / healthy |
| `--warn` | `#eabf62` | Hypothesis / attention |
| `--crit` | `#f27961` | Failure / service down |
| `--info` | `#7fa8ff` | Observed facts |

### Light band (`[data-tone="light"]`)

`Section tone="light"` swaps the same semantic tokens to a paper palette
(`--base #f2f4ee`, `--panel #fbfcf8`, `--ink #101915`). The accent darkens to
`#0a6554`, warn to `#7d560a`, ok to `#0f6b46`, and muted text to `#5c6863` so
text passes AA on tinted panels, not just the page background.

**Rule:** brand accent is scarce. Status colours appear only on status. Do not
add random accent hues, gradient text or glow orbs.

## 3. Typography

- **Display/body:** Geist Sans (variable, official `geist` package,
  self-hosted through `next/font`). Use weight 480–600; no Inter stylistic sets.
- **Technical:** Geist Mono (variable), used for evidence, logs, identifiers,
  eyebrow labels and status dots. Never for long prose.

| Class | Size | Use |
| --- | --- | --- |
| `.type-hero` | `clamp(2rem, 5.8vw, 4.5rem)`, 0.99 line-height, -0.036em | Homepage `<h1>` |
| `.type-display` | `clamp(2.35rem, 4.2vw, 3.75rem)`, 1.02 line-height, -0.034em | Statement headings |
| `.type-page` | `clamp(2.5rem, 4.6vw, 4.25rem)`, 1.02 line-height, -0.034em | Page hero `<h1>` |
| `.type-section` | `clamp(2rem, 3.3vw, 3.05rem)`, 1.04 line-height, -0.028em | Section `<h2>` |
| `.type-subsection` | `clamp(1.3125rem, 1.85vw, 1.625rem)`, 1.18 line-height, -0.021em | Sub-sections, stage titles |
| `.type-card` | `1.0625rem` / 1.35 line-height, -0.014em | Card and row titles |
| `.type-index` | `clamp(2.25rem, 2.8vw, 2.625rem)`, tabular | Editorial indexes |
| `.lead` | `clamp(1.0625rem, 1.25vw, 1.1875rem)` / 1.62 | Section intros |
| `.copy` | `1rem` / 1.66 | Body copy |
| `.eyebrow` | mono, 11px, uppercase, 0.12em | Section labels |
| `.mono-label` | mono, 11px, uppercase, 0.12em | Field labels |
| `.technical` | mono, 12.5px | Technical snippets |

Geist's counters stay open, so display tracking floors at -0.036em; UI labels
use normal tracking. The mobile hero uses a deliberate `Approve` /
`production fixes.` break rather than a scaled-down desktop canvas.
Product-console sidebar text stays at 11px minimum on mobile.

Headings use `text-wrap: balance`; paragraphs use `text-pretty`. Numerals in
comparisons use `tabular-nums`.

## 4. Layout

- Content width: `--container: 1200px`.
- Gutters: `clamp(1.25rem, 4vw, 2rem)`.
- Section spacing: `clamp(4.5rem, 9vw, 8rem)`; tight variant
  `clamp(3rem, 6vw, 5rem)`.
- Header: 64px, sticky, `bg-base/95` + backdrop blur.
- Radii: 6px (chips), 9px (controls), 13px (panels), 18px (rare large panels).
- Shadows: one inset hairline + a single deep drop shadow, never stacked glows.
- Breakpoints follow Tailwind defaults; primary layouts switch at `lg` (1024px).

## 5. Component interfaces

| Component | File | Interface |
| --- | --- | --- |
| `Container` | `components/ui/Container.tsx` | `children`, `className`, `narrow` |
| `Section` | `components/ui/Section.tsx` | `id`, `tone: dark \| light`, `size`, `className` |
| `SectionHeading` | `components/ui/SectionHeading.tsx` | `eyebrow`, `title`, `description`, `id`, `align` |
| `PageHero` | `components/sections/PageHero.tsx` | `eyebrow`, `title`, `description`, `actions`, `aside`, `meta` |
| `Button` | `components/ui/Button.tsx` | link: `href`, `external`, `onClick`; action: `type`, `disabled`, `onClick`; `variant: primary \| secondary \| ghost`, `size` |
| `Badge` | `components/ui/Badge.tsx` | `tone: neutral \| accent \| ok \| warn \| crit \| info \| outline`, `dot` |
| `FinalCTA` | `components/sections/FinalCTA.tsx` | `eyebrow`, `title`, `description`, `secondaryHref`, `secondaryLabel` |
| `WorkflowStepper` | `components/product/WorkflowStepper.tsx` | no props; 7 client-side tabs driven by `content/workflow.ts` |
| `OrchestrationConsole` | `components/product/OrchestrationConsole.tsx` | `initialStage?: number`; interactive coordinator run |
| `IncidentConsole` | `components/product/IncidentConsole.tsx` | no props; synthetic incident figure |
| `ArchitectureDiagram` | `components/product/ArchitectureDiagram.tsx` | no props; full Manager/Frontier/Edge deployment topology |
| `ArchitectureMobileSummary` | `components/product/ArchitectureMobileSummary.tsx` | no props; compact SVG topology for below `lg` |
| `TrustBoundaryMark` | `components/product/TrustBoundaryMark.tsx` | no props; compact outbound-only trust-boundary SVG |
| `AuthorizationEnvelope` | `components/product/AuthorizationEnvelope.tsx` | `compact`; signed approval record |

All page heroes use `PageHero`. All section headings use `SectionHeading`. No
page re-implements the header, footer, button or section spacing.

### Page ownership (2026-12-12)

Four public pages, one job each. Do not copy a page's depth into another.

| Page | Job | Must not duplicate |
| --- | --- | --- |
| `/` | Identity, coordinator/specialist signature demo, incident outcome, governed loop, compact trust model | Full probe mechanics, full architecture spec, capability catalogue |
| `/product/` | Platform: coordinator plus specialist roster, critic/reviewer/verifier split, Manager/Frontier/Edge, boundaries, ownership | Ten-stage walkthrough, per-capability limits |
| `/how-it-works/` | Ten-stage operational workflow: delegate, investigate, critique, propose, review, authorize, execute, verify | Architecture component specs, capability inventory |
| `/features/` | Capability reference in four groups, including coordinator, specialists, critique, action review and connectivity | Narrative incident walkthrough, ownership model |

## 6. Motion

- Durations: 140ms fast interactions, 220ms state changes, 420ms hero entrance.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Only the hero uses a coordinated entrance (`animate-rise` + delays).
- Workflow steps and orchestration-console stages cross-fade with
  `animate-fade`; the console never autoplays.
- No scroll-triggered reveals, parallax, autoplay or `transition: all`.
- `prefers-reduced-motion` disables entrance, pulse, smooth scroll and transitions.

## 7. Truth, availability and product notes

Four evidence labels are used consistently:

- **Observed** (info/blue): probe output with a command and timestamp.
- **Inferred** (warn/amber): a model hypothesis with confidence and rejected
  alternatives.
- **Authorized** (accent/teal): a signed human decision for one action/window.
- **Verified** (ok/green): fresh evidence of recovery.

### Availability

- Marketing pages explain availability in prose, not a status matrix or a
  dashboard of badges.
- `src/config/capabilities.ts` holds concise public availability facts:
  pilot access is by invitation; guided onboarding is with the team; public
  signup, billing and standalone shared workers are not open; portable workers
  are planned.
- Do not publish phase identifiers, staging-acceptance milestones, rollout
  panels, capability-status chips or repeated prelaunch notices.
- Keep security and commercial limits truthful. A concise statement on Security,
  Pricing or Early Access is enough; do not repeat the same disclaimer in every
  section.

### Changelog

`/changelog/` and `src/content/changelog.ts` are the only public home for
product-change history.

- Categories: **New**, **Improved**, **Fixed**, **Preview**.
- Preview entries describe work exercised in a private environment. They are not
  releases and must never imply general availability.
- Dates record when a note was published; a preview note is not a release date.
- No internal phase identifiers, commit hashes, credentials, test accounts or
  private infrastructure details.
- Edit marketing pages only when a material capability, availability statement,
  pricing term or safety claim changes.

The changelog uses an editorial timeline: a mono date/category rail, generous
type and hairlines. It avoids colorful status badges and generic changelog
template styling.

Synthetic demo data is always visibly labelled. Real screenshots, if supplied
later, should replace the demo content without inheriting the "synthetic" label.

## 8. Accessibility

- WCAG AA text contrast in dark and light bands (verified with Lighthouse).
- Every interactive element has a visible `:focus-visible` outline.
- Mobile menu: labelled toggle, `aria-expanded`/`aria-controls`, Escape closes
  and returns focus, click-outside closes, links close the panel.
- Workflow tabs: roving tabindex, Arrow/Home/End support, `aria-live` stage
  announcement.
- FAQ uses native `<details>/<summary>`.
- Icons are `aria-hidden`; icon-only buttons have `aria-label`.
- No horizontal overflow at 390/768/1440/1920.

## 9. Measured QA (2026-12-05)

Static export served with production cache headers, Lighthouse mobile defaults
(throttled). Performance varies widely with concurrent local services; do not
treat a single run as a stable score.

- All eight public routes, including `/changelog/`: **100 accessibility, 100
  best practices, 100 SEO.**
- Observed performance range across the final build: 63–95; homepage repeated
  runs 67–94. Re-measure on an idle host before quoting performance.
- CLS 0.0; LCP ~2.5–2.8s in the representative home/changelog runs. TBT varied
  heavily under local contention.
- All routes built to `out/`; ESLint clean; TypeScript strict passes.
- Playwright: 36 page/width combinations; no overflow, broken internal links or
  content-page console errors; one `<h1>` per page. Keyboard menu/tabs, FAQ and
  reduced-motion validated.

Re-measure after meaningful visual or dependency changes; do not quote stale
numbers.

### Multi-page re-measure (2026-12-12)

Static export served with production cache headers, Lighthouse 13.

- Home, Product, How It Works, Features (desktop): 100 performance, 100
  accessibility, 100 best practices, 100 SEO.
- Home mobile: 91 then 79 performance across two runs (LCP 3.1s / 3.4s, TBT
  190ms / 510ms), accessibility/best practices/SEO 100. Report the measured
  range; mobile performance is host-load sensitive.
- Overflow 0 at 320/390/768/1024/1440/1920 in both themes on all four routes.

## 10. Brand foundation alignment (2026-12-11)

The shared contract is `BRAND.md` and `brand.tokens.json`. This document remains
the marketing implementation guide; the console keeps its own operational
contract. The two surfaces share principles and semantic roles, not React
components.

- **One brand accent:** Sentrune teal. Marketing uses only this accent. The
  console may expose Cobalt, Indigo and Graphite as personalization; they are
  not additional brand identities.
- **Evidence roles are stable:** observed (info), inferred (warn), authorized
  (accent), verified (ok), failed (crit), not observed (neutral). Status colour
  never follows a user-selected accent.
- **Deliberate exception:** the console keeps IBM Plex Sans/Mono and a denser
  type scale. Do not force marketing display sizes or editorial spacing onto
  operational tables, timelines or forms.
- **Synthetic product demonstrations remain labelled.** Keep
  "Illustrative example · synthetic data" and do not present demos as live
  telemetry.

## 11. Visual asset and tooling rules

- Prefer original static SVG and lightweight CSS over runtime animation
  libraries. The diagram components (`ArchitectureDiagram`,
  `ArchitectureMobileSummary`, `TrustBoundaryMark`, `IncidentJourney`,
  `AuthorizationEnvelope`) are the approved visual language; extend them rather
  than adding generic SaaS art.

### Visual asset inventory

| Asset | Type | Source | Reuse |
| --- | --- | --- | --- |
| `HeroV2` console | Synthetic HTML product UI | `components/sections/HeroV2.tsx` | Homepage hero; labelled illustrative, inert below 1024px |
| `OrchestrationConsole` | Interactive coordinator run | `components/product/OrchestrationConsole.tsx` | Homepage `#ai-team`; Product page (Route default) |
| `IncidentJourney` | Interactive evidence sequence | `components/product/IncidentJourney.tsx` | Homepage; How It Works investigation sequence |
| `ArchitectureDiagram` | Responsive topology | `components/product/ArchitectureDiagram.tsx` | Homepage, Product; stacks below `lg` |
| `ArchitectureMobileSummary` / `TrustBoundaryMark` | Compact SVG boundary | `components/product/*` | Tablet/mobile reuse on Product/Security |
| `AuthorizationEnvelope` | Signed approval record | `components/product/AuthorizationEnvelope.tsx` | Governed Loop; Security page |
| Evidence-role metadata | Text + semantic dot | `components/sections/EditorialPrinciples.tsx` | Any section explaining observed/inferred/authorized/verified |
| Sentrune rune | Brand SVG | `components/layout/Logo.tsx` | Header, footer, low-opacity CTA watermark |

All illustrations are static SVG/HTML with `aria-hidden` decoration or real
figure captions; none depend on raster images, WebGL or generated art.

- No scroll-reveal, parallax, autoplay, glow orbs, gradient text or decorative
  backgrounds. Motion remains CSS-first.
- Optional tools:
  - **Haikei:** static SVG generation only; no runtime dependency.
  - **React Bits:** at most one audited copy-paste effect if a concrete need
    exists, with a reduced-motion and screen-reader fallback.
  - **Magic UI:** reference only; never a second component system.
  - Do not install GSAP, Rive or Three.js. **Motion** is an optional pilot only
    for an interaction CSS and the product primitives cannot handle.
- **RC Frontend Skill** is the shared workflow reference for evidence gates.
  **Better Design** is used selectively for marketing art direction and layout
  audits; its mandatory interaction kit and mono/tracked-caps slop rules are
  waived as deliberate Sentrune choices.
