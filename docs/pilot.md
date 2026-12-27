# Guided pilot enquiries

The static website works without provider credentials. Public submissions are disabled by default. On a static host without the Worker, the early access dialog explains that online enquiries are unavailable.

## How it works

- The [form](../app/access.tsx) checks availability before displaying fields or loading Cloudflare Turnstile. Both availability and submission require an approved privacy notice, separate launch approval and an open [pilot setting](../README.md#runtime-controls). A draft page cannot enable the form.
- The [Worker](../worker/index.ts) accepts same-origin submissions on the canonical site. It enforces [field limits](../pilot.ts), request size, IP rate limiting and Turnstile verification for the expected hostname and action.
- Resend delivers a plain-text enquiry to a fixed recipient. Visitor input stays in the body. The Worker uses a stable idempotency key for identical retries. The [Resend retry window](https://resend.com/docs/dashboard/emails/idempotency-keys) is independent of message retention.
- Confirmation requires a successful provider response with a message ID. Acceptance for delivery does not establish inbox receipt or pilot admission. After an uncertain result, retry with unchanged details and fresh verification.

## Local verification

Run `pnpm typecheck`, `pnpm build` and `pnpm test`. Playwright serves the static export on loopback for the duration of the tests.

Tests use simulated bindings, verification and email delivery. Keep credentials, enquiry contents and provider responses out of source control, logs and screenshots. See the [website data inventory](website-data.md).
