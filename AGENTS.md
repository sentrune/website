<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Sentrune website conventions

### Product truth (non-negotiable)

- Sentrune is an **autonomous AI infrastructure engineer for applications,
  services and infrastructure running on Linux**:
  detect → evidence → investigate → propose → approve → execute → verify.
  Autonomous investigation never authorizes execution; every change remains
  human-approved.
- Names: **Manager** (control plane: identity, policy, approvals, audit),
  **Frontier** (authenticated tunnel broker; outbound-only), **Edge** (Go agent
  on customer-owned Linux hosts).
- Public copy is evergreen. Do not publish phase identifiers (P13–P16),
  staging-acceptance milestones, rollout dashboards, capability-status matrices
  or repeated prelaunch notices. Internal build progress stays out of the
  marketing pages.
- Public availability today: pilot access by invitation; guided onboarding with
  the team; no public signup, checkout or commercial billing; no standalone
  shared-worker offering. Investigation and remediation have been exercised in a
  private environment, and worker support is in development; neither is general
  availability.
- Public availability facts are centralized in `src/config/capabilities.ts` and
  commercial assumptions in `src/config/commercial.ts`. Explain them in prose on
  Pricing and Early Access; do not re-declare them as status chips elsewhere.
- Customer-facing product history lives in `src/content/changelog.ts`. Entries
  need a date, title, category, summary and scope when availability matters.
  Preview entries must say they are private-preview work, never a release.
- The planned billing hierarchy is **Company Account → Workspaces**. Pilot usage
  is recorded per workspace, but no billing exists and workspace-level billing
  is not the chosen model.
- Do not claim standalone shared workers or complete metrics/logs/traces
  collection. Pilot investigations are team-managed, worker support is in
  development, and Sentrune collects bounded diagnostics only.
- Never invent: prices, launch dates, customer logos, testimonials, production
  deployments, uptime/SLA commitments, SOC 2 / ISO 27001 / other certifications,
  automatic rollback, or fully unsupervised remediation.
- A model recommendation is never authorization to act. Keep observations,
  hypotheses and human authorization visually and verbally separate.
- The incident demo is **synthetic**. Keep visible labels such as
  "Illustrative example · synthetic data". If real screenshots are added later,
  label them as product screenshots and do not present them as live telemetry.
- No official domain, support address, docs URL or console URL has been
  established. These come from `NEXT_PUBLIC_*` values; never hardcode a
  made-up destination.

### Stack and build

- Next.js App Router + React 19 + TypeScript strict + Tailwind CSS v4, pnpm only.
- Static export: `output: "export"`, `trailingSlash: true`; build output is `out/`.
  Route handlers (`sitemap.ts`, `robots.ts`) must set `export const dynamic = "force-static"`.
- Dev binds `0.0.0.0:3100` so WSL2 and the Windows host can reach it.
  `allowedDevOrigins` covers private `10.x` WSL addresses and `*.local`. Do not
  move dev back to port 3000/3001: Windows services may own those ports and
  shadow the WSL server.
- `pnpm preview` (alias `pnpm start`) serves `out/` with trailing-slash routing,
  gzip, `404.html` and immutable asset caching on `0.0.0.0:4173`. It is a local
  static preview, not a production server and not part of the export.
- No server runtime, CMS, second frontend framework, or experimental caching /
  React Compiler for this site. Read the bundled Next 16 docs before using a new
  API: `node_modules/next/dist/docs/`.
- Images must be static-export compatible. The OG image is `public/og.png`.
- Fonts: Geist Sans (display/body/UI) and Geist Mono (technical labels),
  self-hosted from the official `geist` package through `next/font`. Keep
  display tracking at -0.036em or looser. The OFL notice lives in
  `docs/licenses/geist-OFL.txt`.

### Design system

- The current V3 marketing design authority is DESIGN.md and the approved
  Service Anatomy composition. Product scope and qualification are in PRODUCT.md.
  These take precedence over superseded visual references. The active
  implementation lives in src/styles/tokens.css, src/app/globals.css, page
  stylesheets and their React components. Superseded visual authorities have
  been removed. Files under docs/reference-designs/ provide context for design
  research and attribution.
- The approved Petrol & Copper palette has complete light and dark themes.
  Brand accents remain distinct from healthy, failed, warning, pending approval
  and unknown operational states. src/styles/colors.css and DESIGN.md define
  the current values; do not reintroduce the superseded cobalt palette.
- Use the established Sentrune rune mark. Geist Sans serves display, body and
  interface text. Geist Mono is for identifiers, commands, timestamps and other
  concise technical details.
- Design tokens are centralized in src/styles/tokens.css,
  with semantic colors in src/styles/colors.css. Base typography,
  shared containers and focus behavior live in src/app/globals.css. Page-specific
  composition belongs with its page CSS. The fluid container currently tops out
  at 1360px and the shared header grows when enlarged text needs to reflow.
  Treat tokens as the source of
  truth instead of duplicating values.
- Keep page compositions distinct. The homepage owns product value, specialist
  coordination and the short architecture introduction. Product owns Manager,
  Frontier, Edge, platform boundaries and the interactive workbench. How It
  Works owns the complete incident journey and recovery outcomes. Features owns
  capability discovery, requirements and limits.
- Reuse existing incident, authorization and verification surfaces where they
  fit. Inspect current components before creating alternatives. Do not force
  all content into cards or a repeated section template.
- The /changelog/ page is the only public location for product-change history.
  Do not turn marketing pages back into a development status report.

### Client JS and motion

- Default to Server Components. Keep client behavior scoped to real interactions
  such as navigation, theme selection, the Product workbench, the incident
  journey and capability search/filtering.
- Prefer CSS-first motion. Every motion effect must respect
  prefers-reduced-motion. Avoid avoidable layout animation and transition: all.
- Keep interactive state shareable where useful. Product workbench tabs use the
  view query parameter; capability search and job filters use q and job. Preserve
  keyboard navigation and browser back/forward behavior.

### Accessibility and quality

- Semantic HTML, one `<h1>` per page, visible `:focus-visible` outlines, labelled
  icon buttons, decorative icons `aria-hidden`, keyboard-operable menus/tabs.
- No horizontal overflow at 390/768/1440/1920. Use `min-w-0` on flex/grid
  children that hold long technical strings.
- Text contrast must pass WCAG AA in both dark and light bands. The light band
  overrides tokens via `[data-tone="light"]`; check tinted surfaces, not just the
  page background.
- Keep technical labels legible; do not go below 9px for meaningful text.

### Verification before calling work done

```bash
pnpm lint
pnpm build          # must produce out/ without errors
```

- Use external Playwright + Chromium (already on the machine) for screenshots at
  390, 768, 1440 and 1920; do not add them to project dependencies.
- Check: overflow (`scrollWidth === clientWidth`), console errors, keyboard tab
  order, mobile menu + Escape, workflow tab arrow keys, FAQ `<details>`, reduced
  motion, canonical/OG tags, internal links.
- Lighthouse remains deferred until the owner explicitly requests it. Historical
  scores are not acceptance evidence for the current V3 build. When requested,
  measure the static export with production cache headers and report actual
  scores with their environment and scope.

### Boundaries

- This is the public marketing website repository:
  `github.com/sentrune/website`. Do not add product control-plane, Edge agent or
  customer console code here.
- Do not modify any separate Sentrune product repository from this project.
  Reading product material for factual copy is allowed when access exists;
  writing is not.
- Do not deploy, publish, push or open PRs without explicit owner authorization.

