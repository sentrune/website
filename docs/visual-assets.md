# Sentrune visual assets and product demonstrations

The public marketing pages use hand-authored React presentations of product
states. Every demonstration uses synthetic data and remains visibly labeled as
illustrative. The assets do not connect to a live customer environment.

## Current surfaces

- Homepage incident workspace: home components in src/components/home/ and the
  shared incident presentation in src/components/surfaces/.
- Homepage specialist orchestration: src/components/home/SpecialistSection.tsx
  and src/components/home/OrchestrationRun.tsx.
- Product architecture and workbench: src/app/product/page.tsx,
  src/app/product/product.css and src/components/pages/WorkbenchTabs.tsx.
- Incident, authorization and verification views:
  src/components/surfaces/IncidentSurface.tsx,
  src/components/surfaces/ApprovalSurface.tsx and
  src/components/surfaces/VerificationSurface.tsx.
- Operational journey: src/app/how-it-works/IncidentStages.tsx and its story
  stylesheet.
- Searchable capability catalogue: src/app/features/CapabilityBrowser.tsx and
  its feature data in src/content/features.ts.

## Data and provenance

- The incident, authorization and verification examples are synthetic. They
  show observations, hypotheses, human approval and independent verification as
  separate states.
- The marketing UI follows the product's documented interaction boundaries,
  but it is not a live product screenshot and has no control-plane connection.
- No customer names, credentials, live telemetry, generated dashboard images or
  fabricated testimonials are used.
- Geist font notices are retained in docs/licenses/geist-OFL.txt. Community
  design-analysis license metadata is retained under docs/reference-designs/.

## Review captures

Astra 3 review captures and Playwright evidence are stored outside the public
asset tree at ~/astra/after3. Keep review captures separate from production assets. Preserve them for owner
review, and only add approved optimized assets to the public website.
