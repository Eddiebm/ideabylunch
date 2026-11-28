# The Galileo Constitution (proposed)

Permanent standards for any app that calls a paid AI service, generates customer work, or promises something that costs money after the sale. Proposed 2026-11-28 from the Galileo experiments, the Forge financial audit and the fact-check. **Proposed means not yet adopted: it takes effect only when the founder approves it.** Each rule says why, so a future builder or agent can tell what it protects.

## A. Money

**A1. Financial circuit breaker.** Every paid operation reserves its worst-case cost in persistent storage *before* it starts, and is refused if it would pass any limit. After it finishes, the reservation is swapped for the real cost. Limits cover the day, the month and the single prospect or customer. *Why:* provider billing alerts report after the money is gone; Forge had no monthly limit and its customer-facing path read spend before spending.

**A2. Limits live in code and only go down.** Ceilings are constants. Environment settings may lower them in an emergency; nothing may raise them, and no agent, setting or request may authorise extra spending. Raising a limit is a founder-approved code change. *Why:* "no automatic increases".

**A3. Fail closed.** If the spending accounts cannot be reached, the paid call is not made. A visitor sees a graceful paused state, not an error. *Why:* an unavailable ledger must never mean unlimited spending.

**A4. One choke point, no bypass.** All paid hosts go through one metered wrapper installed at start-up, including SDK clients and background jobs, scripts and evaluations. A new paid provider is added to the wrapper before it is called. *Why:* an alternate path that skips the gate defeats the gate.

**A5. Concurrency-safe spending.** Reservations use a single guarded database statement per counter, so simultaneous requests cannot jointly pass a limit. Tests must cover simultaneous requests, and the first release must be verified on a real multi-connection database, not only an in-memory one.

**A6. Count everything that costs.** Failed, retried, cut-off and repaired calls each reserve and settle. A call cut off in flight is charged for its prompt. Non-model costs (images, screenshots, searches) are metered too. *Why:* retries and repairs are where hidden spend lives.

**A7. Cost attribution.** Every paid call is attributed to a project and a purpose. Spend that has no owner is reported and capped. *Why:* in Forge 80% of recorded spend had no project, so cost per prospect could not be measured.

**A8. Emergency switch.** An operator can stop all paid calls at once, by an environment setting or a database flag, and only an operator can turn it back on.

**A9. Reconcile.** Compare the counters with the ledger daily, and with the provider's invoice wherever the provider allows it. Report drift.

## B. Free users

**B1. Free exposure is capped in dollars, not counts.** A limit on "projects per day" is not a spending limit. Each unpaid prospect has a cumulative dollar ceiling.

**B2. Progressive generation.** Show cheap, compelling concepts first. Generate the expensive artefact only for the choice the customer makes, and only inside the prospect's ceiling. Never generate many full deliverables up front.

**B3. A paused state with no AI cost.** When spending is paused, visitors can still browse examples and leave their details. Nobody is turned away and nothing is spent.

## C. Paid AI output

**C1. Cache paid output.** A page view must never trigger a paid call that has already been paid for. Cache by a hash of every input. Never cache a fallback written because the model was refused or failed. Several simultaneous views share one call.

**C2. Gate or cache every public route that calls a model.** A GET that calls a model is a spending hole.

## D. Payment and the promise

**D1. Verify payment before launch.** Webhooks are recorded; a payment is exercised end to end in test mode; the key's mode is known and written down. A price has one source of truth.

**D2. One rule gates every paid step.** The rule that stops an unpaid build also stops publishing and hosting.

**D3. A free period is explicit and has an end.** It is a named setting with a reason and a review date, never a default.

**D4. Separate internal tests from prospects.** Every project records its origin, and reports show internal and genuine figures apart.

**D5. Sustainable continuing obligations.** Before anything is promised after the sale (hosting, storage, revisions, support, refunds), it has a cost, an owner, an end or renewal, and a funding source. No promise without a funding path.

## E. Quality and truth

**E1. Validate source content before generating from it.** A flaw in the brief or shared copy is inherited by every output (14 of 21 fact-check flags in Galileo III came from the shared copy). Check and correct the source first.

**E2. Validate output by meaning, not exact strings.** Compare normalised visible text, and tie a price to its product. Exact-string checks discarded valid pages.

**E3. Repair, do not discard.** Remove or fix the unsupported statement, re-check, and fall back to the safe version only if repair fails. Never weaken a factual or security rule to make a build pass.

**E4. Sandboxing is one layer.** Restrict generated code to what it needs, enforce a content security policy, and check for external scripts and destinations independently.

**E5. Semantic fidelity.** AI-generated content must preserve the strength, certainty, scope and meaning of its source facts. It must not convert a qualified statement into an absolute, a possibility into a certainty, a qualitative description into an invented number, preliminary evidence into an established conclusion, or an aspiration into an existing accomplishment. This applies in every repository, and above all in health, biotechnology, legal, financial, marketing and inspection applications. A prompt instruction is not enough on its own: where accuracy matters, an independent check (a separate model call or a deterministic rule) must compare the output with the source before anything is shown or stored, and a failed check removes the statement or falls back to the safe version (E3). Supporting evidence: L-40.

