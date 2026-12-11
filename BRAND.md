# Sentrune brand foundation

This is the shared brand and design-principles contract for the public website
and the authenticated console. It describes the product truth and the roles both
surfaces share; it does not force identical layouts or information density.
Product-specific implementation lives in `DESIGN_SYSTEM.md` (marketing) and
`docs/design/SENTRUNE_DESIGN.md` (console).

## Product truth

Sentrune is an autonomous AI infrastructure engineer for applications, services
and infrastructure running on Linux. The product loop is:

**detect → evidence → investigate → propose → approve → execute → verify**

Autonomous investigation never authorizes execution. Every production change
remains human-approved. The control plane is **Manager**, the authenticated
outbound tunnel broker is **Frontier**, and the customer-owned Linux agent is
**Edge**.

Public copy is evergreen. Do not publish phase identifiers, internal
milestones, staging acceptance results, rollout dashboards, capability-status
matrices or repeated prelaunch notices. Availability is described in prose from
`src/config/capabilities.ts` and `src/config/commercial.ts`.

Never invent prices, launch dates, customer logos, testimonials, production
deployments, uptime/SLA commitments, certifications, automatic rollback or fully
unsupervised remediation.

## Visual identity

- **One brand accent:** Sentrune teal. Dark surfaces use `#5ce0c3`; light
  surfaces use `#0a6554`. Accent is scarce: links, selection, focus and one
  primary action.
- **One mark:** the Sentrune rune. Do not introduce another logo or decorative
  motif.
- **Status colours are independent of the accent.** They communicate evidence
  state and operational health, not brand personalization.
- **No generic SaaS decoration.** No random gradients, glow orbs, glass panels,
  floating blobs or ornamental animation.
- **Synthetic demonstrations stay labelled.** A model recommendation is never
  presented as authorization or live telemetry.

### Evidence vocabulary

| Role | Meaning | Marketing tone | Console tone |
| --- | --- | --- | --- |
| Observed | Probe output with a command and timestamp | info | info |
| Inferred | Model hypothesis with confidence and rejected alternatives | warn | warn |
| Authorized | Signed human decision for one action and window | accent | accent |
| Verified | Fresh evidence of recovery | ok | ok |
| Failed | Service failure, rejection or critical state | crit | danger |
| Not observed | Unavailable, skipped or executed-but-unverified | neutral | neutral |

The exact hex values are implementation details, not permission to change the
meaning. `brand.tokens.json` records the canonical role values; each product
must validate contrast on its own surfaces before adopting a value.

## Typography

- **Marketing:** Geist Sans for display, body and UI; Geist Mono for technical
  labels, evidence, identifiers and timestamps. Display tracking never tighter
  than -0.036em. The OFL notice is kept in `docs/licenses/geist-OFL.txt`.
- **Console:** IBM Plex Sans and IBM Plex Mono remain the operational type
  family. This is a deliberate density and legibility exception, not drift.
  Do not change it without a controlled side-by-side comparison covering dense
  tables, long identifiers, CJK fallback and 200% zoom.
- **Shared rule:** body text is never smaller than the control beside it;
  meaningful console text has an 11px floor; tabular numerals for aligned
  counts; monospace for commands, paths, logs and identifiers, never for long
  prose.

## Layout and density

- Marketing is editorial: one measured column hierarchy, generous section
  rhythm, large display type and product demonstrations.
- Console is operational: persistent navigation, data tables, incident
  timelines, evidence beside the decision and progressive disclosure.
- Both use a 4px spacing rhythm, bounded text measure, one H1 per page, visible
  focus and no horizontal overflow at 390/768/1024/1440/1920.
- Radius is a semantic ladder, not a single rule. Marketing uses 6/9/13/18px.
  Console uses 6/8/12px for common controls and panels, with a larger legacy
  ladder that should be reduced over time.

## Motion

- Marketing is CSS-first: one hero entrance, small state transitions and a
  status pulse. No scroll-reveal, parallax or autoplay.
- Console uses CSS transitions for state changes. Motion must clarify state,
  not decorate the page.
- Both respect `prefers-reduced-motion` and animate transform/opacity rather
  than layout.
- Do not add GSAP, Rive or Three.js. Motion for React is an optional pilot only
  for an interaction CSS and Base UI cannot handle adequately.

## Accessibility and performance

- Target WCAG 2.2 AA. Normal text at least 4.5:1; large text, focus indicators
  and meaningful graphics at least 3:1.
- Keyboard-operable menus, tabs, dialogs and drawers; labelled icon buttons;
  decorative icons hidden; visible `:focus-visible`.
- Respect reduced motion; announce asynchronous status once, not on every poll.
- Marketing budgets: static export, LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 under
  measured conditions; no new runtime dependency without a measured need.
- Console budgets: no new component framework; keep Base UI/Tailwind v4 intact;
  measure route bundle and INP before adding any runtime library.

## Accent presets

The console may keep Cobalt, Indigo and Graphite as **personalization**
options. They are not additional brand identities. Sentrune teal is the default
and the only accent used in marketing, sales material and product screenshots.
Status colours must remain fixed regardless of the selected accent.

## Deliberate exceptions

| Area | Marketing | Console |
| --- | --- | --- |
| Type family | Geist Sans + Geist Mono | IBM Plex Sans + IBM Plex Mono |
| Default theme | Dark editorial with a paper light band | System preference, full light/dark |
| Density | Generous editorial rhythm | Dense operational controls |
| Radius | 6/9/13/18px | 6/8/12px common; larger legacy ladder to reduce |
| Demo data | Synthetic, visibly labelled | Synthetic fixtures in tests; live data in product |

Do not force these differences into one visual system. Share principles, roles
and tokens where practical; keep React components in their own applications.

## Tooling decisions

- **RC Frontend Skill** is the shared workflow reference for console design
  governance and evidence gates.
- **Better Design** is used selectively for marketing art direction, layout
  geometry and contrast audits. Its mandatory interaction kit and its
  mono/tracked-caps “slop” rules are waived as deliberate Sentrune choices.
- **WebdesignSkills** is reference material only; prefer upstream
  `MengTo/Skills` where useful.
- **React Bits** may contribute at most one audited copy-paste effect if a
  concrete need exists. **Magic UI** is reference only and must not become a
  second component system.
- **Haikei** may generate a one-off static SVG asset. It is not a runtime
  dependency.
- Do not install overlapping animation or UI libraries.
