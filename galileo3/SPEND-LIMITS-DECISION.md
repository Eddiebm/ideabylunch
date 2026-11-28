# Forge spend limits: founder decisions (2026-11-28)

Recorded from the founder's answers. Nothing is implemented, nothing in Forge was changed, and no other budget is assumed.

| Limit | Decision |
|---|---|
| Monthly AI spend, all of Forge, per calendar month | **$50**. Nothing above it is spent. Does not roll over. |
| Daily AI spend, all of Forge | **$3**. The monthly cap always wins ($3 x 30 = $90, so the monthly cap is the binding one). |
| Total AI spend per prospect or project before it pays | **$0.75** |
| When any limit is reached | Visitors see the existing examples plus a free "tell us about your business" form. The brief is stored with no AI use and fulfilled when the budget reopens. Existing customers are unaffected. |

## What these limits mean in practice (estimates)

- At today's measured $0.13 to $0.36 a prospect, $3 a day is about 8 to 23 new prospects a day, and $50 a month is about 140 to 380 prospects, whichever limit binds first.
- At $0.75 per project, a prospect can have about one whole-page site ($0.13 to $0.19) plus the free path ($0.13 to $0.40) plus one repair, but not repeated regeneration before payment.
- The existing separate ceilings (agent tasks $5 a day, Forge agent $3, prospect research $3, customer actions $25) would sit *inside* these global limits, not beside them.

## Still undecided (not assumed)

1. Whether paying customers' fulfilment (about $0.70 to $1.90 each) draws on the same $50 or a separate allowance funded by revenue.
2. Limits per visitor, per IP and per email per day.
3. Alert thresholds (for example at 50% and 80% of the month).
4. Whether the complete site waits for payment or a verified email (the free-period question).
5. A hard monthly limit set in the Anthropic console. Only you can set it; I cannot.
6. Whether I may build the circuit breaker on a branch (no AI cost to build or test, not deployed).
