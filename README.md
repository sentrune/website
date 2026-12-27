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
local static server for `out/` with trailing-slash routing,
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
app/docs/               Fumadocs pages, navigation, local search and page actions
content/docs/           public Markdown guides and their navigation order
app/llms.mdx/           intermediate Markdown routes for static export
scripts/export-markdown.mjs  public Markdown and discovery files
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

## Publishing documentation

Edit the MDX files in [content/docs](content/docs). Use ordinary Markdown
with a short title and description in the frontmatter. The template supplies
the page heading, so start sections at level two. For example, a file named
`service-checks.mdx` would generate `/docs/service-checks/`.

```mdx
---
title: Service checks
description: Choose a health signal for your service and verify that it works.
---

## Select a signal

Start with the [proactive operations guide](/docs/proactive-operations/).
```

1. Add the filename without its extension to the desired group in
   [meta.json](content/docs/meta.json). Use lower-case letters, numbers and hyphens.
   Keep drafts and internal notes outside this public repository. All files
   in this collection must be ready for publication.
2. Preview with `pnpm dev`. Run `pnpm build` and `pnpm preview` to check the
   exported URLs. Commit the sources together. The next website build updates
   navigation, contents, previous/next links, search, metadata, sitemap and Markdown.
   There is no separate CMS, KV entry or Markdown copy to maintain.
3. Run `pnpm test tests/docs.spec.ts tests/markdown-worker.spec.ts` after building.

Fumadocs indexes the guides at build time. Search runs in the browser using
`/docs/search.json`. The optional ChatGPT and Claude links open an external
service with the public Markdown URL and a fixed prompt. They need no API key.

## Markdown and AI discovery

Use **`pnpm build`** for deployment. It runs Next.js and the Markdown exporter.
The exporter reads commercial copy from selected HTML elements and guides from
Fumadocs' processed Markdown. When changing commercial components, check
[scripts/commercial-markdown.mjs](scripts/commercial-markdown.mjs) and the
resulting text for missing copy or synthetic demo data.

| Resource | Example |
| --- | --- |
| Homepage | `/.md` or `/home.md` |
| Commercial page | `/ai-engineer.md` |
| Guide | `/docs.md` or `/docs/getting-started.md` |
| Site directory and combined text | `/llms.txt` and `/llms-full.txt` |
| Guide directory and combined text | `/docs/llms.txt` and `/docs/llms-full.txt` |

The local preview and Worker also serve Markdown on a public page URL when
the client prefers `Accept: text/markdown`. HTML remains the default.
The responses vary by `Accept`. Direct and negotiated Markdown responses
include a canonical `Link` header pointing to the HTML page. The Worker runs first for eligible pages
and Markdown paths, so these page requests count toward Worker usage. They
do not require KV for conversion. Hashed bundles, images and the search
index stay on the static asset path.

```bash
curl -H 'Accept: text/markdown' http://localhost:4173/docs/getting-started/
curl http://localhost:4173/llms.txt
```

### Search visibility at launch

1. Check HTTPS on `https://sentrune.com/` and redirect any alternate hosts to
   that origin. Verify that the HTML and Markdown responses above remain
   distinct through the CDN. Check `/robots.txt` and `/sitemap.xml` on the live host.
