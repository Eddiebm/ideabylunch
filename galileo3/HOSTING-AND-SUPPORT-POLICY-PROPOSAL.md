# Forge hosting and support policy: proposal for future customers

For founder approval. **It applies only to customers who buy after you adopt it. Nothing changes for existing projects or agreements, and the terms page is not edited here.** Costs marked **E** are estimates; **U** unknown.

## What the terms and code promise today (V)

- 100% is paid before the build; no refunds after acceptance; two revision rounds before publishing; a free fix within 14 days if delivery does not match the proposal.
- The site stays up with no end date: nothing turns a hosted site off, and the monthly plan that would pay for it is not offered.
- Every build, regeneration and edit keeps a full copy of the site, forever. Uploaded photos stay "until you ask us to delete them". Nothing prunes either.
- No promise of uptime, response time or results; liability is capped at 12 months of payments.
- Revision rounds are promised but not counted by the code. Only a spending check limits them.

## What each open-ended promise costs

| Obligation | Cost today | At 100 customers, 3 years later | Funded by |
|---|---|---|---|
| Hosting one site as its own small Worker | **U** (likely cents a month; per-account script limit unknown) | 100 sites forever; a per-account script ceiling may block publishing | Nothing, after the sale |
| Stored versions (about 36 KB each, measured: 106 versions use 3.8 MB) | **E** negligible now | With unlimited versions, a heavy editor could add hundreds; at a few hundred customers the free database allowance (**U** exact limit) is likely to be passed | Nothing |
| Uploaded photos (up to 32 MiB a project) | Free tier today (0 stored) | Up to about 3 GB at 100 full projects (**E**); whether that stays inside R2's free allowance is **U** | Nothing |
| Revisions beyond two rounds, regenerations | A whole-page regeneration is about $0.13 (Opus, measured) plus a re-check | Uncounted: a customer could regenerate repeatedly | Nothing, except the spend gate |
| Support | About $0.01 to $0.02 an AI answer; your time is **U** | Grows with customers | Nothing |
| Refund or chargeback | The price ($799) plus a dispute fee (about $15 at Stripe's published rate, **U** for you) | Uncapped by policy | Nothing |

## Proposed policy (options; you choose)

### Hosting
- **Option A (recommended): 12 months of hosting included, then a small annual hosting plan.** At month 11 and month 12 the customer is emailed. If they do not renew, the site goes offline after a 30-day grace period, stays stored for 90 days, and they can export it at any time. This turns an unfunded forever-cost into a funded one. Price of the plan: your decision.
- **Option B: hosting included while the monthly plan is active.** Simplest to explain; needs the monthly plan switched on.
- **Option C: lifetime hosting for the package price.** Keeps today's behaviour; the cost grows with every customer and is never funded.
- In all options the customer **owns the site and can export it** (the published page and its files) at any time, so a lapse never traps their work.

### Stored versions
- Keep the published version and the last 10 drafts; delete older ones after 90 days. Keep the record of what was published and when (the hash already stored), because it is the evidence in a dispute.

### Revisions
- Count rounds in the code. Each round allows one set of changes and up to 3 regenerations. More rounds are paid for or come out of a monthly allowance. This also keeps every customer inside the cost ceiling.

### Maintenance
- State plainly: the package delivers a finished site. Content updates and new features after the included revisions are not owed unless a plan covers them. A static site needs no security patching.

### Support
- AI answers first. A person replies "when we can", with no response-time promise until you have staff to meet one. Put that in writing so no one assumes a deadline.

### Refunds and chargebacks
- Keep "no refunds after acceptance" and the 14-day fix promise. Add a short, clear statement descriptor, keep the proof that a customer accepted the terms and received a published site (the acceptance and publication records already exist), and email a delivery confirmation. **Suggested protection:** hold back a small share of each sale, for example 5%, in a refund reserve until the dispute window passes. The percentage is yours to set.
- Registering the Stripe refund and dispute events on the live endpoint, and adding Paystack refund and dispute handling, comes first, otherwise Forge cannot see a lost dispute (see the verification paper).

## Financial implications in one line each
- Today every sale creates unfunded forever-obligations; Option A funds hosting from year 2 and caps storage.
- Revision counting caps AI cost per customer at a known amount.
- A refund reserve turns an uncapped chargeback risk into a planned cost.
- None of this needs a new subscription. The only possible new cost is a database plan if stored data passes the free allowance, which version pruning delays.

## Not retroactive
No existing customer, tester or published project is changed. If you want to apply anything to them, that is a separate decision, with notice.
