# Sentrune Homepage V2.1: Visual & Art-Direction Review

Reviewed baseline: `3b478f938d9c2e134880732dde5354f842f3ccc4` (`images/homepage/v2/`)
V2.1 captures: `images/homepage/v2.1/`

## 1. Summary of Measured Structural Changes (V2 -> V2.1)

| Metric | V2 (`3b478f9`) | V2.1 | Change |
| --- | --- | --- | --- |
| Total bordered boxes (`@1440px`) | 71 | 15 | -79% card/border clutter |
| Max nested border depth | 4 (`Architecture`), 3 (`GovernedLoop`) | 2 (`Hero`, `GovernedLoop`, `Architecture`) | Eliminated 3- and 4-level card-in-card nesting |
| Hero section height (`@1440px`) | 1020px (clipped below 960px fold) | 845px (full canvas visible at `y=846px`) | Fits cleanly inside a `1440x960` viewport |
| Hero CTA button alignment (`@1440px`) | Wrapped or tight under 3-line `<h1>` | Single row (`y=306px`) paired with 2-line `<h1>` | Balanced asymmetric header |
| Full-page height (`@1440px`) | 9233px | 7590px | -1643px (-18%) |
| Full-page height (`@768px`) | 12823px | 9930px | -2893px (-23%) |
| Full-page height (`@390px`) | 16636px | 13740px | -2896px (-17%) |
| Hero canvas edge-clutter density (`@1440px` dark / light) | 8.13 / 8.90 | 7.21 / 7.71 | Calmer above-the-fold focal hierarchy |

## 2. Concrete Visual Improvements Over V2

### Hero art direction (`hero-dark-1440.png`, `hero-light-1440.png`, `hero-dark-390.png`)
- **Single dominant focal point**: V2 placed 16 bordered sub-panels across three competing columns (`Observed evidence`, `AI investigation`, `Governed action`) directly beneath the headline. V2.1 consolidates `HeroInvestigationCanvas` into one asymmetric two-part composition where the amber-accented **AI inference** block (`Confidence 0.91 · Cites E-01..E-03`) grounded in one concise **Observed** signal row serves as the clear visual anchor, paired with a calm right-hand **Human authorization** gate rail.
- **Reduced initial technical density with accessible progressive disclosure**: Raw `journald` lines and individual read-only probe commands (`E-01`..`E-03`) are tucked behind a keyboard-operable `<details>` summary (`Inspect read-only probes & raw journald lines`), while a prominent action link (`Walk through all 4 stages`) leads to `#incident-experience`.
- **Above-the-fold completion**: At `1440x960` and `1920x960`, the entire hero headline, CTA pair, and product figure finish by `y=910px`/`921px`, revealing the top edge of the light-mode editorial section rather than cutting the workbench in half.

### Removal of adjacent workbench repetition (`home-dark-1440.png`, `incident-01..04-*.png`)
- **Spatial separation and tonal rhythm**: `EditorialPrinciples` (`tone="light"`) now sits between `HeroV2` and `IncidentShowcase`, breaking up the two dark product surfaces with a crisp gallery-paper band (`#f2f4ef` in dark mode, `#ffffff` in global light mode).
- **Distinct form factor**: `HeroInvestigationCanvas` remains the single full-chrome product window on the upper page. `IncidentJourney` was stripped of its outer window chrome and rebuilt as an open split-column walkthrough: a hairline 4-stage top tab bar (`01 Detect` through `04 Verify`), open editorial context on the left, and one stage-specific technical artifact on the right.
- **Complementary stage content**: Rather than repeating the hero summary verbatim, each stage surfaces distinct deeper evidence: correlated signal timing (`4 signals -> 1 incident`) in **Detect**, falsified causes (`Invalid nginx configuration`, `TLS certificate expiration`, `Filesystem exhaustion`) in **Investigate**, pre-flight policy checks plus an expandable HMAC grant preview in **Authorize**, and a 4-point `120s` recovery timeline plus delta table in **Verify**.

### Editorial & enterprise refinement (`EditorialPrinciples`, `GovernedLoop`, `OperatingPrinciples`)
- **Customer-value narrative without nested cards**: `EditorialPrinciples` replaces three mini-console cards (`7` boxes) with a zero-card `2x2` architectural hairline grid centered on the four customer-value pillars: *Understand failures faster*, *Reduce investigation guesswork*, *Retain control of production changes*, and *Verify outcomes using evidence*.
- **De-boxed `GovernedLoop`**: V2 wrapped seven inner step cards inside two zone cards inside an outer card (`14` boxes, nesting depth `3`). V2.1 uses open `border-t-2` tracks (`Automated · Read-only` in `info` blue and `Governed · Verified` in `ok` green) so the **Human approval gate** is the single elevated bordered node in the pipeline, paired below with `AuthorizationEnvelope`.
- **De-boxed `OperatingPrinciples`**: Replaced five bordered icon squares with a clean numbered monospace index rail (`01`..`05`) aligned to a sticky left heading column.

