# Sentrune — marketing website

A prelaunch marketing site for **Sentrune**, an AI infrastructure engineer for
Linux servers. It explains the loop:

**detect → evidence → investigate → propose → approve → execute → verify**

Public repository: [github.com/sentrune/website](https://github.com/sentrune/website).
This repository contains the marketing website only. It is not the Sentrune Go
backend or the customer console, and it does not call either.

## Status

- P13 AI investigation and P14 governed remediation are **validated on staging**.
- P15 onboarding and autonomous monitoring are **in development**.
- Public registration, customer-admin flows, commercial billing and BYO/portable
  AI workers are **not launched**.
- No official domain, support address, docs URL, console URL or certification is
  established. Do not imply one.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict.
- Tailwind CSS v4 with semantic design tokens.
- Static export (`output: "export"`) to `out/`. No Node server at runtime.
- pnpm only. `pnpm-lock.yaml` is committed.
- Instrument Sans + JetBrains Mono via `next/font`; Lucide icons.
- No CMS, no analytics, no billing, no fake forms, no experimental caching or
  React Compiler.

## Local development

```bash
pnpm install
pnpm dev          # binds 0.0.0.0:3100, reachable from Windows
pnpm lint
pnpm build        # static export to out/
pnpm preview      # serves out/ on 0.0.0.0:4173
```

### Accessing from the Windows host (WSL2)

`pnpm dev` binds to `0.0.0.0`. Next.js also allows the private `10.x` WSL address
and `*.local` hostnames through `allowedDevOrigins` in `next.config.ts`.

1. Start `pnpm dev` inside WSL.
2. From Windows, open **http://localhost:3100** (WSL2 localhost forwarding), or
   use the WSL address printed by the dev server / `hostname -I`, for example
   `http://10.x.x.x:3100`.
3. If Windows says the connection is refused while WSL works:
   - Check for a stale process holding the port: `ss -ltnp | grep :3100`.
     Stop it if it is an old dev server, then restart `pnpm dev`.
   - If Windows Firewall is blocking the WSL adapter, run **PowerShell as
     Administrator**:
     ```powershell
     New-NetFirewallRule -DisplayName "WSL Sentrune 3100" -Direction Inbound `
       -Protocol TCP -LocalPort 3100 -Action Allow
     ```
     For the static preview, also allow port 4173 (or whichever `PORT` you use).
     Remove the rule with `Remove-NetFirewallRule -DisplayName "WSL Sentrune 3100"`.
   - `http://localhost:3100` and `http://<WSL-IP>:3100` are both supported by the
     dev-origin configuration; no Next.js origin warning should appear.

### Static preview

`pnpm preview` (or `pnpm start`) runs a zero-dependency local static server for
`out/`. It is not a production server and is not included in the export. It
mirrors the hosting requirements below: trailing-slash directories, `404.html`,
gzip, `no-cache` HTML and immutable `/_next/static/*` caching. It binds to
`0.0.0.0:4173`, so the Windows host can reach it on `localhost` or the WSL IP:

```bash
pnpm build
pnpm preview      # http://localhost:4173
PORT=8080 pnpm preview
```

Production hosting should serve the `out/` directory with:

- `/product/`-style trailing-slash directories (`trailingSlash: true`).
- Long-lived immutable caching for `/_next/static/*` and font files.
- Short/no-cache HTML, and gzip or Brotli compression.
- `404.html` for unknown routes.

## Configuration

All configuration is build-time and public. Copy `.env.example` to `.env.local`
for local use, or set the variables in the deployment build environment.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, robots | `https://sentrune.example` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enables a real `mailto:` early-access channel | unset (prelaunch notice) |
| `NEXT_PUBLIC_DOCS_URL` | External documentation destination | unset ("Soon") |
| `NEXT_PUBLIC_APP_URL` | External console/sign-in destination | unset ("Soon") |

The placeholder origin is intentional: Sentrune brand governance forbids
implying an official domain that has not been established. Replace it before
publishing.

## Structure

```text
src/
  app/                 routes, metadata, sitemap, robots, not-found
  components/
    layout/            Header, Navigation, MobileNavigation, Footer, Logo
    ui/                Container, Section, SectionHeading, Button, Badge, Card
    sections/          Homepage and reusable page sections
    product/           IncidentConsole, WorkflowStepper, Topology, Envelope
  config/              site + navigation metadata
  content/             workflow, features, security, pricing data
  lib/                 cn() and page metadata helper
  styles/              tokens.css, animations.css
scripts/preview.mjs    local static preview server (not production)
public/og.png          static Open Graph image (1200×630)
DESIGN_SYSTEM.md       implemented design system
```

## Content rules

- Keep observed facts, model hypotheses and human authorization visibly separate.
- The incident walkthrough is synthetic and labelled as such. Never call it live
  telemetry or a customer incident.
- Do not add prices, launch dates, customer logos, testimonials, certifications,
  uptime claims, automatic rollback or fully autonomous remediation claims.
- New availability labels must use the existing taxonomy: Pilot / Staging
  validated / In development / Planned.

## Verification (last measured 2026-12-04)

- `pnpm lint` — clean.
- `pnpm build` — clean static export; TypeScript strict passes.
- Playwright (external tool, not a project dependency): no console errors and no
  horizontal overflow at 390 / 768 / 1440 / 1920; mobile menu, Escape, tab
  arrow-keys, FAQ `<details>` and reduced-motion checked.
- Lighthouse, static export served with production cache headers, mobile
  throttling:
  - Homepage: **90 performance · 100 accessibility · 100 best practices · 100 SEO**
  - Product: 93 / 100 / 100 / 100
  - Features: 91 / 100 / 100 / 100
  - Pricing: 93 / 100 / 100 / 100
  - Early access: 96 / 100 / 100 / 100
  - How It Works: 93 / 100 / 100 / 100
  - Security: 84 / 100 / 100 / 100
  - Re-run if the layout, copy density or dependencies change materially.
- CLS 0 on the homepage. Remeasure after meaningful changes; do not quote stale
  scores.

## Not included

- No public signup, checkout, billing or lead-capture form.
- No fabricated success states; with no contact email configured the early-access
  page states that a request channel is being finalized.
- No deployment or push is performed by this repository's setup.
