---
name: Sentrune
description: Service Anatomy for the Autonomous AI Infrastructure Engineer, in the approved Petrol & Copper palette.
colors:
  surface-canvas: '#f7f9f6'
  surface-raised: '#e6efee'
  surface-band: '#d2e8e7'
  surface-hover: '#bfdfdb'
  text-primary: '#102f37'
  text-secondary: '#405d62'
  border-subtle: '#a2bfc0'
  border-control: '#49767e'
  brand-accent: '#005b6b'
  brand-on-accent: '#fffdf9'
  brand-action: '#9a4522'
  brand-action-hover: '#803715'
  brand-action-active: '#6d2e13'
  brand-on-action: '#fff9f3'
  focus-ring: '#005b6b'
  selection-bg: '#005b6b'
  selection-ink: '#fffdf9'
  diagram-rest: '#196e7d'
  diagram-selected: '#9a4522'
  diagram-emphasis: '#196e7d'
  diagram-label: '#05586a'
  diagram-flow: '#05586a'
  status-healthy: '#006342'
  status-healthy-surface: '#e6f4ed'
  status-failed: '#ad231f'
  status-failed-surface: '#fff0ee'
  status-warning: '#92430b'
  status-warning-surface: '#fff1e6'
  status-pending: '#705600'
  status-pending-surface: '#fbf4ce'
  status-unknown: '#52616d'
  status-unknown-surface: '#edf0f2'
  status-info: '#245b91'
  status-info-surface: '#eaf2fa'
typography:
  display:
    fontFamily: Geist, sans-serif
    fontSize: clamp(54px, 5.6vw, 96px)
    fontWeight: 510
    lineHeight: 1.015
    letterSpacing: -0.035em
  headline:
    fontFamily: Geist, sans-serif
    fontSize: clamp(37px, 3.85vw, 66px)
    fontWeight: 510
    lineHeight: 1.06
    letterSpacing: -0.035em
  title:
    fontFamily: Geist, sans-serif
    fontSize: clamp(23px, 1.96vw, 32px)
    fontWeight: 510
    lineHeight: 1.06
    letterSpacing: -0.035em
  lead:
    fontFamily: Geist, sans-serif
    fontSize: clamp(17px, 1.34vw, 22px)
    fontWeight: 400
    lineHeight: 1.52
  body:
    fontFamily: Geist, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: Geist Mono, monospace
    fontSize: 14px
    fontWeight: 450
    lineHeight: 1.45
  record:
    fontFamily: Geist Mono, monospace
    fontSize: 1.72cqw
    fontWeight: 500
    lineHeight: 1
  brand:
    fontFamily: Geist, sans-serif
    fontSize: 26px
    fontWeight: 625
    lineHeight: 1
    letterSpacing: -0.035em
rounded:
  action: 4px
  layer: 6px
  thread: 12px
  replay: 40px
  circle: 100%
spacing:
  space: clamp(64px, 7.4vw, 122px)
  icon-gap: 8px
  row-gap: 12px
  action-gap: 16px
  exchange: 24px
  stack: 32px
components:
  brand:
    typography: '{typography.brand}'
    textColor: '{colors.text-primary}'
  button-primary:
    backgroundColor: '{colors.brand-action}'
    textColor: '{colors.brand-on-action}'
    rounded: '{rounded.action}'
    padding: 10px 23px
  button-primary-hover:
    backgroundColor: '{colors.brand-action-hover}'
  button-primary-active:
    backgroundColor: '{colors.brand-action-active}'
  button-primary-disabled:
    backgroundColor: '{colors.status-unknown-surface}'
    textColor: '{colors.status-unknown}'
  button-header:
    textColor: '{colors.brand-accent}'
    rounded: '{rounded.action}'
    padding: 8px 17px
  button-header-hover:
    backgroundColor: '{colors.surface-hover}'
  inline-link:
    textColor: '{colors.brand-accent}'
  service-record:
    textColor: '{colors.diagram-rest}'
    typography: '{typography.record}'
  service-record-selected:
    textColor: '{colors.diagram-selected}'
  history-range:
    width: 100%
    height: 100%
  replay:
    rounded: '{rounded.replay}'
    padding: 0 15px
  relay-stop:
    backgroundColor: '{colors.surface-band}'
    padding: 10px clamp(7px, 0.9vw, 16px)
  evidence:
    textColor: '{colors.brand-accent}'
    rounded: '{rounded.action}'
    padding: 3px 7px
  approval:
    textColor: '{colors.status-pending}'
  architecture-step:
    textColor: '{colors.brand-accent}'
    rounded: '{rounded.circle}'
    size: 46px
