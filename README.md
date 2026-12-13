# Sentrune — Autonomous AI Infrastructure Engineer

<p align="center">
  <img src="src/app/icon.svg" width="76" height="76" alt="Sentrune rune mark">
</p>

**Your infrastructure deserves more than alerts.**

Sentrune is an autonomous AI infrastructure engineer for applications, services
and infrastructure running on Linux. It monitors for failures, investigates
incidents with evidence and root cause analysis, and executes only
human-approved remediation — then verifies recovery.

[What it does](#what-sentrune-does) ·
[Why it exists](#why-it-exists) ·
[Capabilities](#capabilities) ·
[Architecture](#architecture) ·
[Security](#security-principles) ·
[Availability](#availability) ·
[Development](#development)

## What Sentrune does

Most tooling stops at the alert. Sentrune carries the same incident through one
accountable loop:

```text
detect → evidence → investigate → propose → approve → execute → verify
```

- **Detect.** Deterministic health checks on customer-owned Linux hosts open a
  timestamped incident when a service fails.
- **Collect evidence.** A lightweight Go Edge agent runs bounded, read-only
  diagnostics — systemd state, journal excerpts, ports, processes, HTTP and
  application logs.
- **Investigate.** An AI investigation works from that evidence and returns
  confirmed findings, rejected hypotheses, a probable root cause and a
  confidence level. Observations and inferences stay visibly separate.
- **Propose.** Remediation is a typed, allowlisted action with a target, risk
  and required verification — not free-form shell.
- **Approve.** A human authorizes one action for one target and one time window.
  The proposer cannot approve their own action.
- **Execute.** The Edge revalidates the signed authorization and runs only the
  approved action inside a restricted runner. The control plane never executes
  host commands directly.
- **Verify.** Fresh probes confirm service state, port binding and error rate.
  A successful command is not treated as recovery.

The result is an incident record that shows what was observed, what was
inferred, what a human authorized, what executed and what the evidence proved
afterward.

## Why it exists

Detection is not diagnosis. An alert can tell you that `checkout-api` is down,
but it rarely explains that a unit reloaded, a worker exited or which obvious
explanation the evidence contradicts. At 02:00, an on-call engineer re-derives
context under pressure while the service stays down.

Automating that gap with unrestricted shell access is worse. Restarting the
wrong service can extend an outage. Sentrune is built around a narrower claim:
an investigation can propose, but only a human can authorize, and only fresh
evidence can close the incident.

## Capabilities

- Infrastructure monitoring for Linux, service discovery and deterministic
  incident detection.
- Bounded, read-only diagnostic evidence with size caps, redaction and
  untrusted-output fencing.
- Evidence-grounded AI investigation with confirmed findings, rejected
  hypotheses, provenance labels and a stated confidence level.
- Typed remediation proposals validated against an allowlist and node policy.
- Signed, time-bounded human approval with proposer/approver separation.
- Restricted execution on the Edge; no console-side host command execution.
- Independent recovery verification using fresh probes.
- Append-only, hash-chained audit linking detection, evidence, approval,
  execution and verification.
- Outbound-only Edge connectivity through an authenticated tunnel broker;
  customer hosts need no inbound port.
- Tenant-scoped authorization derived from authenticated claims.

These capabilities have been exercised in a private preview environment. They
are not a claim of general production availability or complete observability.

## Architecture

Sentrune separates authority, connection and execution into three components:

| Component | Role | Responsibility |
| --- | --- | --- |
| **Manager** | Control plane | Identity, workspace-scoped APIs, policy, approvals, storage and audit. Decides what is authorized. |
| **Frontier** | Tunnel broker | Authenticated outbound TLS tunnels between the Manager and Edge. No inbound customer host port. |
| **Edge** | Linux agent | A Go-native systemd service on the customer's host. Collects bounded evidence and enforces node policy during approved execution. |

Manager and Edge both dial outbound through Frontier. The customer keeps
ownership of the Linux estate.

## Security principles

- Tenant identity comes from authenticated claims, never from client input.
- Platform roles and organization roles are separate; proposers cannot approve
  their own actions.
- Approval binds one action to one target and one time window, with an
  authorization hash and signature. Destructive actions can require a second
  signature.
- Execution authorization is time-bounded and nonce-bound, so a captured
  approval cannot be replayed later or against another target.
- The Edge runs allowlisted actions inside a restricted runner and revalidates
  authorization immediately before execution.
- Write actions, approvals and verification results are appended to a
  tamper-evident, hash-chained audit record.
- Enrollment tokens are single-use, time-limited and stored only as hashes.

### What Sentrune does not claim

No SOC 2, ISO 27001 or other certification. No uptime or SLA commitment. No
automatic rollback. No fully unsupervised remediation. No complete metrics,
logging or tracing collection. A failed verification returns the incident for
human review.

## Availability

Sentrune is available today through a **scoped pilot by invitation**, onboarded
with the Sentrune team. Evaluation begins in a non-production environment with
synthetic incidents before any production write access is considered.

- Public self-serve signup is not open.
- Checkout, invoices and commercial billing are not implemented.
- Standalone shared-worker capacity is not offered.
- Customer-owned AI workers and bring-your-own providers are planned, not
  available.
- Pilot investigations are team-managed.

The planned commercial hierarchy is **Company Account → Workspaces**: a Company
Account owns the commercial relationship, and workspaces group hosts, monitors,
incidents and usage.

The incident walkthrough on the website is synthetic and visibly labelled. It is
not live telemetry or a customer incident.

## This repository

This repository contains the **public marketing website only**. It does not
contain the Sentrune Manager, Frontier, Edge agent or customer console, and it
does not call them.

- Website: [github.com/sentrune/website](https://github.com/sentrune/website)
- Stack: Next.js App Router, React 19, TypeScript strict, Tailwind CSS v4,
  pnpm, static export to `out/`.

## Development

Requirements: Node.js 20+, pnpm 11.

```bash
pnpm install
pnpm dev       # http://localhost:3100 (binds 0.0.0.0)
pnpm lint
pnpm build     # static export to out/
pnpm preview   # serves out/ on http://localhost:4173
```

Configuration is build-time and public. Copy `.env.example` to `.env.local` and
set only what you need:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and robots | `https://sentrune.example` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enables a real `mailto:` early-access action | unset |
| `NEXT_PUBLIC_CONTACT_URL` | Optional external early-access intake URL when email is unset | unset (falls back to public GitHub inquiry) |
| `NEXT_PUBLIC_DOCS_URL` | External documentation link | unset (hidden) |
| `NEXT_PUBLIC_APP_URL` | External console/sign-in link | unset (hidden) |

The placeholder origin is intentional: no official Sentrune domain has been
established. Replace it before any public deployment.

Detailed local setup — WSL2 and Windows host access, firewall rules, static
preview behaviour, production hosting requirements, project structure, content
rules and QA — lives in [docs/development.md](docs/development.md).

## Content and change notes

- Marketing copy is evergreen and customer-facing. Internal phase identifiers,
  staging milestones and rollout dashboards do not belong on public pages.
- Significant customer-facing product changes belong in
  [`src/content/changelog.ts`](src/content/changelog.ts) and `/changelog/`.
  Preview entries must state their private scope and must never be presented as
  customer releases.
- Public availability facts live in
  [`src/config/capabilities.ts`](src/config/capabilities.ts); commercial
  assumptions live in [`src/config/commercial.ts`](src/config/commercial.ts).
- Design and implementation conventions are documented in
  [`AGENTS.md`](AGENTS.md) and [`docs/astra-design.md`](docs/astra-design.md).

CI runs ESLint and the static build on pushes to `main` and pull requests. No
deployment is performed by this repository.