**E6. Output completeness and structured knowledge.** Output completeness is as important as output quality. Every application must define what a complete, useful customer outcome means before evaluating the quality of that outcome. This rule has seven parts:
1. **Output completeness.** Define the required categories first; report completeness separately from quality; a missing essential element is a blocking failure no quality score can offset.
2. **Context-specific requirements.** Requirements are data per context (industry, stage, jurisdiction, exceptions), extensible without core changes, able to combine several contexts, and defined for the unclassified. Never force every category on every case.
3. **Structured missing-information management.** For each category record whether it is confirmed, supplied but unverified, missing, not yet available, not applicable or intentionally withheld. Missing information becomes a question to the customer, never invented content. Unknown stays unknown: absence of evidence (no website, no reviews) is not evidence of a stage.
4. **Semantic fidelity** (E5). Preserve the strength, certainty, scope and meaning of every supplied fact.
5. **Source provenance.** Every fact keeps its source (customer, brief, system, verified record); supplied facts are not published merely because they were supplied: private, personal, irrelevant and sensitive details are withheld unless the customer chooses otherwise.
6. **Progressive discovery.** Show the customer value before asking for effort; ask the most commercially important gaps first and the rest later; keep a private roadmap of opportunities.
7. **Separation of requirements from implementation.** State what must exist and what must not be claimed; leave composition, wording and presentation to the generator. Standardize completeness, not composition. Deterministic checks verify presence, absence and sourcing; they cannot establish meaning or truth, and critical factual, security, privacy and functional failures are never hidden by an aggregate score.
Supporting analysis: `BUSINESS-COMPLETENESS-ASSESSMENT.md`; implementation: Forge `app/lib/completeness/` (draft PR on `business-completeness`).

## F. Evidence

**F1. Provenance of every rating and result.** Record who or what produced it. AI ratings are never attributed to a person.
**F2. Separate confirmed defects from harness artefacts.** Label every finding as confirmed, possible artefact, or open question.
**F3. Blind evaluation, unselected results.** Conceal identities until ratings are recorded; never regenerate disappointing candidates; report failures as evidence.
**F4. Model independence.** Put models behind an interface with an allowlist so a new model is a configuration change, not a redesign, and nothing silently moves to a dearer model.

## G. Founder outcomes (proposed, not yet adopted)

**G1.** Understand the user's underlying objective, not only the explicit instruction. **G2.** Demonstrate understanding before a consequential decision, in a form the user can confirm or correct. **G3.** Reveal useful possibilities without imposing them; label suggestions and ground them in the user's own words. **G4.** Distinguish facts, inferences, recommendations and unknowns, visibly. **G5.** Preserve the user's identity, ownership and agency; never fabricate people, credentials or achievements. **G6.** Measure outcomes with the real user, separately from stated intent and from output quality. **G7.** Deliver unexpected value without unnecessary complexity or spend. Supporting analysis: `FOUNDER-EXPERIENCE-ASSESSMENT.md`.

## H. Release discipline (2026-11-28)

**H1. Prerequisites before the code that needs them.** Schema, secrets and settings that a safety control depends on are applied before the code is merged. A control that fails closed turns a missing prerequisite into an outage.
**H2. Merging may deploy.** Know what each merge triggers. Stacked changes merge bottom-up, each verified before the next.
**H3. Every promise has its function, cost and funding source.** A button, a policy or a deliverable without them is a defect.
**H4. Limited exposure first.** Launch to invited customers with ceilings lowered below the approved maximum, drill the emergency switch, and read the ledger before widening.
**H5. Evidence classes in every readiness report.** Separate tested, read in code and assumed. An assumption on a blocking item is a failure.
**H6. Stop expanding scope at the launch line.** Only demonstrated blockers are built; everything else waits for customer evidence.
Checklist for assessing any repository: `~/.claude/templates/launch-readiness/CHECKLIST.md`. Register for Forge: `docs/LAUNCH_READINESS_REGISTER.md` in the Forge repository.

## I. Free demonstration versus paid fulfilment (2026-11-28)

**I1. A free demonstration is bounded by design and measured.** What an unpaid user can trigger has a fixed cost ceiling per person, and the real cost of the whole free experience is measured from the ledger, not estimated.
**I2. Paid fulfilment is funded before it is accepted.** Reserve headroom for paid work inside every shared ceiling, so unpaid use can never starve a customer, and refuse payment when the service cannot be delivered.
**I3. Exemptions are granted by the server.** A tester or free pass is authorised by an operator, recorded with who and when, expires, and is capped in number and cost. A value supplied by the user (a tag, a parameter) never authorises free production.
**I4. Background and unattributed spend counts.** Spend with no customer attached is measured, limited separately, and off unless needed. In Forge it was 80 percent of recorded spend.
**I5. The real cost of a sale includes payment fees and continuing obligations.** A preview is not a product: publishing, hosting, revisions and downloads sit behind verified payment.
Plan and evidence: `docs/LAUNCH_PLAN.md` in the Forge repository. Not applied to any other repository without its owner.

