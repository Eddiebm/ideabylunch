# Forge: the Founder Experience (read-only gap assessment)

2026-11-28. Code reading only. No paid call, no change to Forge, no deployment. This extends `BUSINESS-COMPLETENESS-ASSESSMENT.md` and `HOLISTIC-BUSINESS-EXCELLENCE-ASSESSMENT.md`, and builds on the completeness work in PR 168 (stacked on PR 167).

## Short answer

Forge already **mirrors understanding back** (the approved positioning), **offers different strategic directions** (each carries its own concept, audience, emotion, voice and rationale in the data), and **lets the owner correct** (positioning edits, yes/no claim questions, owner cards, revision notes). What it does not do is **show** any of that as understanding, **label** what is fact, inference or suggestion, **capture the founder's motivation or ambition**, **offer possibilities the owner did not think of**, or **measure** how the owner feels about the result. Almost all of it can be added inside the calls Forge already makes.

## 1. What Forge understands today

| Aspect | Exists | Gap |
|---|---|---|
| Motivation, ambition, personal aspirations | Not captured anywhere (only a nudge: "Tell us your story in a few sentences") | **Missing** |
| Purpose, customers, problem, value proposition | Positioning: audience, main message, reasons to believe, editable and approved; strategist's market and insight (operator deck) | Shown as form fields, not as understanding |
| Commercial model | Business type; offers and prices after the preview | No model of how the business earns |
| Differentiation, personality, values | "What sets you apart" after the preview; each direction has voice and emotion; mission now enterable (PR 168) | Collected late |
| Maturity | One optional intake question (PR 168) | Done |
| Credibility | Evidence entries and verifier (PR 168) | Done |
| Opportunities | Audience panel (hypotheses), competitor registry (about the agency) | **No output telling the owner what they might do next** |
| Fact versus inference | Positioning `flags` (claims Forge could not support, asked as questions); claim checker; knowledge states (PR 168) | Not visible to the owner as three labelled groups |

## 2. Demonstrating understanding

The positioning card is the mirror, but it is a form. The smallest change: a **"What we understood" panel** with three plainly labelled groups.

