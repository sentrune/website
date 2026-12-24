# Sentrune Website

Public marketing website for Sentrune, an autonomous AI infrastructure engineer
for applications, services and infrastructure running on Linux.

This branch (`sentrune/website-next`) adopts the approved Astra commercial
website homepage as the foundation for future commercial website development.
The site is a single static homepage with interactive product demonstrations,
light and dark themes, responsive layouts and self-hosted Geist fonts.

## Stack

- Next.js App Router with static export (`output: "export"`, trailing slashes)
- React 19, TypeScript strict, Tailwind CSS v4
- pnpm (lockfile committed; do not use npm or yarn)
- Cloudflare static assets deployment configuration in `wrangler.jsonc`

## Requirements

- Node.js 20+ (CI uses Node 22)
- pnpm 11 (`packageManager` is pinned to pnpm 11.7.0)

## Development

```bash
pnpm install --frozen-lockfile
pnpm dev          # Next.js dev server on http://localhost:3000
pnpm typecheck    # tsc --noEmit
pnpm build        # static export to out/
pnpm preview      # local static preview of out/ on http://localhost:4173
pnpm test         # Playwright interaction and SEO tests
```

`pnpm preview` (alias `pnpm start`) runs `scripts/preview.mjs`, a
zero-dependency local static server for `out/` with trailing-slash routing,
`404.html` fallback and immutable `/_next/static/*` caching. It is not a
production server.

## Structure

```text
app/                    homepage, layout, metadata, styles, robots, sitemap
app/homepage.tsx        page composition, navigation, theme control, modals
app/console.tsx         interactive Console demonstrations
app/experiences.tsx     AI SRE team, infrastructure, integrations, security
app/workspace.tsx       workload and host workspaces used by the demo
app/art.tsx             original illustrations and SVG artwork
app/ui.tsx              brand mark, modal primitive, early-access demo
public/icons/           technology icons and their license
public/sentrune-social.png  Open Graph / social card image (1200x630)
tests/                  Playwright home interaction and SEO metadata tests
scripts/preview.mjs     local static preview server
docs/licenses/          font license (Geist, SIL OFL 1.1)
wrangler.jsonc          Cloudflare static asset deployment configuration
```

## Configuration and deployment

- Static export output is `out/`. `wrangler.jsonc` serves `./out` with
  `auto-trailing-slash` and `404-page` handling.
- Canonical origin is declared as `https://sentrune.com` in `app/layout.tsx`,
  `app/robots.ts` and `app/sitemap.ts`, and is used for canonical, Open Graph
  and Twitter metadata in `app/page.tsx`.
- The approved single-page site consumes no build-time environment variables;
  see `.env.example`. No backend, database or API runtime is required.
- The early-access modal on the homepage is a local demonstration only. It
  validates the form client-side and keeps details in memory; nothing is sent
  or stored, and no submission endpoint is configured.
- `.github/workflows/ci.yml` runs `pnpm typecheck` and `pnpm build` on pushes
  to `main` and on pull requests. Deployment is not automated.

## Content notes

- All product examples on the homepage use synthetic data and are labelled as
  interactive demonstrations.
- Early access is invitation-only; the site does not offer public signup,
  checkout or billing.
- Do not add prices, launch dates, customer logos, testimonials, certifications,
  uptime claims or unapproved destinations.
