Here's your optimal Claude Code session prompt:

---

You are about to work on the `ideabylunch` codebase. This is an AI-powered website-building service for small businesses. Users describe their idea (text or voice), and the system generates a live website, logo, and tagline in minutes. It includes a simple dashboard for edits, an optional website audit, and behind-the-scenes tools for customer outreach and referrals. It supports global customers, including Africa-specific payments via Paystack.

The project leverages a comprehensive stack including Anthropic, Express, Google AI, Next.js, OpenAI, PostgreSQL, React, Redis, Stripe, Supabase, Twilio, and Vercel.

**Already Fixed – Do Not Re-address:**
*   Neon database connection issues.

**Critical Issues – Focus Here First:**

Address the following severe vulnerabilities, prioritizing them in the order listed. Where files are specified, consult them directly.

1.  **Stripe Webhook Signature Verification:** Implement strong signature verification for Stripe webhooks in `app/api/webhook/route.ts`. An absence of this allows attackers to trigger free site generation.
2.  **Client-Side Payment Verification Bypass:** Refactor `app/api/dashboard/[siteId]/update` to enforce server-side validation for the `paid=1` parameter. Relying on client-side checks allows authenticated users to bypass payment for edits.
3.  **Raw HTML Injection (Redis):** Sanitize all HTML content fetched from Redis before rendering via `dangerouslySetInnerHTML` in `app/preview/[slug]/page.tsx`. This is a critical XSS vector if Redis can be manipulated.
4.  **XSS in Email Generation:** Escape all user-supplied data (`name`, `email`, `idea`, `brief`) before interpolating it into HTML email bodies within `app/api/launch/route.ts`. This prevents XSS in email clients.

**High Priority Issues – Follow After Critical Fixes:**

1.  **Magic Link Rate Limiting & CSRF:** Implement comprehensive rate limiting and CSRF protection for `app/api/auth/magic-link`. Prevent email flooding and enumerate valid email addresses.
2.  **Redis Key Injection:** Validate and sanitize the `token` used to construct Redis keys (e.g., `session:${token}`) in `app/api/auth/session` to prevent key space traversal.
3.  **Unauthenticated Video Generation:** Add authentication and rate limiting to `app/api/video/generate`. Prevent unauthenticated callers from incurring PiAPI Kling video generation costs.
4.  **Stripe Checkout Session Rate Limiting:** Implement rate limiting on `app/api/audit/upgrade` to prevent unauthenticated users from creating unlimited Stripe checkout sessions.
5.  **Dependency Vulnerabilities:**
    *   Upgrade `js-cookie` to resolve the prototype hijack vulnerability (GHSA-qjx8-664m-686j).
    *   Upgrade `next` to at least 15.4.5 to fix Image Optimization API vulnerabilities (GHSA-g5qg-72qw-gw5v and GHSA-xv57-4mr9-wg8v).
6.  **Uncontrolled Outreach Trigger:** Implement authentication and rate limiting on `app/api/hunt/outreach`. Prevent unauthorized triggering of bulk email/SMS campaigns (Twilio/Resend costs).
7.  **Predictable Cache Key Enumeration:** Secure the cache key generation in `app/api/taglines` to prevent enumeration of paid taglines.

**Key Standards to Enforce:**

*   **Database:** Use Neon exclusively.
*   **Authentication:** Adhere to the custom JWT implementation, avoiding Supabase Auth