- **You told us** (each item quotes the brief or the owner's words).
- **We infer** (each marked as an inference).
- **We do not know yet** (the two or three questions most worth answering).

Produced by the **positioning call that already runs once per project**, by extending its structured output. A deterministic check rejects any "you told us" item that is not a near quote of the brief, so a compliment or an invention cannot pass as understanding. The owner can confirm or correct each line (reusing the existing edit and approve step). Estimated extra output about 300 tokens on an existing call; to be measured, and the breaker reserves from the call's declared maximum.

## 3. Are the six directions strategically different?

**Partly yes in the data, mostly no on screen.** Each direction carries concept, positioning, audience, emotion, voice and (optionally) a proof stance and a rationale, and a deterministic rule keeps their visual traits apart. The direction cards the owner sees show mainly the concept and the layout thumbnail.

Smallest change (interface only, no model): show on each card **who it is for, how it should feel, and one line on why it might suit this business**, labelled as a recommendation and never as a fact. Where an older project has no rationale, show nothing rather than invent it. This keeps the owner's actual business and does not change the model of the business.

## 4. "Your Business, Reimagined"

Feasible without a new call: add a small `possibilities` list to the same positioning output. Each possibility has a type (audience, positioning, credibility, offer, customer journey), a one-sentence suggestion, and **the brief line it is grounded in**. Rules:

- Three at most; each must quote the brief; an item without a quote is dropped.
- Always labelled **Suggestion**, never mixed with facts.
- Never adds a capability the owner did not state; it may say "you could consider offering…" and the owner accepts or dismisses.
- No research spend; no web search.

Risk to name: models drift to generic advice. The quote requirement is the control; whether it is enough is **not tested** and would need one approved real run.

## 5. Emotional ownership

Exists: owner photos, own words (the copywriter is told to quote them), approvals at proposal, positioning, direction and publish; revision by note; claim questions; launch verification with a real test inquiry. Gaps: no founder portrait path or name on the site unless supplied (PR 168 roadmap accepts text); brand consistency between whole-page output and the brand kit is **not verified** (see the holistic assessment). Never manufacture leadership, testimonials, credentials, customers or accomplishments: enforced by the claim checker, owner consent and the completeness verifier.

## 6. The seven founder moments on the existing journey

| Moment | Already supported by | Smallest gap |
|---|---|---|
| 1. Tell us your dream | Intake brief; voice-note card | Rewrite the brief prompt's wording to ask what they are building, for whom and what would make them proud (copy only) |
| 2. Discover your business | Positioning card; roadmap (PR 168) | "What we understood" panel (section 2) |
| 3. Explore your possibilities | Six directions | Richer cards (section 3); possibilities (section 4) |
| 4. Meet your business | First built site; presentation and proposal | None |
| 5. Make it yours | Owner cards, photos, revisions, claim questions | None beyond PR 168 |
| 6. Bring it to life | Publish, hosting, custom domain, launch verification | None |
| 7. Celebrate your beginning | Handoff package, binder, social kit | A launch moment reusing the social kit (later) |

No new pages, agents or workflows.

## 7. The Founder Pride Test

Eight measures, collected from the real owner, not from a model:

| Measure | How | When |
|---|---|---|
| Perceived understanding | One tap, 1 to 5: "Did we understand your business?" | After the first preview |
| Unexpected useful insight | "Was there anything here you had not thought of?" yes or no, and which | After the possibilities |
| Personal identification | "Does this feel like yours?" | After the site is built |
| Professional credibility | "Would you be happy for a customer to see this today?" | After the site is built |
| Distinctiveness | "Could this be anyone's business?" | After the site is built |
| Willingness to share | "Would you show this to someone?" | After publish |
| Willingness to recommend | Likelihood to recommend, 0 to 10 | After publish |
| Willingness to purchase | Stated | Before payment |

Stated willingness and **actual purchase** are stored separately: purchase is the payment record (`paid_at`) and is never inferred from a rating. Audience panels and taste judges stay as hypothesis tools, labelled as such. This needs one small table with a down migration (the existing rating store is a blind designs-pair rater, not a founder survey). Each question is optional and takes one tap.

## 8. Financial discipline

All of the above except the Pride Test table is interface or output-schema change inside existing calls. The $50, $3 and $0.75 ceilings are untouched. The one cost to measure is the longer positioning output, and the breaker already reserves the worst case. No new subscriptions or infrastructure.

## 9. Proposed Constitution principles (proposed, not yet adopted)

- **G1. Understand the underlying objective**, not only the instruction.
- **G2. Demonstrate understanding before a consequential decision**, in a form the user can confirm or correct.
- **G3. Reveal possibilities without imposing them.** Suggestions are labelled and grounded in the user's own words.
- **G4. Distinguish facts, inferences, recommendations and unknowns**, visibly.
- **G5. Preserve identity, ownership and agency.** No fabricated people; the user decides.
- **G6. Measure outcomes with the real user**, separately from stated intent and from output quality.
- **G7. Deliver unexpected value without unnecessary complexity or spend.**

Applicability: every repository that produces something for a person to own or act on (grants, clinical or legal drafting, inspections, lessons, listings). Each needs its own definition of "understanding shown" and "outcome measured". Not applied to any repository without its owner's say-so.

## 10. Prioritised recommendation for approval

| Rank | Change | Model calls added | Where | Effort |
|---|---|---|---|---|
| 1 | Direction cards show audience, emotion and "why it might suit you" (labelled recommendation) | 0 | Interface | Small |
| 2 | "What we understood" panel (told, inferred, unknown) inside the existing positioning output, with quote validation | 0 | Positioning call, interface | Small to medium |
| 3 | "Your Business, Reimagined": up to three grounded suggestions in the same output, accept or dismiss | 0 | Same call, interface | Small |
| 4 | Intake wording for "your dream" | 0 | Copy | Tiny |
| 5 | Founder Pulse: the eight measures as optional one-tap questions, with purchase tracked separately | 0 | One table plus interface | Small to medium |
| 6 | Whole-page versus brand-kit consistency check | 0 | Deterministic | Small |
| 7 | Launch moment from the social kit | 0 | Reuse | Later |

**Coordination:** items 1 to 3 touch the positioning module and the engagement page, not the whole-page engine or PR 168's files except the page. Build after PRs 166, 167 and 168 are reviewed, so the founder work sits on a single base. Nothing here delays commercialisation: the first sale does not depend on any of it, and the unfixed items that do (privacy notice, structured data, payment gating) are in the holistic assessment.

**Decisions needed:** approve ranks 1 to 4 (no table, no model call); approve rank 5 (one table and a down migration); decide the order against the privacy notice; approve one real run to test whether the quote rule keeps the suggestions specific (about $0.20, only if you want that evidence).
