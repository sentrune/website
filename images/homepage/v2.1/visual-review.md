# Sentrune Homepage V2.1 / V2.2: Visual, Content & Engineering Review

Reviewed V2 baseline: `3b478f938d9c2e134880732dde5354f842f3ccc4` (`images/homepage/v2/`)
Reviewed V2.1 baseline: `05f186c9938bc715dd10f20c3e8fe03e099d5ef4`
Current captures (`images/homepage/v2.1/`): clean regenerated captures from V2.2 polish pass

## 1. V2.2 Acceptance Matrix (Honest PASS / FAIL Findings)

| Check | Status | Evidence & Notes |
| --- | --- | --- |
| 1. `Request early access` usable deployed destination + env verification | **PASS (with pre-publish env requirement)** | Every `Request early access` button resolves to `/early-access/` (`200 OK`), whose hero CTA scrolls cleanly to `#request-pilot` (`secTop=176px` vs `65px` header) and exposes a real contact action: `mailto:` when `NEXT_PUBLIC_CONTACT_EMAIL` is set, `NEXT_PUBLIC_CONTACT_URL` when configured, or Sentrune's real public GitHub issue tracker (`https://github.com/sentrune/website/issues/new?title=Pilot+evaluation+inquiry`) with an explicit public-visibility warning when neither env var is set. Zero fake lead forms (`<form>` count = `0`). `Button` now renders native `<a>` for `mailto:` and `#` targets. Note: `NEXT_PUBLIC_SITE_URL` intentionally defaults to `https://sentrune.example` until an official Sentrune domain is established (also auto-reads `CF_PAGES_URL` when present); set `NEXT_PUBLIC_SITE_URL` before public indexing. |
| 2. Hero authorization rail `nginx.service` wrapping (desktop + mobile) | **PASS** | Removed `break-all` in `HeroInvestigationCanvas.tsx` (as well as `IncidentJourney.tsx` and `AuthorizationEnvelope.tsx`) and replaced with flex baseline wrapping + `whitespace-nowrap` on `nginx.service`. Verified `nginxLineCount === 1` and `0px` horizontal overflow across `360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px` in both dark and light modes. |
| 3. Synthetic investigation evidence consistency (`src/content/incident-v2.ts`) | **PASS** | Added `E-04` (`ss -tlnp sport = :443` -> unbound) to `heroObservedProbes` so the hero badge (`Cites E-01..E-04`) substantiates its "port 443 is now unbound" conclusion. Expanded `investigateProbes` to 6 allowlisted read-only probes by adding `E-05` (`openssl x509 -enddate -noout -in /etc/nginx/tls/server.crt`) and `E-06` (`df -Ph / /var/log`) so falsified causes cite matching evidence (`E-03` syntax, `E-05` TLS expiry, `E-06` disk space) instead of misattributing them to `E-02` (`journalctl`). Aligned grant expiry (`14:34-14:39 UTC`) and verification timestamps (`14:34:16Z` -> `14:36:14Z`) with `recoveredAt: 14:36:14 UTC`. |
| 4. Architecture capture `Skip to content` / sticky header investigation | **PASS** | Root-cause investigation disproved a `.skip-link` leak in `architecture-*.png` (the teal pixels at `y=104..136px` were the `INFRASTRUCTURE ARCHITECTURE` eyebrow, while `.skip-link` was off-screen). However, two real issues were found and fixed: (a) under `prefers-reduced-motion: reduce`, `transition-duration: 0.01ms !important` caused Chromium to freeze `.skip-link` mid-transition at `y=-71px` when focused via `Tab`, so keyboard users with reduced motion could not see the skip link (`transition: none` on `:focus`/`:focus-visible` now reveals it at `top: 12px`); (b) added `scroll-padding-top: calc(var(--header-h) + 1.5rem)` on `html` and `focus:outline-none` on `<main id="main">`, and captured section screenshots with `header` temporarily `static` so Playwright's auto-scroll never parks the sticky header over section top borders. |
| 5. Security, inbound-port & remediation claims audit | **PASS** | Replaced ambiguous phrases (`0 inbound host ports`, `Zero inbound host ports`, `customer Linux hosts never open inbound ports`) across `ArchitectureDiagram`, `ArchitectureSection`, `OperatingPrinciples`, `InfrastructureTopology`, and `incident-v2.ts` with `No inbound agent port` / `No inbound port for Sentrune`, clarifying that Sentrune requires no inbound ports rather than implying a web server has zero open ports. Verified remediation/verification copy against Sentrune's Go implementation (`restart_systemd_service` allowlist, `org_admin` separation of duties, nonce-bound HMAC grants, multi-pass `RecoveryVerifier` over systemd + socket + HTTP health, fail-closed escalation with no automatic rollback, and private-preview non-certification framing). |
| 6. Mobile copy/spacing tightening & Lighthouse mobile bottlenecks | **PASS** | Tightened mobile vertical rhythm (`--section-y` floor `4rem -> 3.25rem`, compact `<640px` padding/margins across sections, concise non-repetitive responsibility & boundary copy, hidden redundant mobile `figcaption` suffix) without hiding substantive content in accordions: `390px` full-page height dropped from `13,740px` (V2.1) to `12,966px` (`-774px`, and `-3,670px` vs V2's `16,636px`). Unmounted closed `MobileNavigation` drawer (`{open ? ... : null}`) and raised `.animate-rise` initial opacity (`0 -> 0.96`) so `<h1>` paints immediately for LCP. Measured Lighthouse mobile on `/`: **93 Performance / 100 Accessibility / 100 Best Practices / 100 SEO** (`FCP 1.1s`, `LCP 2.7s`, `TBT 180ms`, `CLS 0`). |
| 7. Multi-viewport Playwright, contrast, keyboard, theme-color & route checks | **PASS** | `0` console/page errors, `0px` horizontal overflow across `390`, `768`, `1440`, and `1920` (dark & light) and across all 8 public routes (`32` route/theme/width checks, each `200 OK` with one `<h1>` and canonical/OG metadata). `0` WCAG AA contrast failures, `0` text nodes `< 10.5px`, keyboard `Tab`/`Enter`/`ArrowRight`/`End`/`Escape` verified, and `theme-color` meta synchronization verified when stored theme differs from OS color scheme. |

---

## 2. Measured Structural Progression (V2 -> V2.1 -> V2.2)

| Metric | V2 (`3b478f9`) | V2.1 (`05f186c`) | V2.2 (Current) |
| --- | --- | --- | --- |
| Total bordered boxes (`@1440px`) | 71 | 15 | 15 |
| Max nested border depth | 4 | 2 | 2 |
| Hero section bottom (`@1440x960`) | 1020px (clipped) | 910px (canvas `846px`) | 910px (canvas `845px`) |
| `nginx.service` line fragments in hero rail | 1 | 2 (`nginx.serv` / `ice` via `break-all`) | 1 (`whitespace-nowrap`, `0px` overflow down to `360px`) |
| Full-page height (`@1440px`) | 9233px | 7590px | 7439px |
| Full-page height (`@768px`) | 12823px | 9930px | 9648px |
| Full-page height (`@390px`) | 16636px | 13740px | 12966px |
| Architecture `Edge -> Frontier` alignment (`@1440px`) | Misaligned (`236px` vs `421px`) | Aligned (`228 / 225 / 230`) | Aligned (`4707 / 4703 / 4709` page Y; `<= 4px` delta) |
| Lighthouse mobile (`/`) | N/A | 75 Perf / 100 / 100 / 100 | **93 Perf / 100 A11y / 100 BP / 100 SEO** (`CLS 0`) |

---

## 3. Summary of Art-Direction & Polish Decisions

### Hero art direction (`hero-dark-1440.png`, `hero-light-1440.png`, `hero-dark-390.png`)
- **Single dominant focal point**: One asymmetric product window (`HeroInvestigationCanvas`) anchors the hero with a concise **Observed** signal row (`bind() to :443 failed` · `nginx -t syntax ok`), a visually dominant amber **AI inference** block (`Confidence 0.91 · Cites E-01..E-04`), and a right-hand **Human authorization** gate rail.
- **Clean command typography**: `restart_systemd_service` and `nginx.service` wrap at token boundaries rather than splitting mid-word, keeping `nginx.service` intact on a single line across mobile, tablet, laptop, and desktop viewports.
- **Accessible progressive disclosure**: Read-only probes (`E-01`..`E-04`) and raw `journald` lines sit inside a keyboard-operable `<details>` disclosure, keeping above-the-fold density calm while preserving full technical inspection.

### Complementary 4-stage incident walkthrough (`incident-01..04-*.png`)
- **Spatial separation and distinct form factor**: `EditorialPrinciples` (`tone="light"`) separates `HeroV2` from `IncidentShowcase`, and `IncidentJourney` uses an open hairline tab selector + split editorial/artifact layout instead of repeating a second full window frame.
- **Evidence-grounded stage records**: Stage `02 Investigate` now runs 6 allowlisted read-only probes (`E-01` unit state, `E-02` journal excerpt, `E-03` `nginx -t`, `E-04` `ss -tlnp`, `E-05` `openssl x509 -enddate`, `E-06` `df -Ph`) so every retained and falsified hypothesis cites a probe capable of proving it. Stage `04 Verify` reflects Sentrune's actual multi-pass recovery verifier (`systemctl`, `:443` listener, `http_health` 200 OK, and anti-flap stability across `120s`) rather than implying unmeasured ingress-wide APM telemetry.

### Architecture & security accuracy (`architecture-dark-1440.png`, `architecture-light-1440.png`, `architecture-dark-390.png`)
- **Ownership boundary & outbound tunnel clarity**: `Sentrune services` (`Frontier`, `Manager`, `Investigation worker`) and `Customer Linux infrastructure` (`Edge` Go systemd agent + Linux hosts) sit across a dashed firewall boundary with aligned `Edge -> Frontier` outbound TLS connectors.
- **Precise port & governance claims**: Badges and prose explicitly state `No inbound agent port` / `No inbound port for Sentrune` rather than `0 inbound host ports`, avoiding any false implication that customer web servers close `:80`/`:443`.

---

## 4. Honest Remaining Weaknesses & Operational Caveats

1. **Pre-deployment environment variables still require real values before public domain launch**: `NEXT_PUBLIC_SITE_URL` defaults to `https://sentrune.example` (per Sentrune brand governance, since no official domain is established yet) and `NEXT_PUBLIC_CONTACT_EMAIL` is unset by default. While `/early-access/` now provides a working public GitHub inquiry fallback (`https://github.com/sentrune/website/issues/new?title=Pilot+evaluation+inquiry`), deploying to a public domain still requires setting `NEXT_PUBLIC_SITE_URL` (and ideally `NEXT_PUBLIC_CONTACT_EMAIL`) at build time so canonical URLs, `sitemap.xml`, `robots.txt`, and `mailto:` links reflect the live domain and monitored inbox.
2. **Simulated HTML product figures vs. captured console rasters**: `HeroInvestigationCanvas` and `IncidentJourney` remain structured HTML/CSS figures backed by synthetic incident data (`INC-2481`) rather than bitmap screenshots of the customer console.
3. **Lighthouse simulated mobile CPU variance**: Under headless Chromium on WSL2, Next.js + React 19 hydration chunks (~110-225 KiB uncompressed, ~72 KiB transferred) cause Lighthouse's 4x throttled mobile `Total Blocking Time` to fluctuate between ~`180ms` (score `93`) and ~`900-2400ms` (score `70-75`) when concurrent processes contend for CPU, even though `FCP` (`1.1s`) and `CLS` (`0`) remain rock-solid.
4. **Subtler tonal contrast in global light mode**: In global light mode, `[data-tone="light"]` (`#ffffff`) against `--base` (`#f5f7f4`) and `--base-raised` (`#e8ede6`) is intentionally quieter than dark mode's `#0a0e0d` to `#f2f4ef` paper band shift.

---

## 5. Screenshot Index (`images/homepage/v2.1/`)

- Full page (dark): `home-dark-390.png`, `home-dark-768.png`, `home-dark-1440.png`, `home-dark-1920.png`
- Full page (light): `home-light-390.png`, `home-light-768.png`, `home-light-1440.png`, `home-light-1920.png`
- Hero close-ups: `hero-dark-1440.png`, `hero-light-1440.png`, `hero-dark-390.png`
- Investigation stages: `incident-01-detect-dark.png`, `incident-02-investigate-dark.png`, `incident-02-investigate-light.png`, `incident-03-authorize-dark.png`, `incident-04-verify-dark.png`
- Architecture: `architecture-dark-1440.png`, `architecture-light-1440.png`, `architecture-dark-390.png`
- Footer theme toggle: `footer-toggle-dark.png`, `footer-toggle-light.png`
