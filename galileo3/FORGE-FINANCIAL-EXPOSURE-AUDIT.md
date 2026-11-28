# Forge: complete financial exposure audit

Read-only. Prepared 2026-11-28. **No paid calls, purchases, subscription changes, deployments or production changes were made, and no budget has been assumed.** Every figure is tagged:

- **V** = verified from your accounts, the database, or the code's own constants.
- **E** = my estimate, with the reasoning shown.
- **U** = unknown. I did not invent a number.

Sources: Cloudflare, Neon, Resend and GitHub (read-only), Forge's production cost and funnel tables (aggregate counts only, no personal data), the repo's configuration and documents, and the Galileo III ledger.

## 1. What Forge depends on, and how each is billed

| Service | Used for | Billing model | Actual or known cost | Auto-overage? |
|---|---|---|---|---|
| **Anthropic API** | Every model call (copy, directions, fact-check, visual review, support) | Usage | **V** $11.63 recorded since 23 Nov (5 days). **U** the real invoice: the ledger misses failed or aborted calls and some paths (see section 6). **U** whether a spend limit is set in the Anthropic console | Depends on your account settings: **U** |
| **Cloudflare Workers (Forge app, screenshot Worker, support-mail Worker, queue)** | Hosting the app, background builds, cron every 10 minutes | Subscription plus usage | **V (repo)** "Workers Paid, $5 a month" (`docs/ACCOUNT_MOVE.md`). **U** confirmed in the account: the billing API returned a permission error. **V** usage is tiny: about 36,000 requests in 30 days, 160 screenshot requests | Yes, per use beyond what the plan includes; Cloudflare has no hard spending cap on Workers |
| **Cloudflare R2** (client photos) | Photo uploads | Usage, free allowance | **V** 0 photos stored. Max 32 MiB per project by code limit | Yes, beyond free allowance |
| **Cloudflare Browser Rendering** | Screenshots in the visual review (up to 3 per review) | Usage, free allowance | **U** (repo says free tier is slow; paid is faster). Usage tiny: 160 requests | Yes |
| **Cloudflare Queues** | Background builds | Included in paid plan, then usage | **U** price. **V** one queue, retries limited to 1 | Yes |
| **Cloudflare Email Routing** | Inbound support mail | Free | **V** free product | No |
| **Domains: theforgeagency.app and .uk** | The site and email | Annual renewal at Cloudflare Registrar | **V** both expire 2027-11-18, auto-renew on. **U** the price (not in the repo; not retrievable). **E** roughly $25 a year for the pair, by the usual price of these endings; check before relying on it | Auto-renews |
| **Customer-site hosting account** | Each published customer site becomes its own tiny Worker in a separate Cloudflare account (`CF_HOSTING_*`) | Same Cloudflare plan model | **U** the account, its plan, how many sites it holds, and any per-account script limit. A script-count ceiling is a risk to check before many customers publish | Yes |
| **Cloudflare for SaaS (customer custom domains)** | Customers' own domains | Per hostname after a free allowance | **V** switched off (`FORGE_CUSTOM_DOMAINS` unset). **U** price | Yes, if turned on |
| **Neon (database)** | All data | Free plan | **V** Forge's project is on the Free plan: 22 MB stored, about 47 compute-hours this month. **U** exact monthly free limit; on the free plan exceeding it pauses the database, it does not bill you | No: outage risk, not charges |
| **Resend (email)** | Project links, inquiries, alerts, support | Free plan | **V** the Resend account I can see is Free: 3,000 emails a month, 0 sent this month, all 3 domain slots used. **U** that this is the account Forge sends from. **E** low volume | No overage on free; upgrade is a choice |
| **GitHub (private repo, Actions)** | CI, deploy on every push to main, hourly backup tick | Plan-based minutes | **U** your GitHub plan (the permission needed was not granted) and minutes used. Three workflows run | Possible if a paid spending limit is set |
| **Stripe** | Package payments | Percent per transaction | **U** your negotiated rate. **E** published standard rate is 2.9% plus 30 cents per card payment, and a $15 fee per dispute. Docs conflict on whether the account is live or test | Per transaction |
| **Paystack** (NGN, GHS, ZAR, KES) | Local-currency payments | Percent per transaction | **U** your rates. No refund or dispute handling in code | Per transaction |
| **fal.ai (images)** | AI images | Per image | **V (repo)** about $0.003 an image; **V** the saved key currently fails (401), so it is not spending. Not recorded in the cost ledger | Per use |
| **Pexels, Unsplash** | Stock photos | Free | **V** free, key-gated | No |
| **DataForSEO** | SEO keyword data | Per query | **V** inert (no credentials) | No |
| **OpenAI** | Scripts only (video narration), not production | Usage | **U** | n/a |
| **Monitoring / analytics** | none paid | n/a | **V** none found; only Cloudflare observability and Forge's own tables | n/a |
| **OpenRouter (not Forge's)** | Galileo experiments in your IdeaByLunch account | Prepaid credit | **V** Galileo III used $4.42; account shows $156.20 used of $200 credit over its lifetime | No |
| **Your own tools** (Claude plans, dev tools) | Building Forge | Subscriptions | **U** not visible from here, and not Forge-specific | n/a |

## 2. What one prospect costs if they never buy

Today the experience is six deterministic "looks", then a full build for the chosen direction. Because `FORGE_FREE_PERIOD` is on, that full build also runs free for any visitor.

- **Measured (V):** 32 projects in production in 30 days. The 11 with attributed spend averaged **$0.21** (maximum $0.40, about 19 calls). Dividing all recorded spend by projects gives about **$0.36**, but that includes a one-day burst of 346 calls ($7.64) that is not clearly prospect work. Excluding that burst the figure is about **$0.13**. So the ledger supports **$0.13 to $0.36 per prospect**, and cannot narrow it because most free-path calls are not attributed to a project.
- **Not in the ledger (U):** image generation (currently not working), screenshots, and calls that fail but are still billed. The repo's own note says calls per project are "30 or more".
- **Whole-page option 3 (six looks, one complete site for the chosen direction):** adds about **$0.13** to the build, but only for the roughly two thirds who choose a direction, so **+$0.09 a prospect (E)**. Total **$0.22 to $0.45**.
- **Whole-page option 1 (six complete sites):** adds about **$0.81 (E)**, total **$0.94 to $1.17**.

Per-site cost basis: Opus whole-page average $0.115 (range $0.086 to $0.159) plus about $0.013 for fact-check and a re-check, from Galileo III (V). Applied to production as an estimate.

## 3. What one paying customer costs

Price: **V** the configured package price is **$799** (`QUEEN_PACKAGE_PRICE_USD`). The code's default is $2,400, and the documents still say $2,400, so the live number and the written number disagree. The $600-a-month plan is switched off. Africa pricing is $750 for dollar-paying countries, and local amounts in Nigeria, Ghana, Kenya and South Africa. I did not change any price.

**One-time costs per customer (E unless marked):**

| Item | Cost | Basis |
|---|---|---|
| Website build, brand documents, social kit, article, SEO audit | **$0.55 to $1.50** | The repo's own statement (`BRAND_MARKETING_KIT.md`), unverified; 15 to 30 text calls plus 3 to 6 vision calls by the code audit |
| Whole-page site in place of the template site | **+$0.13**, and **+$0.13 per regeneration** | Galileo III. Two revision rounds are promised, so up to about +$0.40 |
| Payment processing | **$23.47** on $799 | Standard published Stripe rate, **U** for your account |
| Support (AI answer per message) | about **$0.01 to $0.02** per message | One 800-token call; human time **U** |
| Publishing (one small Worker per site) | **U**, likely a few cents | Per-script billing not stated |
| Per-project spend ceiling in code | **$6** | `FORGE_PROJECT_MAX_USD`, a read-then-spend check |

**Continuing obligations after a sale (V from the code and terms):**
- **Hosting has no end date.** Nothing turns a site off when payment stops, and no hosting duration is written anywhere. Only the operator can deactivate a site.
- **Data is kept** (every version of the site, uploaded photos) "until you ask us to delete it". Nothing prunes it.
- **Terms promise** two revision rounds and a free fix within 14 days of delivery. The code does not count revision rounds; only the spend gate limits them.
- **No refunds after acceptance**, no uptime promise, no support response time ("as is"). Liability is capped at 12 months of payments.
- **Chargebacks are not capped by policy.** A lost dispute costs the payment plus a fee (about $15 at the published Stripe rate, **U** for you). Code only records and revokes access; it never issues refunds.
- **Customer domains** are the customer's responsibility and are not offered now.
- Stripe's refund and dispute events still need to be registered on the live endpoint (per `FIXME.md`). Paystack has no refund or dispute handling.

## 4. Monthly exposure scenarios

Fixed monthly cost used: **$7 (E)** = $5 Cloudflare plan (repo-stated) + about $2 for domains. Everything else at current usage is free tier (V). Prospect cost uses the ranges above; customers use $799 and a 2% prospect-to-customer rate, which is an **illustration, not a forecast: no one has paid yet, so conversion is unknown (U)**. Per paying customer I use $23.47 payment fee, $0.70 to $1.90 fulfilment, plus 50 prospects of acquisition cost. Human time, tax and refunds are excluded.

**No customers (monthly cost):**

| Prospects | Current system | Whole page, option 3 | Whole page, option 1 |
|---|---|---|---|
| 0 | $7 | $7 | $7 |
| 10 | $8 to $11 | $9 to $12 | $16 to $19 |
| 100 | $20 to $43 | $29 to $52 | $101 to $124 |
| 1,000 | $137 to $367 | $227 to $457 | $947 to $1,177 |

**With paying customers (whole page, option 3, 2% conversion, illustration):**

| Paying customers | Total cost | Revenue at $799 | Cost per customer |
|---|---|---|---|
| 1 | $42 to $55 | $799 | $35 to $48 |
| 10 | $357 to $487 | $7,990 | $35 to $48 |
| 100 | $3,507 to $4,807 | $79,900 | $35 to $48 |

## 5. Maximum exposure under the current system

**What the configured limits would allow (E, using code defaults):**

| Limit | Daily ceiling |
|---|---|
| Customer actions (journey), read-then-spend so concurrent requests can overshoot | $25 |
| New projects: 15 a day at up to about $0.40 | $6 |
| QUEEN agent tasks | $5 |
| Forge agent | $3 |
| Prospect research | $3 |
| **Sum** | **about $42 a day, about $1,260 a month** |

**What the code does not limit:**
- `/proposal`, `/presentation` and `/binder` run a model call on **every page view, with no rate limit, no spend check and no caching**. Each costs about $0.03 to $0.04 (E). Anyone with one valid project link could request them in a loop. Only Anthropic's own rate limit (**U**) stops it. At an illustrative 10 requests a second the cost would be about $1,260 an hour. This is the largest single exposure I found.
- Free-path generation with a rotating IP: the 15-a-day cap counts projects, not money, and is check-then-insert.
- Calls that time out after Anthropic billed them are not recorded; fal images and screenshots are not metered; there is **no monthly limit** anywhere.
- Cloudflare charges per use beyond the plan with no hard cap, so a request flood costs money (small per million requests, but unbounded).
- A runaway loop in the queue is bounded by one retry and a maximum of two attempts.
- Provider billing alerts: not a control, because they report after the money is spent.

## 6. Cost of the Galileo improvements

| Item | Cost | Needs new payment? |
|---|---|---|
| Building the whole-page route, the fact-check repair and the tests | Development time only | **No**: uses the existing Worker, Anthropic account and database. A small HTML parsing library would be free. |
| Running it (about $0.13 a site, $0.13 per regeneration) | Variable AI cost | Only as customers or prospects use it |
| Regression runs with real Opus on the three Galileo briefs | **E $1 to $2** per full run | Optional; I have not run any |
| Circuit breaker and cost-attribution fixes | Development time; no AI cost to build or test | **No** |
| Bot challenge on the start form | Free (Cloudflare Turnstile is free) | **No** |
| Adding GPT-6.2 Astra later | New provider account and billing | **Yes**, deferred |
| Turning on customer custom domains | Per-hostname charge after a free allowance (**U**) | **Possibly** |
| Raising Anthropic spend limit, or a larger Cloudflare or Neon plan | Not needed at current usage | No |

**Genuinely necessary additional money to implement Galileo's findings: $0 in subscriptions. The only spend is AI usage, and I recommend you cap testing at an amount you choose (a few dollars covers it). I have assumed none.**

## 7. Existing limits, and whether they really stop spending

| Limit | Actually prevents spend? |
|---|---|
| 15 project starts a day, 3 per IP per 10 minutes | Partly: limits how many, not dollars; not atomic |
| $6 per project | Weakly: reads spend first; many calls are unattributed so it undercounts |
| $25 a day for customer actions | Weakly: read-then-spend; excludes the start form and the three documents |
| $5 a day for agent tasks | **Yes**: atomic reservation, but only for QUEEN agent tasks |
| $3 a day each for the Forge agent and prospect research | Mostly yes within those features |
| Payment gate | **No**, bypassed by the free period |
| Provider-side limits | **U**: check the Anthropic console |

**Recommended enforceable controls** (design only, from the paper I sent): atomic reserve-before-spend on every paid call through the existing fetch wrapper; global daily and monthly ceilings; per-project, per-visitor, per-IP and per-email limits; a per-purpose model allowlist so nothing silently moves to a dearer model; automatic suspension with manual-only reopening; counting failed, retried and repaired calls; caching and gating the three document pages; a bot challenge and verified email before the costly step; alerts as a backstop. **Outside the code, and your decision:** set a hard monthly limit in the Anthropic console, enable Cloudflare billing notifications, and check your GitHub spending limit is zero.

## 8. The nine answers, plain English

1. **What does Forge cost every month now?** About **$7 a month fixed (V/E)**: $5 for the Cloudflare plan if that is what you pay, and domains. Database and email are free plans. On top of that is AI use: $11.63 recorded in the last 5 days, mostly testing and one burst. Your real Anthropic invoice I cannot see.
2. **What if nobody buys?** The fixed $7, plus about **$0.13 to $0.36 per prospect** today. A hundred prospects is about $20 to $43 a month. A thousand is about $137 to $367.
3. **What does one prospect cost?** **$0.13 to $0.36 measured**. With whole-page for the chosen direction, **$0.22 to $0.45**. With six complete sites, about **$1**.
4. **What does one paying customer cost?** About **$25 to $26 to fulfil** (mainly the $23 payment fee), plus acquisition. At a 2% conversion that is **$35 to $48 in all**, against $799 revenue. Human time is not included.
5. **Continuing obligations after a sale?** Hosting with no end date, stored data with no clean-up, two promised revision rounds, a 14-day fix promise, support with no deadline, and dispute losses. No monthly plan is sold now, so nothing is paying for the hosting after the sale.
6. **Worst case?** Configured limits allow about **$42 a day, about $1,260 a month**. The code does not limit repeated page views that call the model, nor Cloudflare request floods, nor a month of slow abuse, so **the true worst case is not capped by Forge's code**. Only Anthropic's and Cloudflare's own limits bound it, and those I cannot read.
7. **What can I eliminate or reduce?** Turn off the free period so the complete site waits for payment (largest saving, changes the promise, your decision); cache and gate the three document pages; set a hard monthly limit at Anthropic; delete the leftover test database branches; consider a hosting-duration policy. The fal key is dead, so no image cost there.
8. **Can Forge become self-sustaining?** On paper, **yes, very easily**: one $799 sale pays the $7 fixed cost for over 100 months and the model cost of about 2,000 prospects. Break-even conversion is about **0.03% today and 0.14% even with six complete sites**. The caveats are large: **no one has paid yet**, payments may still be in test mode (documents conflict), the price is inconsistent ($799 live, $2,400 in code and documents), and your time and refund risk are not in these numbers.
9. **How much additional money is genuinely necessary to implement Galileo's findings?** **$0 in new subscriptions.** The work uses what you already pay for. The only money is AI usage while testing and running it, which I recommend you cap at an amount you choose. I have not assumed one.

## 9. What I could not see (unknowns)

Anthropic invoice and limit settings; Cloudflare billing and the hosting account's plan and site count; Stripe and Paystack account rates and live or test status; GitHub plan and minutes; Resend account used by Forge; domain renewal prices; your own tool subscriptions; human support time; actual conversion (no payers yet).
