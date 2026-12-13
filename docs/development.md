# Development guide

Local development, static preview and verification for the Sentrune marketing
website. The product overview is in the [README](../README.md).

## Requirements

- Node.js 20 or newer.
- pnpm 11. `pnpm-lock.yaml` is committed; do not use npm or yarn.
- No database, backend service or CMS is required. The site is a pure static
  export.

## Local development

```bash
pnpm install
pnpm dev          # binds 0.0.0.0:3100
pnpm lint
pnpm build        # static export to out/
pnpm preview      # serves out/ on 0.0.0.0:4173
```

`pnpm dev` binds `0.0.0.0:3100` so the WSL2 instance and the Windows host can
reach it. Do not move development back to port 3000 or 3001: Windows services
may own those ports and shadow the WSL server.

### Accessing from the Windows host (WSL2)

`next.config.ts` allows private `10.x` WSL addresses and `*.local` hostnames
through `allowedDevOrigins`.

1. Start `pnpm dev` inside WSL.
2. From Windows, open **http://localhost:3100** (WSL2 localhost forwarding), or
   use the WSL address printed by the dev server / `hostname -I`, for example
   `http://10.x.x.x:3100`.
3. If Windows refuses the connection while WSL works:
   - Check for a stale process holding the port: `ss -ltnp | grep :3100`.
     Stop it if it is an old dev server, then restart `pnpm dev`.
   - If Windows Firewall is blocking the WSL adapter, run **PowerShell as
     Administrator**:
     ```powershell
     New-NetFirewallRule -DisplayName "WSL Sentrune 3100" -Direction Inbound `
       -Protocol TCP -LocalPort 3100 -Action Allow
     ```
     For the static preview, allow port 4173 (or whichever `PORT` you use).
     Remove the rule with
     `Remove-NetFirewallRule -DisplayName "WSL Sentrune 3100"`.
   - `http://localhost:3100` and `http://<WSL-IP>:3100` are both supported by
     the dev-origin configuration; no Next.js origin warning should appear.

## Static preview

`pnpm preview` (alias `pnpm start`) runs `scripts/preview.mjs`, a zero-dependency
local static server for `out/`. It is not a production server and is not part of
the export. It mirrors the hosting requirements below: trailing-slash
directories, `404.html`, gzip, `no-cache` HTML and immutable `/_next/static/*`
caching. It binds to `0.0.0.0:4173`:

```bash
pnpm build
pnpm preview      # http://localhost:4173
PORT=8080 pnpm preview
```

Production hosting should serve the `out/` directory with:

- `/product/`-style trailing-slash directories (`trailingSlash: true`).
- Long-lived immutable caching for `/_next/static/*` and font files.
- Short or no-cache HTML, with gzip or Brotli compression.
- `404.html` for unknown routes.

## Configuration

All configuration is build-time and public. Copy `.env.example` to `.env.local`
for local use, or set the variables in the deployment build environment. Every
`NEXT_PUBLIC_*` value is inlined into the static export at build time; rebuild
after changing one.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and robots | `https://sentrune.example` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enables a real `mailto:` early-access action | unset |
| `NEXT_PUBLIC_CONTACT_URL` | Optional external early-access intake URL when email is unset | unset (falls back to public GitHub inquiry) |
| `NEXT_PUBLIC_DOCS_URL` | External documentation destination | unset (link hidden) |
| `NEXT_PUBLIC_APP_URL` | External console/sign-in destination | unset (link hidden) |

The placeholder origin is intentional: Sentrune brand governance forbids
implying an official domain that has not been established. Replace it before
publishing. When `NEXT_PUBLIC_DOCS_URL` or `NEXT_PUBLIC_APP_URL` is unset, the
corresponding link is hidden rather than shown as a placeholder.

## Project structure