---

# Design System: Sentrune

## Overview

**Creative North Star: "Service Anatomy"**

An on-call engineer can have a reachable Linux host and a failing application. Sentrune makes that distinction visible. Open brackets hold the host, service, port and HTTP readings along a rising line. Selecting one reveals what the check actually tells us.

The same evidence takes different forms as the question changes. Bars show when a check failed. Branching lines show which specialists examined it. A proposal and its human review sit side by side so a platform lead can see exactly what the team would authorize.

**Key Characteristics:**

- Open records with repeated strokes, precise brackets and readable identifiers.
- Broad fields of mineral paper and deep petrol separated by thin rules.
- A visible distinction between observations, proposals, human decisions and recovery checks.

## Colors

**Petrol & Copper** pairs pale mineral reading surfaces with deep petrol fields, copper actions and a separate operational state palette. `src/styles/colors.css` is the color source of truth, imported by `src/app/globals.css`; the YAML records its default light role values. Theme and profile overrides below describe how those same roles resolve. Typography, composition and interaction remain the approved Service Anatomy, Time Study and Relay system.

### Primary

- **Petrol** is the light-theme brand accent (`--brand-accent`): links, rune, focus, text selection and small interface emphasis. It is an identity cue, never a health signal.
- **Copper** is the primary action (`--brand-action`), with separate hover, active and on-action values. Dark fields use light copper for both the brand accent and action, while diagram labels remain pale petrol. Keep copper concentrated on meaningful actions and selected records.

| Brand and interaction role | Light marketing | Dark / `.ink-field` | Neutral dark override |
| --- | --- | --- | --- |
| `--brand-accent` | `#005b6b` | `#ffbc8c` | `#9edbe1` |
| `--brand-on-accent` | `#fffdf9` | `#132b31` | `#10282d` |
| `--brand-action` | `#9a4522` | `#ffbc8c` | Inherit dark |
| `--brand-action-hover` | `#803715` | `#ffd0ad` | Inherit dark |
| `--brand-action-active` | `#6d2e13` | `#f6a36a` | Inherit dark |
| `--brand-on-action` | `#fff9f3` | `#152d30` | Inherit dark |
| `--focus-ring` | `#005b6b` | `#ffbc8c` | Inherit dark |
| `--selection-bg` | `#005b6b` | `#ffbc8c` | Inherit dark |
| `--selection-ink` | `#fffdf9` | `#152d30` | Inherit dark |

Neutral light contexts inherit the light brand and interaction roles. The neutral dark accent override changes identity/link color; action, focus and selection remain the dark copper roles. Text entry uses `--brand-accent` for its caret; scrollbars use `--border-control` over `--surface-canvas`.

### Secondary

Diagram colors express selection, emphasis and routing, independently of the measured state. Resting brackets use `--diagram-rest`, the selected record uses `--diagram-selected`, and flows use `--diagram-flow`. A selected failed check keeps its failed marker and label.

| Diagram role | Light | Dark / `.ink-field` |
| --- | --- | --- |
| `--diagram-rest` | `#196e7d` | `#9ee1e5` |
| `--diagram-selected` | `#9a4522` | `#ffbc8c` |
| `--diagram-emphasis` | `#196e7d` | `#87d1dc` |
| `--diagram-label` | `#05586a` | `#9de3ee` |
| `--diagram-flow` | `#05586a` | `#9de3ee` |

Operational state tokens are shared across marketing and the neutral profiles. Use each foreground with its corresponding `--status-…-surface` for a tinted badge or callout; use the foreground directly for concise state text or icons on the enclosing surface.

| State / role | Light foreground / surface | Dark foreground / surface | Icon and visible label |
| --- | --- | --- | --- |
| Healthy / `--status-healthy` | `#006342` / `#e6f4ed` | `#74edb0` / `#123b30` | Check or circled check; “Healthy”, a concrete passed reading, or “Recovery verified” after independent checks. |
| Failed / `--status-failed` | `#ad231f` / `#fff0ee` | `#ffacaa` / `#482b30` | Cross or circled cross; “Failed”, “Inactive”, or the failed reading. |
| Warning / `--status-warning` | `#92430b` / `#fff1e6` | `#ffb16b` / `#453322` | Warning triangle; “Warning” plus the condition that needs attention. |
| Pending human approval / `--status-pending` | `#705600` / `#fbf4ce` | `#ffdc75` / `#403b24` | Open circle for an outstanding vote; square at the relay handoff; “Awaiting approval” or “Human review”. |
| Unknown / `--status-unknown` | `#52616d` / `#edf0f2` | `#bac4ce` / `#29323a` | Dash, open circle or question mark with “Unknown”, “Not checked”, “Skipped”, or “Verification pending”, according to the evidence. |
| Info / `--status-info` | `#245b91` / `#eaf2fa` | `#9bc8f3` / `#21394d` | Circled information mark; “Info” or a precise factual annotation. |

