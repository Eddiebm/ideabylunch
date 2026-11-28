# Forge: financial protection without creative compromise

Assessment for founder approval. Prepared 2026-11-28 from Forge's code, the Galileo III ledger and read-only aggregate queries of Forge's production cost and funnel tables (no personal data read). **No paid calls were made, nothing in Forge was changed, no pricing was touched, and no budget has been set on your behalf.** Every number below is either measured (marked M) or my estimate (marked E).

## 1. What the code and records actually show

**The experience today is not "six complete websites".** A prospect who submits a brief gets six *looks*: home-page thumbnails drawn deterministically from Forge's six hand-built layouts, using one stored image and one stored plan per direction. No full site exists until a direction is chosen, and then only that one is built (`choosePitchDirection`, then `produceWebsite`). So your option 1, six complete websites, would be a new and much larger exposure, not the status quo. Today's experience is closest to your option 3.

**Payment is currently switched off.** `FORGE_FREE_PERIOD` is on in `wrangler.jsonc`, so the payment gate always says yes and the whole paid build (copy, fact-check with Opus, visual review, 3 to 5 extra deliverables) runs free for any visitor who starts a project. Changing that changes the customer promise, so it is your decision, not mine.

**Spend measured from production (M):** 32 projects started in the last 30 days, 21 chose a direction, 10 were published, **0 paid, $0 revenue**. $11.63 of model spend recorded since 23 November, all Anthropic. Only 11 projects carry attributed cost: mean $0.21, maximum $0.40, about 19 calls each. $9.28 of the $11.63 (80%) has no project attached, including one burst on 26 November of 346 calls and $7.64. So **cost per prospect cannot be measured reliably today**: it lies somewhere between about $0.10 and $0.36, and the ledger cannot say where.

**Controls that exist, and what each really does:**

| Control | What it does | Gap |
|---|---|---|
| Intake guard (`startGuard.ts`) | 3 starts per IP per 10 minutes, 15 starts per day | Counts projects, not dollars; check-then-insert, not atomic |
| `spendAllowed` | Per-project cap $6 and global 24-hour cap $25 (defaults) on customer actions | Reads spend, then spends: concurrent requests can overshoot. Does not cover `/start`, `/proposal`, `/presentation`, `/binder` |
| Cost meter (`costMeter.ts`) | Records Anthropic calls after they finish | Advisory only. Misses failed or aborted calls Anthropic still billed, image generation (fal Flux) and Cloudflare Browser Run screenshots |
| `reserveDaily` (atomic budget) | Guarded SQL reservation before spending | Applies only to the QUEEN agent tasks, not the customer journey |
| Monthly limit | none | A month of abuse is uncapped |
| Bot protection | none found | IP rotation gets 15 starts a day |
| Cost attribution | Only build runs are scoped to a project | Free-path, revision and positioning calls record no project, so the per-project cap undercounts |

**Rough worst case with today's defaults (E):** about $25 a day through gated actions plus 15 starts at up to about $0.40 each plus unmetered images, so roughly $30 to $35 a day, about $1,000 a month, with nothing monthly to stop it. Provider billing alerts would arrive after the money is gone.

## 2. The three options

Costs use Galileo III's measured Opus numbers: a complete whole-page site averages $0.115 (range $0.086 to $0.159) plus about $0.013 for Forge's fact-check and a re-check after repair, so about $0.13 expected and $0.19 high per site (M, applied as E).

| Option | What the prospect gets | Added model cost per prospect | Total per prospect* | Prospects per $100* |
|---|---|---|---|---|
| 1. Six complete websites at once | Six finished whole-page sites | about $0.81 (high $1.11) | $1.02 to $1.50 | 65 to 98 |
| 2. Six concepts, then two complete sites | Six looks, pick two, get two sites | about $0.27 (high $0.37) | $0.48 to $0.76 | 130 to 207 |
| 3. Six concepts, then one complete site | Six looks, pick one, get that site | about $0.13 (high $0.18) | $0.35 to $0.58 | 170 to 287 |

*Adds the measured $0.21 to $0.40 of today's per-prospect spend. Option 3 is today's promise, with the quality gain from whole-page generation. It adds about $0.13 only because the whole-page site replaces a template build that already happens.

**Can emotional appeal be preserved while cutting generation?** Partly, and the weak point is the six "looks". They are template renders, and in Galileo III the live template scored 3.11 while whole-page scored 4.59. The strongest way to keep the wow is to make the *concepts* look better cheaply, not to build six full sites. Two ways, neither tested (E): (a) render each concept as a whole-page *opening screen only*, which I estimate at $0.03 to $0.04 per concept with Opus (about $0.2 for six), or (b) keep the deterministic thumbnails but present them with the written positioning. Option (a) needs one small paid test to confirm quality and cost before anyone relies on it. I have not run it.

**Where the money is really saved:** not by choosing between 2 and 3, but by making the full site wait for something: payment, or at least a verified email. That is the biggest lever and it changes the promise, so it needs your approval.

## 3. The financial circuit breaker (design, not built)

The pattern was proven in Galileo III: every call reserved its worst case before sending, was refused if actual spend plus reservations plus that call would pass the limit, and the stage cap and refusal both worked in the real run.

