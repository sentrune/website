# Sentrune V3 — NEON handoff

## Recovery identity

- Repository/worktree: `/home/dhan3713/sentrune-v3`.
- Existing branch: `design/sentrune-v3-independent`.
- Remote: `origin`, `https://github.com/sentrune/website.git` (unchanged; no push).
- Accepted implementation commit: `fbf70aba39d72a648d5c86fc5ad96d2ee8f252f0`.
- Final checkpoint: annotated local tag `sentrune-v3-pre-neon`; obtain its exact commit SHA with `git rev-parse 'sentrune-v3-pre-neon^{commit}'`. The final documentation commit includes this handoff only. Acceptance records remain available locally and uncommitted, as requested when archival work was stopped.
- Full pre-curation snapshot: `/home/dhan3713/sentrune-v3-snapshots/pre-neon-20261216T194543Z/workspace.tar.gz`, with manifest and original Git statuses. Existing tracked, untracked and ignored local authoring work is preserved. Regenerable dependencies/build outputs are excluded.
- No additional archive, Git bundle or evidence package is created. Uncommitted audit/implementation records and excluded local artifacts remain available for the next session.

## Accepted design and product decisions

Service Anatomy is the primary art direction, Relay explains conditional specialist coordination, and Time Study explains continuous operations/recovery. Preserve the centered homepage, rune, Geist Sans/Mono, Petrol & Copper light/dark palette and neutral Console surfaces. `DESIGN.md`, `PRODUCT.md`, `AGENTS.md`, `src/styles/colors.css` and `src/styles/tokens.css` are current authorities; older Astra/cobalt material and rejected hardware-like concepts are historical only.

Product Checkpoint A, including its last focused polish, is owner-accepted as the current baseline. Preserve its application sidebar/frame, conversation-first everyday AI Engineer, resource mentions, composer, secondary Session context, disclosed tool/evidence details and dimensional figures. No further visual change is requested in this checkpoint session. The latest portable Product comparisons are in `docs/implementation/product-visual-recovery/checkpoint-a-polish/index.html`.

The product narrative combines continuous awareness/monitoring, everyday resource-aware infrastructure assistance, and autonomous investigation with human-authorized changes and independent recovery checks. All public simulations use synthetic data and fixed local responses. No model, operational API or customer infrastructure is contacted. Preserve partial/unavailable evidence, refusal, expired/invalid authorization, failed/inconclusive recovery, audit continuity, focus return and other accepted negative outcomes.

All 36 whole-site audit findings are accepted as the functional baseline. Their resolution register is `docs/implementation/v3-whole-site/RESOLUTION-REGISTER.md`; the claim register, documentation review manifest and independent acceptance report sit beside it. Technical acceptance does not grant whole-site visual or production approval. The earlier whole-site screenshot index predates Product's visual recovery.

## Implementation map

Next.js 16.5 App Router, React 19, strict TypeScript, Tailwind v4 and pnpm. `output: "export"`, trailing-slash routes and unoptimized static-compatible images produce `out/`. No server runtime, extra framework or new dependency was introduced.

- `src/app/`: marketing routes, shared layout, utility/404 pages and `/docs/` shell/routes.
- `src/anatomy/`: approved homepage illustrations, Relay, Time Study and interactive Engineer experiences.
- `src/platform/`: current Product conversation/discovery/specialists, ten-stage journey, Features and Security interactions. Product uses `product.css` plus its scoped `product-refinement.css`.
- `src/documentation/`: fifteen source-backed guides, navigation/search, articles and customer task handoffs.
- `src/atlas/Chrome.tsx`, `src/atlas/secondary/`: active shared chrome and selected secondary utilities. Historical filenames are not instructions to restore the rejected Service Atlas design. Older unused tracked components remain preserved.
- `src/config/site.ts`, `capabilities.ts`, `commercial.ts`: public destinations, capability/availability scope and commercial assumptions. Rebuild after changing build-time public configuration.
- `scripts/filter-export.mjs`: removes internal design-lab files from the default export. `scripts/preview.mjs`: local static preview with routing/404/cache behavior.

