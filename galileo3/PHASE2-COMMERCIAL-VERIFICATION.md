# Forge commercial verification (Phase 2)

Read-only. Prepared 2026-11-28. I did not start any real or test transaction, change any price or any customer commitment, or modify production. **V** = verified from an account, the database or the code. **U** = unknown.

## 1. Are Stripe and Paystack really configured?

| Check | Result |
|---|---|
| Stripe secrets on the live Worker | **V** `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are set (names only; values not read) |
| Paystack secrets on the live Worker | **V** none. No Paystack key is set for any currency, so **customers in Nigeria, Ghana, Kenya and South Africa cannot pay online today**; the app's own note says local-currency payment is not offered until a currency has a key |
| Stripe webhook events ever received | **V** **zero** (`stripe_events` is empty). The webhook has never fired: no payment, live or test, has completed through the live endpoint, or the endpoint is not registered |
| Payments recorded | **V** 0 of 32 projects have `paid_at`; $0 revenue |
| Is the Stripe key live or test? | **U**. The repo's two documents disagree (`GO_LIVE_CHECKLIST.md` says live, `OPERATIONS_READINESS.md` of 26 Nov says test mode). A key's mode cannot be read without making a call, which I did not do |
| Refund and dispute events registered | **U**. `FIXME.md` says three events (`charge.refunded`, `charge.dispute.created`, `charge.dispute.closed`) still need adding to the live endpoint; Paystack has no refund or dispute handling at all |
| Local-currency retainers | Not offered by code (arranged by email); the dollar retainer is switched off (`FORGE_SHOW_RETAINER` unset) |

**What would settle it, and needs your approval:** (1) you confirm the key mode and the registered webhook events in the Stripe dashboard (I cannot see it); (2) one payment in Stripe **test mode** on the staging environment, with a test card, which moves no money; (3) only after that, and only with your approval, a real small payment. I have not done any of these.

## 2. The $799 package price and the regional prices

Effective prices computed from the code with the live configuration (`QUEEN_PACKAGE_PRICE_USD=799`):

| Where | Package | Monthly plan | Note |
|---|---|---|---|
| United States, United Kingdom, Canada, everywhere not listed | **$799** | $600 (not offered) | Matches the $799 you described |
| Nigeria | ₦750,000 | ₦150,000 | |
| Ghana | GH₵8,500 | GH₵1,500 | |
| Kenya | KSh 120,000 | KSh 20,000 | |
| South Africa | R14,000 | R1,500 | |
| Other English-speaking Africa | $750 | $150 | |

**Three inconsistencies, not changed:**
1. The code's default price is $2,400, and the pricing document and brand brief still say $2,400. Only the live configuration says $799. Anything that reads the default (a fresh environment, staging, a script) would quote $2,400.
2. The Africa prices were set against the old $2,400 price and were not updated when the price became $799. At the document's indicative exchange rates, Kenya (about $930) and South Africa (about $850) now cost *more* than the $799 US price, Ghana (about $730 to $810) is about the same, and the dollar Africa price ($750) is only 6% below. Only Nigeria (about $520 to $550) is still a clear local discount.
3. `AFRICA_PRICING.md` gives different Kenya and South Africa numbers (KSh 100,000 / 17,000; R16,000 / R1,800) from the code (KSh 120,000 / 20,000; R14,000 / R1,500).

Recommendation (needs your decision): confirm $799 is intended, then set one source of truth for prices, and decide whether the Africa prices should be re-based to $799.

## 3. Why can a project be published without payment?

**V from the database:** 10 projects are published, **all 10 unpaid**; one carries a recorded payment waiver; all 10 are also hosted as live sites (each its own Worker). Nobody has accepted the deploy terms (`deploy_accepted_at` is empty for all).

**V from the code:**
- The payment gate (`buildAllowed`) is checked before *building* (initial build, retry, regenerate, produce remaining deliverables).
- `FORGE_FREE_PERIOD=on` in the live configuration makes that gate always pass. Its own comment says it was raised for the 20-person tester round.
- **Publishing has no payment check.** `publishAction` requires only a finality acknowledgement and a passing QA. After publishing, hosting runs automatically.

**Is it intentional?** Building for free during the tester period looks deliberate (an explicit setting). Publishing and hosting for free looks like **an unintended consequence**: only the build was gated, so any build, however it was allowed, can be published and hosted. The terms say 100% is due before the build. Ending the free period would stop new builds but would not by itself stop publishing of an already-built unpaid site.

**Recommendation:** gate publishing and hosting with the same rule as building (paid, waived or free period), so one switch controls both. Not implemented; it changes who can publish, so it needs your approval.

## 4. Telling internal tests from real prospects in reports

**What exists:** no marker. Heuristics on the 32 projects: 2 have names that look like tests; 0 carry the tester tag; 1 has an email; only 2 distinct visitor ids are recorded; 12 were created before 20 November (pre-launch). I cannot reliably separate tests from genuine prospects from this data, so any conversion or cost-per-prospect figure today is mixed.

**Proposed fix (not implemented):** add an `origin` to each project (`public_start`, `operator`, `agent`, `tester`) and an operator-set `internal` flag; mark projects made through the operator Studio, the agent and tester links as internal; have the daily report, funnel report and economics show prospects and internal projects separately, with the headline figures excluding internal ones. A small schema and reporting change.

## 5. Another finding: the deploy account

The `wrangler` command on this Mac is logged in as `theforgeagency@theforgeagency.app`, and in that account **no Worker named `queen-agency` exists**. The live Forge Worker is in the `eddie@bannermanmenson.com` Cloudflare account. A manual `wrangler deploy` from this Mac would therefore create a new, empty Worker with no secrets in the wrong account. Deployments through GitHub Actions use a stored token whose account I cannot see. **Please confirm which account the GitHub deploy token belongs to** before any release.

## 6. What I did not do

No transaction, no webhook call, no price or configuration change, no customer change.