### Architecture topology (`architecture-dark-1440.png`, `architecture-light-1440.png`, `architecture-dark-390.png`)
- **Immediate Sentrune-vs-customer ownership clarity**: Nested box depth dropped from `4` to `2`. **Edge** is now an explicit titled architectural layer (`Go systemd agent`) inside **Customer Linux infrastructure** rather than tiny gray subtext repeated inside three host cards.
- **Endpoint-aligned trust-boundary connector**: On desktop (`1440px` and `1920px`), `Frontier` (`midY=228px`), the directional `Outbound TLS` wire (`midY=225px`), and `Edge` (`midY=230px`) align horizontally across the dashed firewall boundary so the arrow visibly connects `Edge -> Frontier`. On `390px` and `768px`, `Frontier` reorders to the bottom of `Sentrune services` directly above an upward directional SVG arrow emerging from `Edge`.

### Light/dark compatibility & `theme-color` fix (`footer-toggle-dark.png`, `footer-toggle-light.png`)
- Fixed a real browser `theme-color` bug: Next.js emits two media-scoped `<meta name="theme-color">` tags (`prefers-color-scheme: light` and `prefers-color-scheme: dark`). Updating only `document.querySelector('meta[name="theme-color"]')` left the second tag (`dark`) active whenever a user on a dark OS stored a `light` preference. `THEME_INIT_SCRIPT` and `ThemeToggle` now synchronize all `<meta name="theme-color">` tags on initial paint, live toggles, and App Router route transitions, aligned to `#0a0e0d` and `#f5f7f4`.

## 3. Honest Remaining Weaknesses & Tradeoffs

1. **Simulated UI vs. captured product raster**: Both `HeroInvestigationCanvas` and `IncidentJourney` are structured HTML/CSS product figures using synthetic incident data (`INC-2481`) rather than high-DPI screenshots of a shipped web console. While HTML figures stay crisp, accessible, and theme-adaptive at every width, enterprise buyers evaluating UI maturity eventually expect real product captures alongside schematic views once console UI stabilizes.
2. **Mobile vertical length (`13,740px` at `390px`)**: Although V2.1 removed nearly `2,900px` of mobile scroll compared to V2 (`16,636px`), seven substantive enterprise sections stacked into a single `390px` column still require a long vertical scroll. Collapsing secondary sections into accordions on mobile was avoided so content remains scannable and indexable without hidden traps, at the cost of total mobile height.
3. **`AuthorizationEnvelope` shares the `rmd-117 / nginx.service` scenario**: Because `AuthorizationEnvelope` is a shared component reused across `/how-it-works/` and `GovernedLoop` (per repository non-forking rules), readers who inspect Stage `03 Authorize` in `IncidentJourney` and then scroll into `GovernedLoop` encounter `rmd-117` a second time. Keeping one consistent incident thread (`INC-2481` -> `rmd-117`) aids narrative continuity, though varying the example service via optional props could further diversify mid-page reading in a future pass.
4. **Global light mode section contrast is subtler than dark mode**: In dark mode, the `EditorialPrinciples` paper band (`[data-tone="light"]`, `#f2f4ef`) creates dramatic contrast against `#0a0e0d`. In global light mode, `[data-tone="light"]` lifts to `#ffffff` between `#f5f7f4` (`--base`) and `#e8ede6` (`--base-raised`); the tonal shift is clean and legible, but inherently quieter than dark mode's dark-to-paper inversion.

## 4. Screenshot Index (`images/homepage/v2.1/`)

- Full page (dark): `home-dark-390.png`, `home-dark-768.png`, `home-dark-1440.png`, `home-dark-1920.png`
- Full page (light): `home-light-390.png`, `home-light-768.png`, `home-light-1440.png`, `home-light-1920.png`
- Hero close-ups: `hero-dark-1440.png`, `hero-light-1440.png`, `hero-dark-390.png`
- Investigation stages: `incident-01-detect-dark.png`, `incident-02-investigate-dark.png`, `incident-02-investigate-light.png`, `incident-03-authorize-dark.png`, `incident-04-verify-dark.png`
- Architecture: `architecture-dark-1440.png`, `architecture-light-1440.png`, `architecture-dark-390.png`
- Footer theme toggle: `footer-toggle-dark.png`, `footer-toggle-light.png`
