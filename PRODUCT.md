# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing Next.js App Router site, rebuilt in an isolated V3 worktree

## Users

On-call engineers and platform leads responsible for applications and services running on their own Linux infrastructure. They need to understand service health across layers, investigate failures without rebuilding context by hand, and retain control over every change.

## Product Purpose

Sentrune is an autonomous AI infrastructure engineer for applications, services and infrastructure running on customer-owned Linux hosts. It helps operators understand their environment, work through everyday operational questions and investigate failures while retaining human control over changes.

Three complementary customer jobs define the product.

1. Continuous infrastructure awareness and application/service monitoring. Discover what is running, configure the supported checks and sources, and distinguish an observed failure from missing or stale evidence.
2. Everyday AI infrastructure engineering. Ask a resource-aware question, inspect the tools and observations behind the answer, and follow up in the same conversation. A useful question does not require an active incident or a proposed change.
3. Autonomous investigation with governed recovery. Connect detection, bounded evidence collection, relevant specialist work, critique and proposals to human authorization, controlled execution and independent recovery verification.

## Positioning

An AI Engineer alongside the team operating Linux applications and services. Customers gain a clearer view of what is running, less manual reconstruction of diagnostic context and an inspectable basis for their next operational decision. An incident illustrates these capabilities without defining the entire product.

Keep observation, inference, authorization, execution and recovery evidence visibly separate. A narrow snapshot or inventory question may use direct tools. Broader diagnosis may involve relevant specialists. Monitor-triggered investigation follows its own policy and budget. A model answer, persona or worker lease never authorizes a host change.

## Operating Context

Customers onboard customer-owned Linux hosts through a connection initiated outbound by Edge. Manager handles identity, policy, approvals, evidence and audit. Frontier brokers authenticated tunnels. Edge collects permitted diagnostic evidence and enforces the applicable host-side action policy. Server certificate verification, Edge authentication and authorization to act are separate mechanisms.

The configured model path can process permitted evidence outside the customer host. Agree data sources, destinations, redaction limitations and effective host privileges during onboarding. Do not infer private-only processing from an outbound host connection.

Pilot evaluations start with one non-production host and guided onboarding with the Sentrune team. The team confirms supported procedures, model configuration, investigation limits and pause/end responsibilities. The website provides synthetic demonstrations and preparation guides, not access to live operational APIs.

## Capabilities and Constraints

Source-supported mechanisms include service/application discovery, configured collection and monitoring, conversational resource mentions, direct host/process lookups, delegated investigation, bounded evidence and application-error grouping. Governance mechanisms include scoped proposals, authenticated human decisions, target/time-bound grants, host-side enforcement, separate execution receipts, fresh recovery checks and tamper-evident retained audit records when chaining is configured.

Discovering a process is not a saved monitor or a fresh health verdict. The inspected service-monitor path uses a systemd unit, required local port and local HTTP path. Log-source configuration and collected samples are separate from that path. Do not imply generic process-only continuous monitoring from a background-worker discovery example.

A specialist definition describes intended expertise and access. It does not establish participation in a particular run or genuine-provider qualification. Critic and reviewer participation depends on the configured workflow. Company policy, workspace attribution, model funding and worker placement are separate concerns. Company membership does not automatically confer workspace access. A Company Owner can obtain explicit recorded Admin membership within their own Company without transferring workspace ownership.

Diagnostic limits, selected redaction and treatment of logs as untrusted input reduce exposure. They do not establish exhaustive removal of secrets, complete telemetry, prompt-injection immunity or universal isolation. Audit integrity does not establish event completeness, storage durability or recovery.

Sentrune does not promise fully unsupervised remediation, automatic rollback, complete metrics/logs/traces collection, public self-serve signup, published pricing, certifications, uptime commitments or a standalone shared-worker offering. Pilot access is invitation-only, non-production first and team-managed. Customer keys, customer-hosted workers and external web search are not general pilot offerings. A model recommendation is never authorization to act.

## Brand Commitments

Preserve the Sentrune name. Preserve the established rune mark and Geist Sans / Geist Mono typography. Voice is precise, calm, customer-focused, and evidence-led. Keep the incident demonstration labelled as illustrative synthetic data. Public copy stays evergreen and avoids internal phase identifiers and development-status reporting.

## Evidence on Hand

The consolidated audit at `docs/audits/v3-whole-site-2026-12-16/` records current read-only application sources, qualification boundaries and operation of the actual Console frontend with intercepted synthetic responses. That frontend evidence establishes interface semantics, not live backend, provider, authorization or host qualification.

The private claim and article review records under `docs/implementation/v3-whole-site/` connect these sources to affected pages and customer tasks. Reconcile product changes with those records before expanding public claims. No customer logos, testimonials, production screenshots, pricing, launch dates, certifications or performance claims are available for publication.

## Product Principles

1. Evidence precedes inference.
2. Autonomy never authorizes execution.
3. A precise approval binds one action, one target, and one time window.
4. Recovery is proven by fresh verification, not a successful command.
5. Collect the minimum useful diagnostic evidence and keep it attributable.

## Accessibility & Inclusion

Use semantic HTML, one h1 per page, keyboard-operable controls, visible focus states, reduced-motion support, readable technical labels, and responsive layouts without horizontal overflow at 390, 768, 1440, and 1920 pixels.
