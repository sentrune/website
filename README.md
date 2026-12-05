# Sentrune — marketing website

The public marketing site for **Sentrune**, an AI infrastructure engineer for
Linux servers. It explains the loop:

**detect → evidence → investigate → propose → approve → execute → verify**

Public repository: [github.com/sentrune/website](https://github.com/sentrune/website).
This repository contains the marketing website only. It is not the Sentrune Go
backend or the customer console, and it does not call either.

## Status and content strategy

- The site is an evergreen, customer-facing product narrative. It describes the
  incident loop, the security model, the pilot path and the planned commercial
  structure — not internal development progress.
- Public availability today: pilot access by invitation; guided onboarding with
  the Sentrune team; no public signup, checkout or commercial billing; no
  standalone shared-worker offering. The planned hierarchy is
  **Company Account → Workspaces**, and customer-owned AI workers are planned.
- Internal build facts used as copy guardrails: investigation and governed
  remediation are exercised in a private environment, guided onboarding has been
  exercised there, and worker support remains in development. These are preview
  facts, not general availability.
- Do not publish phase identifiers, staging-acceptance milestones, rollout
  dashboards or repeated prelaunch notices on public pages.
- Significant customer-facing changes belong in `src/content/changelog.ts` and
  `/changelog/`. Preview entries must state their private scope and must never be
  presented as customer releases.
- Edit Product, Features, Pricing or Security only when a material capability,
  availability statement, pricing term or safety claim actually changes.
- No official domain, support address, docs URL, console URL or certification is
  established. Do not imply one.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict.
- Tailwind CSS v4 with semantic design tokens.
- Static export (`output: "export"`) to `out/`. No Node server at runtime.
- pnpm only. `pnpm-lock.yaml` is committed.
- Instrument Sans + JetBrains Mono via `next/font`; Lucide icons.
- No CMS, no analytics, no billing, no fake forms, no experimental caching or
  React Compiler. Capability availability lives in
  `src/config/capabilities.ts`; commercial assumptions live in
  `src/config/commercial.ts`.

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
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enables a real `mailto:` early-access channel | unset (no form) |
| `NEXT_PUBLIC_DOCS_URL` | External documentation destination | unset (link hidden) |
| `NEXT_PUBLIC_APP_URL` | External console/sign-in destination | unset (link hidden) |

The placeholder origin is intentional: Sentrune brand governance forbids
implying an official domain that has not been established. Replace it before
publishing.

## Structure

```text
src/
  app/                 routes, changelog, metadata, sitemap, robots, not-found
  components/
    layout/            Header, Navigation, MobileNavigation, Footer, Logo
    ui/                Container, Section, SectionHeading, Button, Badge, Card
    sections/          Homepage and reusable page sections
    product/           IncidentConsole, WorkflowStepper, Topology, Envelope
  config/              site, navigation, public availability facts, commercial model
  content/             workflow, features, home, security and changelog data
  lib/                 cn() and page metadata helper
  styles/              tokens.css, animations.css
scripts/preview.mjs    local static preview server (not production)
.github/workflows/ci.yml  lint and static build checks
public/og.png          static Open Graph image (1200×630)
DESIGN_SYSTEM.md       implemented design system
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

## Verification (last measured 2026-12-05)

- `pnpm lint` — clean.
- `pnpm build` — clean static export; TypeScript strict passes.
- GitHub Actions (`.github/workflows/ci.yml`) runs lint and the static build on
  pushes to `main` and pull requests.
- Playwright (external tool, not a project dependency), 36 page/width
  combinations at 390 / 768 / 1440 / 1920, including `/changelog/`: no
  horizontal overflow, no broken internal links, exactly one `<h1>` per page,
  labelled links and buttons, no missing image alt text. Mobile menu opens and
  closes with Escape + returns focus; workflow tabs respond to arrow keys; FAQ
  `<details>` opens; `prefers-reduced-motion` removes entrance/pulse animation;
  keyboard focus outline is visible. The only console message is the expected
  404 document request on the not-found route.
- Lighthouse, static export served with production cache headers, mobile
  throttling, all eight public routes including `/changelog/`: **100
  accessibility, 100 best practices, 100 SEO on every route.** Performance
  varies widely with concurrent local Sentrune services; observed range 63–95,
  with homepage repeated runs 67–94. CLS is 0. Re-run on an idle host before
  quoting a performance score.

## Not included

- No public signup, checkout, billing or lead-capture form.
- No fabricated success states; with no contact email configured the early-access
  page states that a public request form is not open.
- No deployment or push is performed by this repository's setup.