Warning is orange, pending approval is gold, and unknown is slate. Keep their labels explicit even where the warm hues sit near the copper brand. Color never carries state alone: pair it with a visible word, icon, shape, bracket or patterned region. Decorative SVGs are `aria-hidden`; an icon-only control needs an accessible action name. Do not replace unknown evidence with a green state.

**The Brand and State Rule.** Brand, action, selection and diagram roles describe the interface. Only state roles describe an observation or decision result. The compatibility alias `--green` always resolves to `--brand-accent`; it never means healthy. Use `--status-healthy` or its `--ok` alias for a passed check.

**The Human Review Rule.** Keep the final specialist handoff visibly distinct with a pending-gold marker and the words “Human review”. Show each pending approval as an open circle and each recorded approval as a check with an explicit “Approved” label. That check records a human decision; it does not claim the service recovered.

**The Verification Rule.** “Executed” and “Verified” are separate states. A successful command may be reported as executed while recovery remains unknown. Show “Recovery verified” only after independent checks pass; a failed check retains the failed state and leaves the incident open for review.

### Neutral

Use the surface, text and border roles rather than fixed palette names. `html.dark` switches the page theme. `.ink-field` intentionally stays dark in both themes for the header, opening and approval review. It has its own dark-theme surface overrides; it is not a general theme switch.

| Surface / text role | Light marketing | Dark marketing | Light `.ink-field` | Dark `.ink-field` |
| --- | --- | --- | --- | --- |
| `--surface-canvas` | `#f7f9f6` | `#081e24` | `#003d47` | `#062e36` |
| `--surface-raised` | `#e6efee` | `#102c32` | `#094953` | `#0d3841` |
| `--surface-band` | `#d2e8e7` | `#103942` | `#11525a` | `#154852` |
| `--surface-hover` | `#bfdfdb` | `#1b434a` | `#175762` | `#175762` |
| `--text-primary` | `#102f37` | `#fff9ec` | `#fff9ec` | `#fff9ec` |
| `--text-secondary` | `#405d62` | `#c8e2e1` | `#c8e2e1` | `#c8e2e1` |
| `--border-subtle` | `#a2bfc0` | `#385760` | `#43717a` | `#43717a` |
| `--border-control` | `#49767e` | `#90bfbe` | `#90bfbe` | `#90bfbe` |

The approval field (`#approval.ink-field`) uses `#092930` for `--surface-canvas` in both themes, overriding the general ink-field canvas. Other roles follow the ink-field column for the selected theme.

The neutral profile is opt-in through `data-color-context="docs"` or `data-color-context="console"`. These selectors provide a portable palette for dense reading or operational surfaces; they do not imply a documentation site or customer console has been implemented. Apply the context on a surface root and let roles inherit. Keep neutral contexts separate from `.ink-field` marketing bands so the intended profile is unambiguous.

| Neutral profile role | Light docs / console | Dark docs / console |
| --- | --- | --- |
| `--surface-canvas` | `#fafbfc` | `#11191d` |
| `--surface-raised` | `#f0f3f5` | `#192329` |
| `--surface-band` | `#e7ecef` | `#223039` |
| `--surface-hover` | `#dce5e9` | `#2d3c45` |
| `--text-primary` | `#1c2b32` | `#eef3f5` |
| `--text-secondary` | `#4d5c65` | `#bdc7ce` |
| `--border-subtle` | `#b8c4cc` | `#485963` |
| `--border-control` | `#657b89` | `#8fa4b0` |

For docs and operational interfaces, favor neutral canvas and raised surfaces, ordinary text and thin dividers. Reserve Petrol/Copper for identity, the primary action, focus and selection. Use operational color on a state label, icon or bounded callout instead of flooding whole tables or pages. Preserve the same six state meanings in either profile.

Compatibility aliases preserve the approved composition. New consumers should use the role tokens directly; aliases are not additional palette values.

