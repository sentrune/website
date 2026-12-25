# Sentrune Website

Public marketing website for Sentrune, an autonomous AI infrastructure engineer
for applications, services and infrastructure running on Linux.

The site uses static export with interactive demonstrations,
light and dark themes, responsive layouts and self-hosted Geist fonts.

## Stack

- Next.js App Router with static export (`output: "export"`, trailing slashes)
- React 19, TypeScript strict, Tailwind CSS v4
- pnpm (lockfile committed; do not use npm or yarn)
- Cloudflare Worker and static assets configuration in `wrangler.jsonc`

## Requirements

- Node.js 22.13+ (CI uses Node 22)
- pnpm 11 (`packageManager` is pinned to pnpm 11.7.0)

## Development

```bash
pnpm install --frozen-lockfile
pnpm dev          # Next.js dev server on http://localhost:3000
pnpm typecheck    # tsc --noEmit
pnpm build        # static export to out/
pnpm preview      # local static preview of out/ on http://localhost:4173
pnpm exec playwright install chromium
pnpm test         # tests the built export and Worker with simulated providers
```

`pnpm preview` (alias `pnpm start`) runs `scripts/preview.mjs`, a
zero-dependency local static server for `out/` with trailing-slash routing,
`404.html` fallback and immutable `/_next/static/*` caching. It is not a
production server.

## Structure

```text
app/                    layout, metadata, styles, robots, sitemap
app/site.tsx            shared navigation, theme control, footer and modals
app/homepage.tsx        homepage composition
app/product/            Console tour and workspace discovery
app/ai-engineer/        specialist conversations and service check demo
app/feature.tsx         supporting page headings and pilot invitation
app/console.tsx         interactive Console demonstrations
app/experiences.tsx     AI SRE team, infrastructure, integrations, security
app/workspace.tsx       workload and host workspaces used by the demo
app/art.tsx             original illustrations and SVG artwork
app/ui.tsx              brand mark and shared modal
app/access.tsx          guided pilot form
app/about/              company principles and guided pilots
app/changelog/          guided pilot product updates
app/privacy/, app/terms/  draft website disclosures
pilot.ts                shared form limits and validation
worker/index.ts         same-origin pilot endpoint and email delivery
public/icons/           technology icons and their license
public/sentrune-social.png  Open Graph / social card image (1200x630)
tests/                  Playwright navigation, interaction and metadata tests
scripts/preview.mjs     local static preview server
docs/licenses/          font license (Geist, SIL OFL 1.1)
wrangler.jsonc          Cloudflare static asset deployment configuration
```

## Configuration and deployment

- Static export output is `out/`. `wrangler.jsonc` serves `./out` with
  `auto-trailing-slash` and `404-page` handling.
- `app/metadata.ts` defines the canonical origin, published routes for the
  sitemap and shared search and social metadata conventions.
- Static builds need no environment variables. Guided pilot submissions require
  the Worker, Turnstile and Resend. Collection is disabled by default. See the
  [pilot form documentation](docs/pilot.md) and [website data inventory](docs/website-data.md).
- `.github/workflows/ci.yml` checks types, builds and runs Playwright on pull requests
  and pushes to `main` and `release/website-v1`. Cloudflare Builds is configured separately.

## Content notes

- All product examples use synthetic data and are labelled as
  interactive demonstrations.
- Early access is invitation-only; the site does not offer public signup,
  checkout or billing.
- Do not add prices, launch dates, customer logos, testimonials, certifications,
  uptime claims or unapproved destinations.