2. Confirm that Cloudflare allows verified Googlebot, Bingbot and OAI-SearchBot
   requests to read public pages without a browser challenge. The repository
   allows all crawlers by default. Decide separately whether to allow training
   crawlers such as GPTBot. See [OpenAI crawler controls](https://developers.openai.com/api/docs/bots/).
3. Verify the site in [Google Search Console](https://search.google.com/search-console)
   and [Bing Webmaster Tools](https://www.bing.com/webmasters/), then submit
   `https://sentrune.com/sitemap.xml` to both. Inspect the homepage, product
   overview and one guide for indexability and the selected canonical URL.
4. Validate the live structured data, check the documentation breadcrumbs
   with Google's [Rich Results Test](https://search.google.com/test/rich-results),
   and monitor indexing, search queries and Core Web Vitals as data becomes available.

## Configuration and deployment

- Static export output is `out/`. `wrangler.jsonc` serves `./out` with
  `auto-trailing-slash` and `404-page` handling.
- `public-routes.ts` defines the origin and eligible commercial routes. Keep
  those routes aligned with `run_worker_first` in `wrangler.jsonc`. The sitemap
  includes these routes and the Fumadocs collection.
- Static builds need no environment variables. Guided pilot submissions require
  the Worker, Turnstile and Resend. Collection is disabled by default. See the
  [pilot form documentation](docs/pilot.md) and [website data inventory](docs/website-data.md).
- `.github/workflows/ci.yml` checks types, builds and runs Playwright on pull requests
  and pushes to `main` and `release/website-v1`. Cloudflare Builds is configured separately.

## Runtime controls

The static build needs no credentials. Configure these bindings on the Cloudflare
Worker. Keep secret values out of Git, browser code and build variables.

| Name | Cloudflare type | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Encrypted secret | Authorizes pilot email delivery through Resend |
| `TURNSTILE_SECRET` | Encrypted secret | Verifies Turnstile responses on the server |
| `TURNSTILE_SITE_KEY` | Public text variable | Renders the Turnstile widget when enquiries are available |
| `PILOT_APPROVED` | Text variable | Separate launch authorization. Leave unset until approved. Only the exact string `true` passes this check |
| `SITE_CONTENT` | Workers KV namespace | Stores the announcement and pilot availability keys below |
| `PILOT_LIMIT` | Rate limiting binding | Limits pilot submission attempts |
| `ASSETS` | Static assets binding | Serves the export and supplies the privacy notice for approval checks |

Wrangler can provision `SITE_CONTENT` on the first deployment. To reuse an
existing namespace, set its `id` in the binding before deployment. Use separate
preview data. After deployment, edit the following two keys under **Cloudflare
→ Storage & databases → Workers KV → the bound namespace**. Neither edit requires
a website rebuild. Keep credentials and prospect information out of KV.

### Announcement

Save JSON under the key `announcement`. This example links to product updates.

```json
{
  "id": "pilot-workflows",
  "enabled": true,
  "message": "Explore the engineering workflows in our guided pilots.",
  "linkText": "Read the changelog",
  "link": "/changelog/",
  "startsAt": null,
  "expiresAt": null
}
```

- Change the ID for each new announcement so a previously dismissed message
  stays hidden only for that ID in the current tab. Use up to 64 letters,
  digits, hyphens or underscores.
- Use plain text (140 characters for the message, 36 for the link label).
  Omit both link fields or use `/docs/` or a [public commercial path](public-routes.ts).
- Optional start and expiry times use UTC `YYYY-MM-DDTHH:mm:ssZ`. New visits
  check the schedule. An expired banner also disappears from an open page.
- Set `enabled` to `false` or delete the key to hide it. Missing or invalid
  content leaves the page unchanged. Browsers can cache the response for
  60 seconds. There is no background polling.

Each uncached announcement request uses one Worker request and up to one
KV read. Pilot checks read the separate availability key only after the
other gates pass. See [KV free limits](https://developers.cloudflare.com/kv/platform/pricing/)
and [Worker request limits](https://developers.cloudflare.com/workers/platform/limits/).

### Pilot availability

Set the key `pilot` to one plain text value without JSON quotes.

| Value | Result |
| --- | --- |
| `closed` | Online enquiries unavailable. This is also the fallback for missing or invalid data |
| `paused` | Show a temporary pause message once launch prerequisites are satisfied |
| `open` | Allow the form only when privacy approval, launch approval and provider bindings are in place |

The Worker checks availability when the form opens and again at submission.
The announcement never authorizes collection. [KV updates](https://developers.cloudflare.com/kv/concepts/how-kv-works/)
can take 60 seconds or longer to propagate. Keep the independent launch gate
for disabling intake without relying on KV propagation.

## Content notes

- All product examples use synthetic data and are labelled as
  interactive demonstrations.
- Early access is invitation-only; the site does not offer public signup,
  checkout or billing.
- Do not add prices, launch dates, customer logos, testimonials, certifications,
  uptime claims or unapproved destinations.