| Existing alias | Role token |
| --- | --- |
| `--paper`, `--forest` | `--surface-canvas` |
| `--sky`, `--deep` | `--surface-raised` |
| `--band` | `--surface-band` |
| `--low`, `--bark` | `--surface-hover` |
| `--ink`, `--chalk` | `--text-primary` |
| `--muted`, `--sage` | `--text-secondary` |
| `--rule`, `--seam` | `--border-subtle` |
| `--wire` | `--border-control` |
| `--green`, `--on` | `--brand-accent`, `--brand-on-accent` respectively |
| `--action`, `--button-ink` | `--brand-action`, `--brand-on-action` respectively |
| `--active`, `--fern`, `--mint` | `--diagram-emphasis`, `--diagram-rest`, `--diagram-selected` respectively |
| `--surface-accent` | `--diagram-label` |
| `--ok` | `--status-healthy` |
| `--fail`, `--error` | `--status-failed` |
| `--warn` | `--status-warning` |
| `--amber`, `--caution` | `--status-pending` |
| `--unknown` | `--status-unknown` |
| `--info` | `--status-info` |

## Typography

Geist Sans carries the wordmark, headings, explanations and controls. Geist Mono identifies the exact host, target, time or reading under discussion. Both resolve through the global font variables with generic sans-serif and monospace fallbacks.

### Hierarchy

- **Display, headline and title** share balanced wrapping, weight 510 and tight tracking. Each size scales independently. At 600px and below the display switches to `clamp(32px, 9.25vw, 53px)` with a 1.05 line height.
- **Lead and body** leave room for a technical explanation. Most split leads stop at 47ch. The centered opening paragraph allows 72ch and uses 18–24px type, dropping to 16px at 600px.
- **Code and record** separate fixed-size references from the responsive diagram. Record labels grow to 4.1cqw in the compact composition. Keep accompanying explanations in plain language.

## Layout

The shared wrapper spans 89% up to 1440px and 90% at 700px or less. The header is 78px tall and becomes a 70px menu bar at 1110px. Section padding follows the fluid space token. The history plot and specialist relay have their own spacing to accommodate the illustrations.

The service tree, conversation and architecture use a 0.84fr / 1.16fr split. The review uses equal columns. Gaps narrow from 10% to 6% at 1050px. At 880px these compositions stack within 660px, usually with 32px between parts.

Recompose diagrams at their own limits. At 900px the four records climb a stepped stack within 620px. At 880px the relay changes to a portrait drawing with two parallel specialists. At 800px the history controls take two rows. At 520px the five events form rows of three and two.

## Elevation & Depth

Open strokes create depth. Each record uses 17 fading bracket outlines and a stronger front edge, skewed by −13°. Hover or selection lifts the record by 1.1cqw. The selected identifier also carries an underline.

**Shadow vocabulary** is limited to inset spacing around selected dots. The failure control uses a 3px canvas inset and symptom selectors use a 2px band inset, both resolved through their surface roles. Rules and surface changes separate the larger regions.

## Shapes

Keep the angular Sentrune rune with its bevel joins and square terminals. Use fine 1px dividers, 4px corners for actions and evidence, 6px for check selectors and 12px for the conversation frame. The question bubble tightens its lower right corner to 2px. Round playback and numbered controls distinguish them from links.

## Components

- **Navigation and actions.** Pair the 27 × 30px rune with the wordmark. A filled copper action has a 48px minimum height and the header outline starts at 42px. Filled actions use their dedicated hover and active tokens; disabled controls use unknown foreground and surface roles with a non-interactive cursor. Hover moves the arrow 3px. Inline links add an underline. Escape closes the compact menu and restores focus to its trigger.
- **Service records and discovery.** The diagram and its caption select the same check. A simulated failure leaves the host reachable. Discovery connects service rows to the host with fine wires and rotates the selected chevron while revealing coverage.
- **Time Study / history.** A native range spans the plot. Pair the cursor with a time, target and reading. The failure interval has both a bracket and a label. Playback, check selectors and event buttons provide additional ways to inspect the example.
- **Specialist relay.** Branch into two investigations, reunite at the investigator, then show the critic and human review. Selecting a stage underlines its title, dims unrelated paths and updates the explanation.
- **AI Engineer.** Place a scoped question above an answer with small outlined evidence references. The example offers preset prompts. Keep the prompt controls distinct from the cited readings.
- **Approval review.** Keep the exact proposal visible as the simulated decision advances. In this example two admins must approve. Decline, execution, healthy recovery and recovery needing review have distinct outcomes.
- **Architecture.** Connect 46px numbered controls with a vertical line. Selection fills the circle and updates the explanation of the outbound path through Edge, Frontier and Manager.