```text
src/
  app/                 routes, changelog, metadata, sitemap, robots, not-found
  components/
    layout/            Header, Navigation, MobileNavigation, Footer, Logo
    ui/                Container, Section, SectionHeading, Button, Badge, Card
    home/              Homepage storytelling and product presentations
    pages/             Shared platform map, workbench and stage composition
    product/           Product architecture and interactive surfaces
    surfaces/          Incident, authorization and verification presentations
    sections/          Shared and historical marketing sections
  config/              site, navigation, public availability facts, commercial model
  content/             workflow, features, home, security and changelog data
  lib/                 cn() and page metadata helper
  styles/              tokens.css, animations.css
scripts/preview.mjs    local static preview server (not production)
docs/                  design authority, references and this guide
  astra-design.md      active marketing design authority
  reference-designs/   measured research notes, not product specifications
.github/workflows/ci.yml  lint and static build checks
public/og.png          static Open Graph image (1200×630)
src/app/icon.svg       Sentrune rune app icon / README mark
```

## Content rules

- Keep observed facts, model hypotheses and human authorization visibly separate.
- The incident walkthrough is synthetic and labelled as such. Never call it live
  telemetry or a customer incident.
- Do not add prices, launch dates, customer logos, testimonials, certifications,
  uptime claims, automatic rollback or fully autonomous remediation claims.
- Describe availability in plain prose, not a status matrix. Public availability
  facts live in `src/config/capabilities.ts`; commercial assumptions live in
  `src/config/commercial.ts`.
- Do not publish internal phase identifiers, staging-acceptance milestones,
  rollout panels, capability-status chips or repeated prelaunch notices.
- Put significant customer-facing changes in `src/content/changelog.ts`. Entries
  need a date, title, category, summary and scope when availability matters.
  Mark private-preview work explicitly; it is not a release.
- Do not claim complete metrics, logging or tracing collection. Sentrune collects
  bounded diagnostic evidence and does not replace an observability stack.
- Do not describe standalone shared workers as available. Pilot investigations
  are team-managed; general worker support is in development.

## Verification

```bash
pnpm lint
pnpm build          # must produce out/ without errors
```

Use external Playwright + Chromium (already on the machine) for screenshots at
390, 768, 1440 and 1920; do not add them to project dependencies. Check overflow
(`scrollWidth === clientWidth`), console errors, keyboard tab order, mobile menu
and Escape, workflow tab arrow keys, FAQ `<details>`, reduced motion,
canonical/Open Graph tags and internal links.

Run Lighthouse against a static server with production cache headers. Measure
on an idle host: performance varies widely with concurrent local services.

Historical measurement from 2026-12-05:

- `pnpm lint` clean; `pnpm build` clean static export; TypeScript strict passes.
- Playwright: 36 page/width combinations, no horizontal overflow, no broken
  internal links, exactly one `<h1>` per page, labelled links and buttons.
- Lighthouse: all eight public routes scored 100 for accessibility, best
  practices and SEO in that historical run. Performance varied 63–95 under local
  load; CLS 0. These are not Astra 3 results. Astra 3 Lighthouse measurements
  are deferred until the requested optimization pass is complete.

## CI and delivery

`.github/workflows/ci.yml` runs lint and the static build on pushes to `main` and
on pull requests. Deployment is not automated. Do not deploy, publish, push or
open a pull request without explicit owner authorization.

## Brand assets

- `src/app/icon.svg` is the Sentrune rune app icon, adapted to the site's
  steel-cobalt accent. Its rune geometry matches the core product mark.
- `src/app/favicon.ico` is the multi-size browser fallback, generated from the
  same `icon.svg` rune with a transparent background.
- `public/og.png` is the live 1200×630 Open Graph image using the same rune and
  lockup.
- `src/components/layout/Logo.tsx` renders the same rune path in
  `var(--accent)`. Do not introduce a different logo.

Regenerate the OG image and favicon from one source of truth:

```bash
pnpm build
NODE_PATH=/path/to/node_modules node scripts/generate-brand-assets.mjs
```

The generator uses external Playwright + Chromium, not a project dependency. It
writes `public/og.png` by default; pass `--og public/og-review.png` for a review
copy.