## Known limits and next-owner considerations

Product's desktop context rail is intentionally quiet for short examples; expanded raw tool data is necessarily technical. Mobile uses local disclosure rather than a compressed three-column Console. Service Anatomy figures already meet the current brief and were left intact in the final polish.

Security retains the technically qualified implementation; its separate visual refinement and a justified remaining-site consistency pass were not started under Checkpoint A. Do not interpret this handoff as permission to redesign the homepage or change the palette. Browser automation and contrast samples do not establish comprehensive assistive-technology, physical-device/Safari or native text-only-zoom certification. Axe incomplete layered-contrast checks remain explicit review limits.

Keep `docs/implementation/v3-whole-site/APPLICATION-ENGINEERING-HANDOFF.md` private and separate. E01–E07 concern legacy transport/downloader paths, internal protection after TLS termination, effective privileges, audit coverage/durability, provider/specialist qualification and Console responsiveness. They are source observations requiring separately authorized engineering verification, not confirmed deployed vulnerabilities. Do not claim mTLS, universal encryption/redaction/least privilege, residency, retention guarantees or automatic rollback.

## Publication blockers and boundaries

Replace the intentional `pilot@sentrune.example` placeholder with a verified working private destination (`NEXT_PUBLIC_CONTACT_EMAIL` or approved HTTPS `NEXT_PUBLIC_CONTACT_URL`). Set the official `NEXT_PUBLIC_SITE_URL`; optional `NEXT_PUBLIC_APP_URL` enables configured Console access. No official origin or actual Console URL has been established by this work. `.env.example` is public configuration only; never put secrets in `NEXT_PUBLIC_*` values.

Confirm guided pilot scope, distribution/enrollment/update/exit procedures, effective Edge permissions, configured models/workers and their qualification, evidence-processing destinations/data terms, and commercial evaluation terms. Public pricing, signup, checkout and billing are not available. Company Account policy and workspace usage attribution are distinct. No invented prices, SLAs, certifications, deployed-security guarantees or unrestricted autonomous changes.

Do not modify `/home/dhan3713/sentrune-website` or `/home/dhan3713/opskeeper`. Preserve their independent work. Do not push, merge, open a PR, deploy, publish or remediate application engineering findings without owner authorization. Use globally installed Impeccable for future design work; do not reinstall skills into this project or compact/overwrite canonical guidance without approval.

## Verification and local recovery

The checkpoint reran these commands successfully:

```sh
pnpm build
pnpm exec tsc --noEmit
pnpm lint
git diff --check
git diff --cached --check
```

Lint exits with zero errors and 93 existing warnings in excluded project-local Impeccable scripts. `docs/implementation/pre-neon-checkpoint/VALIDATION.md` records the scope; raw logs live beside the snapshot. Existing whole-site and Product rendered/negative-state evidence is preserved without claiming it was rerun here. Lighthouse remains deferred until explicitly requested.

`pnpm dev` binds `0.0.0.0:3100`. `pnpm preview` serves the static export on `0.0.0.0:4173`; existing review scripts expect port 4193 (`PORT=4193 pnpm preview`). External Playwright/Chromium and axe paths in review scripts are machine-specific and are not project dependencies. This worktree has non-cone sparse checkout; explicit reviewed documentation staging can require `git add --sparse`. Do not reset or disable sparse checkout merely to stage files.

Inspect the recovery point with `git show --no-patch sentrune-v3-pre-neon` and `git status --short`. Audit/implementation records and screenshot evidence remain local and uncommitted; preserve them for the next session. Do not reset a dirty checkout to inspect the tag.

## Final design acceptance checkpoint