## J. Fulfilment, attribution and exposure (2026-11-28)

**J1. Reserve fulfilment capacity before accepting payment.** A hold is taken before checkout, in one concurrency-safe step, expires with the checkout, becomes an obligation when payment is verified, and is released on delivery. Late or duplicate payment never starts work twice or without capacity, and is never silently dropped.
**J2. Attribute autonomous expenditure to a defined purpose.** No paid autonomous task runs without a purpose, a cost attribution, explicit authorisation and a stopping mechanism. A paid call with no customer and no listed purpose is refused. Autonomous executors are off unless an operator turns them on.
**J3. Account for continuing obligations before recognising commercial success.** Hosting, support, data retention and deletion are part of the sale; a promise without its cost, end and mechanism is a defect.
**J4. Never treat an unverified infrastructure cost as zero.** Record each as verified, estimated, free-tier allowance or unknown, and note what a free tier does at its limit.
**J5. Verify shared-account exposure.** One account, database or email domain shared across applications is one blast radius for billing, abuse and outage; name it.
**J6. Treat migrations and automatic deployment as coordinated release risks.** Prerequisites first, additive and reversible, verified between steps (H1, H2).
Plan and evidence: `docs/LAUNCH_PLAN.md`, `docs/INFRASTRUCTURE_COSTS.md`, `docs/RELEASE_CHECKLIST.md` in the Forge repository. Not applied to any other repository without its owner.

## K. Ecosystem completeness (2026-11-28)

**K1. A complete product understands the customer's whole practical ecosystem,** not only the immediate deliverable: the physical and the digital, the things the customer will need next week as well as today (a business needs cards, stationery, a signature and a launch plan as well as a website; a clinician needs the note and the referral as well as the report).
**K2. Distinguish the essential from the optional.** Essential outcomes fulfil what was promised. Enhancements are chosen by the customer's context (industry, stage, channel), never imposed on everyone.
**K3. Name what exists before building.** Inventory what the product already holds, whether it works, whether the customer can reach it, whether it is a usable asset or only a visual concept, and whether the agreement covers it. Under-exposed capability comes before new capability.
**K4. Make no promise the product cannot keep.** A claim must match the deliverable (a binder "with every deliverable" must contain them); a concept must not be sold as a production asset.
**K5. Identify continuing commercial opportunities without unnecessary complexity or expenditure.** Record them, do not build them, price them from customer demand, and keep physical production, shipping and printing out unless the owner chooses it.
**K6. Free previews and paid assets are separate surfaces.** Every public or linked address for a paid asset is checked against the free preview (a lesson from the brand page and binder in this audit).
Assessment: `docs/BUSINESS_ECOSYSTEM_AUDIT.md` in the Forge repository. Applied to other repositories only when their owners ask.

## L. Success, not only requests (2026-11-28)

**L1. Understand not only what customers ask for, but what they ultimately need to succeed.** A website request is usually a request to be found, trusted and paid. Ask what the customer is trying to achieve, then check the product helps with it.
**L2. Assess success questions explicitly.** For a business: what to sell, who will buy, why they should choose it, how they will find it, how it will make money. Record which of these the product already answers and which it leaves to the customer.
**L3. Prefer a checklist the customer can act on to an invented answer.** Where the honest answer depends on the customer's own facts (prices, markets, forecasts), supply structure and their own facts, never fabricated numbers or promised results.
**L3a. Recommendations are welcome and must be labelled.** Avoiding invented projections must not stop a product from identifying legitimate product, service, pricing-model and revenue opportunities. Each is shown as a recommendation, distinct from verified facts and from financial forecasts, with its basis stated.
**L5. Order additions by evidence, not assumption.** Do not pre-rank one deliverable above another. Customer demand, implementation effort, practical usefulness and incremental cost decide the order.
**L4. Classify every addition:** existing, essential, inexpensive enhancement, future paid opportunity, or unnecessary. Only what fulfils an existing promise blocks a launch.
Assessment: `docs/BUSINESS_ECOSYSTEM_AUDIT.md` (addendum). Applied to other repositories only when their owners ask.

## How future repositories inherit this

1. A short section in the global instructions (`~/.claude/CLAUDE.md`) names rules A1 to A4, B1, C1, D1, E5, E6, H1 to H6, I1 to I5, J1 to J6, K1 to K6 and L1 to L4 and points here.
2. `~/Documents/EDDIE_BUILD_STANDARDS.md` carries the full standard as section 20.
3. A reusable starter lives in `~/.claude/templates/financial-breaker/` (the breaker, limits, migration with down migration, and tests), to copy into any new repo that calls a paid API.
4. Existing repositories are not changed automatically. The portfolio scan lists which are exposed; each is changed only when the founder says so.