Keyboard focus uses a 3px `--focus-ring` outline with 4px clearance, resolving to petrol on light surfaces and copper on dark fields. The history plot draws a 2px outline around the whole plot when its range receives focus. Reduced motion removes CSS animation, transitions and smooth scrolling. Replay then advances by milestone and the signal pause control disappears.

## Do's and Don'ts

### Product demonstration conventions

- Keep the three customer jobs visible: continuous awareness, everyday resource-aware questions, and governed investigation through recovery.
- Educational chapters are local tours, not Console navigation. Editable example questions must state when their reply is fixed. Session context lists mentioned resources and references; a conceptual measurement explanation is labelled separately.
- Setup, stored samples and fresh health observations are distinct. Approval, execution and recovery share one synthetic run; chapter changes preserve its progress and Reset clears it explicitly.
- Evidence actions and mobile stage selections reveal their answer and provide a keyboard return. Headers and technical labels reflow under enlarged text without hiding meaningful controls.
- Documentation uses task prerequisites, customer/team handoffs, observable completion and stop conditions. Search retains its query and links to the matched section.

Compact operational labels retain the existing 11–15px steps; supporting interface headings use 18–24px where established by the approved composition. These are contextual UI sizes alongside the headline/body ramp above. Two-pixel radii are reserved for small disclosure and data controls. The existing translucent dark console shadow is an elevation treatment, not another brand or status color. Do not rewrite the approved type scale or palette to satisfy a detector's advisory alone.

### Do:

- **Do** keep the Sentrune rune and Geist wordmark together.
- **Do** label the demonstration “Illustrative example · synthetic data”.
- **Do** pair changing readings with a text explanation and a keyboard-operable control.
- **Do** use the role tokens for the current theme and surface; keep brand emphasis separate from operational state.

### Don't:

- **Don't** use a successful restart as proof that the endpoint recovered.
- **Don't** let a specialist recommendation stand in for human approval.
- **Don't** use warning orange, pending gold or unknown slate interchangeably, or use `--green` to indicate health.
- **Don't** shrink the wide relay into a phone viewport. Switch to its portrait drawing at 880px.

## Four surfaces, one identity

Product visual recovery, Checkpoint A. This guidance extends the approved Service Anatomy, Petrol & Copper and Geist direction. It does not replace the palette, canonical composition or product qualification rules above.

**Marketing illustrations** explain software relationships through authored depth, precise labels and purposeful state changes. Use the brand's dimensional material to make infrastructure layers recognizable. Keep that material visible when a reading is unavailable or unchecked. Put the operational verdict in a labelled state and icon; an unknown result does not make the entire figure inactive or unfinished.

**Marketing product demonstrations** curate one customer task at a time. Lead with the question, answer, supporting observations and useful follow-up. Show raw arguments, returned payloads and conceptual measurement notes on request. Label synthetic data and fixed replies. The tour's chapter navigation and evidence summaries are explanatory marketing presentations, not screenshots or invented Console controls.

**Actual application interfaces** establish the meaning of messages, resource mentions, tools, Session context and authorization. Session context concerns referenced objects and knowledge references, not a measurement dashboard. Authentic semantics do not require reproducing every application control, current layout defect or administrative surface in a marketing demonstration.

**Documentation** owns comprehensive prerequisites, procedures, configuration, qualification, limitations and troubleshooting. Marketing must retain visible material boundaries and useful documentation handoffs without reproducing a guide inside each demonstration.

### Product surface hierarchy

The surrounding marketing field retains Petrol & Copper. Within the opt-in console color context, the application canvas and conversation use the established neutral surface roles. Raised chrome, quiet dividers and locally disclosed context establish hierarchy. Copper marks the primary example action; petrol-derived emphasis marks selected navigation and referenced evidence. Healthy, failed, warning, pending and unknown meanings remain independent.

The Product demonstration retains its application navigation, workspace chrome and context rail. Inside that frame, the conversation has one reading column. Its user question is right-aligned with resource mentions, the AI Engineer response is left-aligned, and evidence follows the answer. Session context occupies the existing right rail on desktop and opens locally from the conversation header on mobile. Technical explanations open locally and return focus to the requesting control. Mobile uses readable message text, local disclosure and a compact resource-aware composer. It does not squeeze a permanent three-column Console into a phone.