1. **One choke point.** Extend the existing fetch wrapper (it already sees every paid Anthropic call) so every paid host (Anthropic, fal, and a counted allowance for Browser Run) must reserve first. No change to the roughly 20 files that make calls.
2. **Atomic reservation, many counters at once.** Generalise `reserveDaily`'s guarded SQL update into one reserve function that checks and updates in a single statement: global day, global month, per project for life, per visitor, IP and email per day, and per purpose (free path, paid build, revision, whole-page generation). Concurrent requests cannot jointly exceed any limit, because the database decides.
3. **Reserve high, settle exact.** Reserve input estimate plus `max_tokens` at output price, settle to the provider-reported cost afterwards, and release the rest. Failed, retried and repaired calls each reserve and settle separately. Calls that time out after Anthropic may have billed are charged at the reservation until the daily provider reconciliation corrects them.
4. **Automatic suspension, no automatic increases.** Any limit reached sets a stored suspended state with a reason. Only an operator action reopens it. Nothing raises a limit by itself.
5. **No silent model upgrades.** Each purpose has an allowed model and a maximum price per token. A call using a dearer model is refused, not downgraded or upgraded. Opus is allowed for whole-page generation and the claim-check only.
6. **Fail closed.** If the budget database is unreachable, free-path generation is suspended, and operator and paid-customer actions use a separate small allowance.
7. **Abuse.** Add a bot challenge on `/start`, require a verified email before the expensive step, cap generations per email and per visitor, and cache or gate the `/proposal`, `/presentation` and `/binder` pages that call the model on every view today.
8. **Reporting.** Tag every ledger row with a purpose and stage, attribute every call to a project, and show daily and month-to-date spend, per-prospect cost and refusals on the operator page and the daily report. Provider billing alerts stay as a backstop only.

**When generation is suspended:** `/start` shows the existing examples and showcase and offers a plain "tell us about your business" form that stores the brief with no model use. Nobody is turned away, and the stored briefs can be fulfilled when the budget reopens. Existing customers keep their stored pages. (No dedicated interest form exists today; `/partners` and `/feedback` are the closest.)

## 4. Commercial measures

All computable from tables that exist (`cost_events`, `pitches`, `pitch_stage_events`, `funnel_visits`) once attribution is fixed:

| Measure | Definition |
|---|---|
| Cost per prospect | Spend on all calls tagged to a project, per project started |
| Cost per completed preview | Spend on projects that reach "six looks shown", divided by those projects |
| Cost per qualified prospect | Spend on projects that chose a direction and left a verified email, divided by those |
| Cost per paying customer | All spend on prospects, paying or not, divided by payers |
| Preview to purchase | Paid projects divided by projects that completed a preview |
| Margin | Price paid, less payment fees, less acquisition and fulfilment spend |

Today only the first can be estimated: 32 projects, 0 payers, mostly tester traffic (2 visitors in the records), so conversion is unknown. Cost per paying customer at a given conversion rate follows directly (E, using the totals above):

| Conversion | Option 3 | Option 2 | Option 1 |
|---|---|---|---|
| 2% | about $17 | about $24 | about $51 |
| 5% | about $7 | about $10 | about $20 |
| 10% | about $3.50 | about $5 | about $10 |

Compare these with what you charge once your price and margin are fixed; I have not touched pricing.

## 5. Letting revenue pay for growth

A rule with a hard ceiling, set by you:

- **Monthly generation allowance = seed + r × net cash collected last month**, where the seed is the only amount you choose from your own money, `r` is the share of net revenue you are willing to reinvest, and net means after payment fees and refunds. It resets monthly and does not carry over except by your action.
- **Per-prospect limit = target cost per paying customer × observed conversion**, recalculated monthly. If conversion falls, the per-prospect limit falls with it automatically.
- **Order of release:** spending is released in small daily slices so one bad day cannot use the whole month.
- With zero revenue the allowance is only the seed, so the exposure you accept is exactly the seed. I have not chosen a seed or a rate.

## 6. Recommended order (for approval)

1. **Fix measurement first, no AI cost:** attribute every call to a project, tag purpose and stage, and meter fal and Browser Run. This alone answers "what does a prospect cost".
2. **Build the circuit breaker** (sections 3 and the suspended state). No AI cost to build or test. Needs your limits.
3. **Decide the promise question:** keep the free period, or put the complete site behind payment or a verified email. This is the largest saving.
4. **Then** build the whole-page engine inside the breaker, starting with option 3 and Opus.
5. Optional, small paid test after approval: whole-page opening screens as the concepts.

**Risks:** the extra database round trip per paid call (tens of milliseconds); conservative reservations refusing calls near a limit (mitigated by releasing unused amounts); changing the free-period behaviour affects live testers; the suspended state must be tested so visitors see examples, not an error.

## 7. Decisions I need from you

1. Which option for the promise: keep six looks then one complete site (option 3), add a second site (option 2), or six complete sites (option 1).
2. Whether the complete site waits for payment or a verified email.
3. The limits: global daily, global monthly, per project, per visitor. I have proposed no figures.
4. The seed and reinvestment rate for section 5, if you want that rule.
5. Whether to approve a small paid test of the opening-screen concepts (cost not yet fixed; I would propose a cap for your approval).

## 8. Status of the other work

The whole-page engine is **not started** beyond the read-only audit. Building it before the breaker would put a more expensive route on an unprotected path, so I recommend the order above. All paid work is paused.
