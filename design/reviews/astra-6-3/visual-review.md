# Astra 6.3 visual review · 13 December 2026

> **Pruning note:** The historical screenshots referenced below were intentionally pruned from the repository because this Astra 6.3 design was superseded by Sentrune V3. This written review is retained as historical context only.

## Baseline

Branch `design/astra-6-3-adaptive` matched origin at `7a3beff69a2186dae5269518da01533775e2d3e9`. No tracked changes. Preserved after2/ and the twelve existing baseline JPEGs. Added four wide captures. The preview began low on the page, recovery preceded the approval explanation, and visitors had to find relevant product examples themselves.

## Reference observations

The [reference captures](references/) cover the hero and a feature section at 1440 and 390 for each site.

- [Linear](references/linear-mobile-hero.jpg) keeps application detail legible by cropping the surrounding workspace. Bring Manager forward, but preserve essential evidence through reflow.
- [Plane](references/plane-mobile-features.jpg) gives each capability its own preview. Use distinct investigation, authorization and recovery compositions without introducing a carousel.
- [ClickHouse](references/clickhouse-desktop-features.jpg) leads with use cases and converts a horizontal index into a phone list. Connect tasks directly to examples and keep search within reach.
- [Vercel](references/vercel-desktop-hero.jpg) separates the headline, focal visual and action. Use that hierarchy with Sentrune’s existing Geist, paper, graphite and Steel Cobalt. Avoid ornamental motion, logo walls and oversized brand graphics.

## Before and after

| Page | Baseline | Final | Change |
|---|---|---|---|
| Home | [Wide](baseline/home-light-1920.jpg) | [Wide](final/home-light-1920.jpg) · [Desktop](final/home-light-1440.jpg) · [Phone](final/home-light-390.jpg) | Split copy and compact phone actions bring Manager roughly 150 px higher. Approval now precedes verification. |
| Product | [Wide](baseline/product-light-1920.jpg) | [Wide](final/product-light-1920.jpg) · [Desktop](final/product-light-1440.jpg) · [Phone](final/product-light-390.jpg) | Explain cloud investigation and approved local execution together. Tighten the map spacing and stack phone actions. |
| How It Works | [Wide](baseline/how-it-works-light-1920.jpg) | [Wide](final/how-it-works-light-1920.jpg) · [Desktop](final/how-it-works-light-1440.jpg) · [Phone](final/how-it-works-light-390.jpg) | Place the timeline beside the introduction on desktop, across the tablet and vertically below phone copy. Mark human approval in amber. |
| Features | [Wide](baseline/features-light-1920.jpg) | [Wide](final/features-light-1920.jpg) · [Desktop](final/features-light-1440.jpg) · [Phone](final/features-light-390.jpg) | Shorter introduction, four group links into stages or records and all 17 searchable capabilities. |

The original 390, 768 and 1440 baseline images remain local. The 1920 captures are included for both versions. The workbench follows the application’s incident, governed remediation and verification records. All examples remain synthetic. Tabs, history and disclosures work locally. No sample action can execute.

1. Incident evidence separates observations from the suspected cause and shows confidence as a percentage. On phones the details expand beneath the diagnosis.
2. [Approval](final/approval-390.jpg) stacks the target and pending signature above the authority chain. The blocked execution step remains visible.
3. [Verification](final/failed-390.jpg) summarizes the five recorded checks in a row. Labels sit below numbers on phones. A fourth-check failure leaves the fifth skipped and the incident open. Detailed evidence remains expandable.

## Production validation

Next static export, pnpm lint, pnpm exec tsc --noEmit and git diff --check passed. No project test script. The production preview on port 4173 passed these Chromium checks with reduced motion enabled.

- Four pages × two themes × 320, 375, 390, 430, 768, 1024, 1440 and 1920 px. No horizontal page overflow or console errors. One h1 and canonical and OG image tags present per page.
- 28 internal URLs including fragment targets passed. 28 axe scans at 390 and 1440 found no violations after replacing nested complementary landmarks with neutral containers.
- Mobile menu and Escape focus return, keyboard focus, workbench arrow selection and back/forward, verified and failed outcomes, all ten stages, search and filter clearing, disclosures and pricing FAQ passed. The isolated record screenshots omit the sticky site header. Full-page captures and axe scans use normal navigation.
- No new dependencies, fonts, public artwork or animation. Review images stay outside the static export.

| Mobile Lighthouse | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Home | 97 | 100 | 100 | 100 | 2.4 s | 0 |
| Product | 96 | 100 | 100 | 100 | 2.4 s | 0 |
| How It Works | 91 | 100 | 100 | 100 | 2.6 s | 0 |
| Features | 94 | 100 | 100 | 100 | 2.4 s | 0 |

## Limits

An earlier Lighthouse launcher generated Windows-style directory names in WSL and a browser socket interfered with a build. Removed the generated profiles and rebuilt successfully. Final measurements attached directly to Linux Chromium with temporary profiles under /tmp. These are local lab measurements. How It Works exceeded 2.5 s LCP by 0.1 s. Physical devices, Safari, Firefox and assistive technology remain untested. Automated scans alone cannot establish full WCAG conformance.
