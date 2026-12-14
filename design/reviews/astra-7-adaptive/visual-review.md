# Astra 7 · Adaptive visual review

Status: implemented on `design/astra-7-adaptive` (from `main` @ 9c4b6c9).
Scope: visual refinement of the existing marketing site. No routes, copy,
content models, demonstrations or availability claims changed.

## Direction

**Calibrated instrument.** Treat every product surface as a piece of hardware:
two-gauge engineering grids, machined bezels with corner calibration ticks,
one steel-cobalt signal, warm paper in light theme and graphite in dark.
Supporting influences: Linear's product scale, Vercel's Geist typography and
negative space, ClickHouse's technical density. Nothing was copied; only
composition and interaction principles were applied.

Intensity: quiet product utility with editorial scale. Motion stays on the
technical vectors, link arrows and press states; all decoration is static and
reduced-motion safe.

## Findings and fixes

| Priority | Finding | Change |
| --- | --- | --- |
| High | Hero stage read as a flat tinted field; product frame had a 1px border and no sense of hardware | Two-gauge grid (32px/128px) with cobalt bloom, machined standoff ring, corner calibration ticks, under-frame glow, mono ledger caption rail |
| High | Home hero left a large dead zone beside the display type | Oversized rune watermark (≤4.5% accent, masked, decorative) echoing the closing CTA/footer device; hidden below 1248px |
| Medium | Four home sections repeated an identical "heading left / small copy right" opener | Hairline rule over the intro column at ≥896px gives the rhythm a spec-note register |
| Medium | Closing CTA floated a rune on an empty grid | Two masked survey rings behind the composition (static, never behind body copy) |
| Medium | Product record surfaces had inconsistent edge treatment | Shared cobalt edging on `.sf`, `.astra-outcome-record`, story workspace and signal surfaces |
| Low | Eyebrow dash and inline links were static; buttons had no press feedback | Gradient label rule, 2px arrow advance on text links (reduced-motion safe), `active` press on buttons; 10px status chips at 390px |

## Verification

- `pnpm lint` — pass.
- `pnpm build` — pass, 17 static routes (built in an isolated copy so the
  running dev server on :3100 was not disturbed).
- Rendered review: all 8 public routes at 1440 dark/light, 390 dark (+ light
  home), home at 768 and 1920. `scrollWidth === clientWidth` everywhere;
  no console or page errors.
- Interactions: mobile menu open + Escape, workbench tab arrow keys, FAQ
  `<details>`, capabilities search (`?q=systemd`), footer theme options.
- Reduced-motion render checked; new decoration is static.
- `rcs-frontend` quality gate: **NOT VERIFIED** — every supplied gate passes
  except `performance`, which was not measured (Lighthouse not re-run).

## Deferred / not measured

- Lighthouse was not re-run this round; performance is not re-quoted.
- 169 literal hex values remain across page CSS (legacy `--ins-*` instrument
  palette and console scopes). Visible result is consistent, but unifying them
  is a token-refactor task with broad surface risk.
- Two parallel type systems (`.type-*` vs `.astra-*`/`.pg-*`) still coexist.
- Watermark is intentionally home-only; extending it to subpages would compete
  with their status cards.
