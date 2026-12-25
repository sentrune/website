# Website data inventory

Scope covers the website and [guided pilot form](pilot.md). The customer application is separate. This inventory describes the code in this repository. Hosting, delivery and mailbox settings can affect actual processing.

| Activity | Information and purpose | Handling |
| --- | --- | --- |
| Visit the website | IP address, request URL, time, browser headers and response status for delivery, security and diagnostics | Cloudflare hosting and potential operational logs |
| Choose a theme | Light or dark preference | Browser local storage with no application expiry |
| Explore a demo | Synthetic selections and questions | Page memory, with no questions submitted to an AI service |
| Open early access | Same-origin availability request | No fields or third-party widget when closed |
| Open an enabled form | IP address, browser and connection signals for bot detection and its improvement | Cloudflare Turnstile runs before submission |
| Submit an enquiry | Required name, work email, company and notice acknowledgement. Optional role, approximate Linux server count and intended use | Worker validation, IP rate limiting and challenge verification. No application database or queue |
| Deliver the enquiry | Form details, acknowledgement and a message-derived retry key | Resend delivers email to hello@sentrune.com. The Worker excludes the visitor IP and verification token from the email |
| Correspond by email | Contact details, messages and any attachments for review and replies | Mailbox, correspondence and possible backups |

The website serves fonts and illustrations locally. Its code sets no cookies and includes no advertising or analytics scripts. Cloudflare security settings may affect cookie use. The Worker does not log request bodies, secrets or provider responses. Hosting and email providers may keep separate records.

See the [Privacy Notice](../app/privacy/page.tsx), [Website Terms of Use](../app/terms/page.tsx) and [Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/).
