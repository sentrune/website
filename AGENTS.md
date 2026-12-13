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

- All colour, type, spacing, radius, shadow and motion tokens live in
  `src/styles/tokens.css`; base/type utilities live in `src/app/globals.css`.
  Use semantic utilities (`bg-base`, `text-ink-2`, `border-line`, `text-accent`)
  rather than raw hex values.
- One controlled accent: steel cobalt. Amber is reserved for a pending human
  gate, so approval never looks like an authorized action. Operational colours
  `ok`, `warn`, `crit` and `info` remain reserved for status.
- Use the real Sentrune rune mark (monochrome accent), not a new logo.
- Layout primitives: `Container`, `Section`, `SectionHeading`, `PageHero`,
  `Button`, `Badge`, `Card`, `FinalCTA`.
- Reuse `WorkflowStepper`, `IncidentConsole`, `InfrastructureTopology` and
  `AuthorizationEnvelope`; do not fork copies.
- Maximum content width 1200px, 64px header, 13px card radius. Do not turn every
  block into a rounded card.
- Content lives in `src/content/*`; site/nav metadata in `src/config/*`.
  Keep page-specific prose in page files, shared data in content modules.
- Page ownership: Homepage introduces the coordinated AI team; Product explains
  the platform and architecture; How It Works owns the ten-stage workflow;
  Features owns the capability reference. Do not re-expand one page into another.
- The `/changelog/` page is the only public location for product-change history.
  Do not turn marketing pages back into a development status report.

### Client JS and motion

- Default to Server Components. Client components are limited to navigation,
  the mobile menu, the incident journey and the orchestration console unless a
  new interaction requires it.
- CSS-first motion. The only site-wide entrance is the hero's `animate-rise`.
  No scroll-reveal animations. Use Motion for React only if a stateful
  demonstration genuinely needs it.
- Respect `prefers-reduced-motion`; animate transform/opacity, never
  `transition: all`.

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
- Run Lighthouse against a static server with production cache headers; report
  measured scores, not expectations. Final build: all eight routes scored 100
  for accessibility, best practices and SEO. Performance varied 63–95 under
  concurrent local services (homepage repeated runs 67–94), so re-measure on an
  idle host rather than quoting a fixed score.

### Boundaries

- This is the public marketing website repository:
  `github.com/sentrune/website`. Do not add product control-plane, Edge agent or
  customer console code here.
- Do not modify any separate Sentrune product repository from this project.
  Reading product material for factual copy is allowed when access exists;
  writing is not.
- Do not deploy, publish, push or open PRs without explicit owner authorization.