- **Status:** Design frozen and accepted on `design/sentrune-v3-independent`. Pre-Neon recovery tag `sentrune-v3-pre-neon` remains intact; uncommitted local audit/implementation records (`docs/audits/`, `docs/implementation/`) and screenshot evidence remain preserved locally. No push, merge, deployment or additional archives created.
- **Refinements committed:**
  - **Homepage AI Engineer (`src/anatomy/Engineer.tsx`, `src/anatomy/engineer.css`):** Conversation-first preview matching Product visual primitives (`@web-01` mention chip, user/assistant hierarchy, concise evidence strip, expandable `get_host_processes` tool activity, chat-style composer, fixed-reply disclosure on edited submissions, unavailable-sample state, and quiet `Session context` rail).
  - **Product architecture (`src/app/product/page.tsx`, `src/platform/product-refinement.css`):** Connected 5-column Manager–Frontier–Edge flow with Relay-geometry directional connectors (`Authenticated routing`, dashed `Outbound TLS` initiated by Edge) and an explicit Sentrune control plane vs customer Linux infrastructure boundary, stacking vertically at `<=880px`.
  - **Security (`src/platform/SecurityConnection.tsx`, `src/platform/security.css`):** Added a 4-property verified-boundary strip (`Outbound initiation`, `Verified TLS`, `Bound identity`, `Local enforcement`) synchronized with the 5-stage lifecycle tabs and refusal controls.
  - **How It Works (`src/platform/JourneyExperience.tsx`, `src/platform/journey.css`):** Added mobile (`<=600px`) stage progress bar (`Stage N of 10`, remaining count, human-gate marker), inline `Previous` / `Next` controls inside the stage record, and horizontal `.journey-stage-list` scroll synchronization when changing stages.
  - **Features (`src/platform/features.css`):** Quieter borderless inline disclosure trigger on capability entries, retaining bordered panels only when expanded.
  - **Unchanged pages:** Docs, Pricing, Early Access and Changelog verified clean and left unchanged.
- **Targeted acceptance checks:**
  1. Home and Product AI Engineer consistency verified (unsent edits, submitted edits with fixed/recorded-sample disclosures, follow-ups, unavailable evidence, tool activity, focus return).
  2. Mobile How It Works (`390x844`) stage navigation, progress bar, inline/bottom/URL/Back synchronization, horizontal tab-strip centering, and terminal recovery actions verified.
  3. Security mobile (`390x844`, light and dark) readability, 4-property strip, all 5 stages + refusal toggles, and F11 opacity contrast verified.
  4. Manager, Frontier and Edge responsibilities, outbound direction and ownership boundaries confirmed consistent across `/`, `/product/`, `/security/`, `/features/` and `/docs/platform/architecture/`.
  5. Targeted regression checks confirmed all 36 accepted audit resolutions remain intact (including F01/F26 enlarged text, F11 opacity, F12 focus return, F13–F15 state continuity, F20 unconfigured Sign in, F21 Pricing disclosure, F23 `q=pause` search ranking, F32 Changelog, F36 `/design-lab/` 404).
  6. **Responsive coverage discrepancy clarified and closed:** The earlier 60-combination run (`verify_all.py`) tested 10 routes × 4 viewports (`390`, `768`, `1440`, `1920`) with both light and dark only at `390` and `1440`, and light-only at `768` and `1920` (10 × 6 = 60, omitting `768` dark and `1920` dark). The final acceptance pass verified all **80/80** route × viewport × theme combinations with `0` overflow, `0` console/page errors, exactly `1` `<h1>`, and valid canonical/OG metadata.
- **Final validation:** `pnpm exec tsc --noEmit`, `pnpm build` (33 static routes, `design-lab` excluded), `pnpm lint` (0 errors; 93 pre-existing warnings in `.agents/skills/impeccable/scripts/`), and `git diff --check` all passed. Full-page captures of the 5 changed routes (20 PNGs, desktop 1440 & mobile 390, light & dark) are in `/tmp/opencode/sentrune-v3-final/fullpages/`.
- **Remaining publication blockers:** Unchanged from the Publication blockers and boundaries section above (replace `pilot@sentrune.example`, set official `NEXT_PUBLIC_SITE_URL` and optional `NEXT_PUBLIC_APP_URL`, confirm pilot scope/procedures/permissions/models/data terms, and run Lighthouse if requested before production release).
