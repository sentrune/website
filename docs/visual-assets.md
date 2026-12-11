# Sentrune visual asset library

Reusable marketing visuals. All product data is synthetic and visibly labelled;
no customer screenshots, credentials or live telemetry are used.

## Provenance and limits

- **Live application screenshots:** not captured. The OpsKeeper console needs the
  Manager API and an authenticated session; the marketing console is a faithful,
  labelled recreation of its incident view, not a screenshot.
- **AI-generated imagery:** none. No generated image is used for application UI,
  dashboards, logs or product controls. The homepage visuals below are hand-authored.
- **Fonts:** Geist Sans and Geist Mono, official `geist` package, SIL OFL 1.1
  (`docs/licenses/geist-OFL.txt`), self-hosted through `next/font`.

## Assets

### Manager incident console

- **Purpose:** show the real shape of a Manager incident: correlated signals,
  read-only evidence, a probable cause, and a remediation awaiting approval.
- **Source type:** hand-authored React recreation of the product UI (synthetic data).
- **Source file:** `src/components/sections/HeroV2.tsx` + `src/content/hero-incident.ts`.
- **Reuse:** homepage hero; a compact version could serve Product or How It Works.
- **Theme:** uses `--console-*` tokens; verified dark and light.
- **Responsive:** desktop interactive; below 1024px deliberately cropped like a
  product surface (Linear-style) and made inert, with visible synthetic-data labels.
- **Accessibility:** `figure` label + `sr-only` description, visible figcaption,
  keyboard-operable inner tabs, labelled controls.

### Coordinated investigation console

- **Purpose:** show a coordinator classifying an incident, dispatching three of
  six read-only specialists, collecting cited evidence, passing a
  critical-severity diagnosis through a critic and synthesizing one finding.
- **Source type:** hand-authored React product UI over synthetic fixtures.
- **Source file:** `src/components/product/OrchestrationConsole.tsx` +
  `src/content/ai-team.ts`.
- **Reuse:** homepage `#ai-team`; Product page (opens on the Route stage).
- **Theme:** console tokens; verified dark and light.
- **Responsive:** five-stage filmstrip (two columns below `sm`) above a
  single-column panel; no horizontal overflow at 390.
- **Accessibility:** labelled `figure` with `sr-only` description and visible
  caption; roving-tab tablist with Arrow/Home/End, `aria-live` stage
  announcement, no autoplay.
- **Accuracy:** the roster mirrors the read-only specialist personas; the critic
  is shown as critical-severity only; reviewer and verifier are deliberately
  kept out of the investigation console because they govern later gates.

### Incident journey (four-stage case file)

- **Purpose:** walk one incident from detection to verified recovery with real
  evidence, a signed human gate and post-action health checks.
- **Source type:** hand-authored React + synthetic fixture data.
- **Source file:** `src/components/product/IncidentJourney.tsx`,
  `src/content/incident-v2.ts`.
- **Reuse:** homepage `#incident-experience`; How It Works investigation sequence.
- **Theme:** console tokens; verified dark and light.
- **Responsive:** stage tabs 2 columns on mobile, 4 on desktop; narrative stacks
  above the console below `lg`.
- **Accessibility:** roving-tab tablist with arrow/Home/End keys, `aria-selected`,
  live stage announcement, auto-advance disabled under reduced motion and on hover/focus.

### Deployment topology

- **Purpose:** Manager / Frontier / Edge with the customer-owned trust boundary
  and outbound-only tunnel.
- **Source type:** hand-authored HTML + inline SVG wires (no images).
- **Source file:** `src/components/product/ArchitectureDiagram.tsx`.
- **Reuse:** homepage Architecture, Product page (already reused).
- **Theme:** `--console-*` and `--viz-*`; dark and light.
- **Responsive:** three-domain desktop layout; stacked order with an upward
  tunnel bridge below `lg`.
- **Accessibility:** `<figure>` + labelled title + caption; decorative SVG wires
  are `aria-hidden`; text carries the meaning.

### Authorization envelope

- **Purpose:** show the scope of one signed human approval (proposal, action,
  target, window, approver, separation rule).
- **Source type:** hand-authored React table.
- **Source file:** `src/components/product/AuthorizationEnvelope.tsx`.
- **Reuse:** homepage Governed Loop; How It Works; Security model.
- **Theme:** console tokens; dark and light.
- **Responsive:** fluid table; values wrap rather than overflow.
- **Accessibility:** definition list; status badge; no interactive controls.

### Evidence-role glyphs

- **Purpose:** four monoline symbols for Observed, Inferred, Authorized, Verified.
- **Source type:** original inline SVG.
- **Source file:** `src/components/product/EvidenceGlyphs.tsx`.
- **Reuse:** Why Sentrune ledger; feature lists; evidence legends in Product/Security.
- **Theme:** inherits `currentColor` from the semantic role token.
- **Responsive:** `size-4`/`size-5`; scales without detail loss.
- **Accessibility:** `aria-hidden` inside a text-labelled row; never the sole carrier
  of meaning.

### Approval-boundary mark

- **Purpose:** one picture of the read-only investigation → signed human gate →
  authorized execution boundary.
- **Source type:** original inline SVG.
- **Source file:** `src/components/product/ApprovalBoundary.tsx`.
- **Reuse:** Governed Loop; Security model; How It Works approval step.
- **Theme:** teal/ok accents drawn from tokens; verified on light and dark panels.
- **Responsive:** fluid `viewBox`; capped at 15rem in the gate band.
- **Accessibility:** decorative (`aria-hidden`); the adjacent heading and prose
  state the same rule.

### Sentrune rune watermark

- **Purpose:** quiet brand closure in the final CTA.
- **Source type:** existing brand mark (`src/components/layout/Logo.tsx`).
- **Reuse:** final CTA and other closing bands at low opacity.
- **Theme:** inherits `currentColor`.
- **Accessibility:** `pointer-events-none`, decorative, excluded from the reading order.
