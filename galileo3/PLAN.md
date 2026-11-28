# Project Galileo III: plan and cost estimate (for approval; nothing has been run)

Status: prepared only. No paid calls, no code written for the harness, no Forge change, nothing deployed.

## 0. Correction to what I said after Galileo II

I said Forge builds its homepage from library sections. That is wrong for production. Evidence in the Forge repo:

- Production Home = six hand-built layout templates (`app/lib/layouts.ts`). The model writes words and picks a direction. It does not design layout.
- `composedHome.ts` (library sections recreated by Opus 5.5, one call per section) is imported only by eval scripts (`scripts/agency-eval.mts`, `scripts/compare-home.mts`). Its file history says "experiment ... scoring script only". Nothing in `app/` calls it.
- `designedHome.ts` (free-form Home by Opus, with a screenshot critic) is behind `QUEEN_DESIGNED_HOME=on`; `sketchHome.ts` is "off; not used by any live flow".

So "Forge's existing section-based pipeline" is really an experimental path, and the live path gives the model almost no layout role. This changes what architecture A should mean (section 2).

## 1. Why Forge moved away from free-form design (what the repo actually records)

| Recorded result | Source | Category |
|---|---|---|
| Free model design with a screenshot critic did not converge: defects 8, 8, 9 over rounds. "Got worse with every critique round." | docs/AGENCY_EVALUATION.md, comments in composedHome.ts, sketchHome.ts | Loop and prompt design (the critique loop), not a proven model limit |
| Library-section Home tied the template, 4.5 vs 4.5, after fixing three integration bugs | AGENCY_EVALUATION.md | Integration bugs, then no gain |
| Designed Home 5.33 vs template Home 4.83 (+0.5), but designed 5.33 vs 5.46 in the other test (no clear gain). Full test (about $25 to $30) was deferred | FIXME.md, DESIGN_RULES_EVAL.md, CHANGELOG | Measurement too small to conclude |
| Design-rules CSS alone: 4.83 vs 4.54, no win | DESIGN_RULES_EVAL.md | Prompt/rules limit |
| Security audit: model-written HTML needed a sanitizer and sandbox | PR #149, `publicSite.ts` | Security |

Not found in the repo: any record of truncated output, invalid HTML, or broken responsive layout as a reason. All judging was by a model (vision judge, 4 to 5 sites, one run each), not by people, and used models and prompts from before Sonnet 5.5, Opus 5.5 and GPT-6.2 Astra. The H2 question has therefore never been tested cleanly. Galileo III tests it.

Useful existing fact for H4: generated sites are already served under `SITE_CSP` (`sandbox allow-scripts allow-forms ...`, no same-origin, `object-src 'none'`). Inline script in a whole page is contained at the serving layer. Not a full answer: external URLs, forms and content truthfulness still need checks.

## 2. Experimental design: 36 sites

Models (via OpenRouter for all, so usage and cost are reported identically): `anthropic/claude-sonnet-5.5`, `anthropic/claude-opus-5.5`, `openai/gpt-6.2-astra`.

Architectures:
- **A, Forge section pipeline.** Run Forge's own `sectionBriefs`, `composeSection`, `assemble`, `dropFlaggedSections`, and the production claim check, unmodified, by importing them read-only from the Forge repo. The only change is a fetch interceptor in the harness that sends the unchanged `api.anthropic.com/v1/messages` request to OpenRouter and returns the answer in Anthropic's shape. Model comes from `QUEEN_DESIGN_MODEL`. This tests production code byte for byte with zero Forge edits. (Chosen over copying the prompt, which would drift.)
- **B, free-form whole page.** The Galileo II prompt: brief, image list, truthfulness rules, "one self-contained HTML file". No palette, layout or section rules.

Briefs (identical facts in A and B):
1. Quarry Roast (existing brief and six Wikimedia photos).
2. Mama Afia's Table (Accra restaurant and catering; existing one-sentence brief from `scripts/agency-eval.mts`).
3. Okonkwo & Reyes LLP (Manchester immigration law firm; existing brief from the same file).

Section pipeline A needs at least 3 sections, which needs owner facts (offers, differences, optional review). For briefs 2 and 3 I will write a short fact sheet that stays inside each brief's own words, mark it as test data, and give the same text to B. No invented awards or testimonials. Open for you to approve: the fact sheets before any run.

Images: no new generation. Quarry Roast reuses its six photos. Briefs 2 and 3 get six free Wikimedia Commons photos each (licence-checked, as in Galileo II). A's pipeline has one picture slot ({{IMAGE}}); B may use all six. This is an unavoidable architectural difference and will be reported.

Two independent outputs per cell: 3 models x 2 architectures x 3 briefs x 2 = 36. Optional control: one production template Home per brief (3 extra, cost about $0 because copy is shared).

Settings and unavoidable differences, to be recorded in the run folder:
- A: production request as is (max_tokens 6000 per section, Forge system prompt). One addition: `reasoning: {effort: "low"}` sent to all three so GPT's default reasoning cannot eat the 6000 cap. Production sends no reasoning field to Claude.
- B: max_tokens 32,000 incl. reasoning, `reasoning: {effort: "low"}`, streamed, as in Galileo II.
- Sampling: provider defaults (none sent).
- Claude arms go through OpenRouter, not Anthropic direct as in production.
- Shared inputs generated once per brief and reused across all conditions: home copy and direction (Sonnet 5.5), so copy quality cannot differ between cells.
- Truncated or incomplete output is rejected by `htmlCompleteness` (B) or counted as a failed section (A). No automatic quality retries. One retry only for infrastructure errors (network, 5xx). Failed generations are reported under reliability, excluded from aesthetic ranking.
- No manual edits to any candidate.

## 3. Evaluation

Reuse the blind comparison app, extended: 36 (+3) sites, random order, model and architecture hidden, opening screen, full desktop, full mobile.

Rated blind by people or ChatGPT, 1 to 5 each: professional quality, brand identity, perceived trust, emotional impact, originality, visual coherence, mobile experience. These form the **aesthetic score**.

Measured automatically and kept separate as **production readiness** (never mixed into the aesthetic score):
- Functional: console errors, failed requests, broken images, hidden text after scrolling, horizontal overflow, completeness.
- Accessibility: axe-core run in Playwright (free), contrast, alt text, heading order, focus, tap targets.
- Security and honesty: scripts, forms, external URLs, inline handlers; what Forge's own sanitizer would strip from B; claim check for invented facts; verbatim prices.
- Cost and time per site from provider-reported usage, kept in a separate reveal file.
Features not in the assignment (forms, bookings, payments) are not scored against any site.

No model judge is used, so evaluation costs $0 in API.

## 4. Required conclusions, and how each is answered

1. Best under Forge's architecture: A cells only, three models, per-brief and overall.
2. Best with freedom: B cells only.
3. Quality lost to constraints: B minus A, per model, with spread across two samples and three briefs.
4. Worth the cost: aesthetic points gained per added dollar, and cost to get one site at or above a set bar.
5. Production and security: readiness table for the winning cell; sanitizer diff; CSP behaviour.
6. Smallest change: decided from data. Candidates to examine, none built: (a) swap provider/model inside the existing section call only; (b) keep B whole-page generation but publish it through the existing sandbox plus a post-generation gate (completeness, accessibility, claim check, sanitizer-lite) and fall back to the template if the gate fails; (c) B composition with A's gates as a hybrid. H4 is judged on whether (b) or (c) keeps the score while passing the gate.

## 5. Cost estimate (OpenRouter list prices, checked 2026-11-28; Galileo II cost recomputed exactly from them)

Per million tokens, in/out: Sonnet 5.5 $2/$10, Opus 5.5 $4/$20, GPT-6.2 Astra $8/$40.

Assumptions. A: 5 sections per page (upper bound; Quarry has 4), about 4.5K input tokens per section, 3K output expected, 6K worst (the cap). B: Sonnet and GPT from observed Galileo II runs; Opus estimated (about 5K output) because it was not run.

| Item | Expected | Worst case |
|---|---|---|
| A, Sonnet, 6 sites ($0.195 to $0.345 each) | $1.17 | $2.07 |
| A, Opus, 6 sites ($0.39 to $0.69 each) | $2.34 | $4.14 |
| A, GPT, 6 sites ($0.78 to $1.38 each) | $4.68 | $8.28 |
| B, Sonnet, 6 sites ($0.046 to $0.125) | $0.28 | $0.75 |
| B, Opus, 6 sites ($0.11 to $0.25, estimated) | $0.66 | $1.50 |
| B, GPT, 6 sites ($0.132 to $0.42) | $0.79 | $2.52 |
| Production claim check (Opus) on 18 A pages | $0.72 | $1.08 |
| Shared copy and direction, 3 briefs | $0.15 | $0.30 |
| **Subtotal** | **$10.79** | **$20.64** |
| Reserve: smoke tests (about $0.30) and infrastructure-only retries | | $2.00 |
| Evaluation (no model judge; people and local tools) | $0 | $0 |
| **Total committed** | **about $11** | **$22.64** |

Ceiling you proposed: $25. Headroom at worst case: $2.36. Controls carried over from Galileo II: dry run first; a ledger that refuses any call whose worst case could pass the ceiling; provider-reported cost per call; an account-usage cross-check before and after; no automatic retries beyond the reserve. Spent so far on Galileo II: $0.442 (separate approval).

By model, expected: Sonnet about $1.45, Opus about $3.00, GPT about $5.47, shared about $0.87. GPT-6.2 Astra in the section pipeline is the single most expensive cell, because every section pays $40 per million output tokens.

## 6. Order of work after you approve

1. Build harness in `ideabylunch/galileo3/` (interceptor, runner, ledger, validators). No Forge edits.
2. Dry run showing the exact worst case. Smoke test, about $0.30.
3. Show you the briefs 2 and 3 fact sheets and photos before the full run (free, no model calls).
4. Full run with live ledger. Stop immediately if the ledger refuses a call.
5. Validation, blind app, then your ratings. Reveal only after ratings.
6. Report answering the six conclusions. No production change.

## 7. Decisions for you

- Approve the budget: $25 ceiling with about $11 expected.
- Architecture A = Forge's `composedHome` path (the only existing path where a model shapes layout), as described in section 0.
- Third brief = Okonkwo & Reyes LLP (existing). Or name another.
- Add the 3 free template-only controls.
- Who rates: you, ChatGPT, or both (36 sites, 7 questions each, is long for you; I can cut to one score per site plus a short comparison per brief).

---

# Founder approval and build record (2026-11-28)

Approved with changes: $25 ceiling, about $11 expected, A = `composedHome`, B = whole page, Sonnet 5.5 / Opus 5.5 / GPT-6.2 Astra, three briefs, two generations per cell, plus the three live-template controls (39 primary sites). Human rating cut to three questions (visual excellence, business identity, commercial trust; 1 to 5). Follow-ups only if budget remains: matched-image whole-page run, then one unrestricted winning-model site. No paid call until final execution approval. No Forge edits, nothing deployed.

## What was built (all in `galileo3/`, nothing in Forge)

- `src/main.ts`: harness bundled with Forge's own `app/lib` code by Forge's esbuild (`build.sh`). Forge's model calls go through one interceptor that rewrites each Anthropic request to OpenRouter, records the raw request and response, and enforces the ceiling. Every other outbound host is blocked.
- Ledger: each call reserves its worst case (input estimated at 3 characters per token, plus `max_tokens` at output price) before it is sent. A call is refused if actual spend + outstanding reservations + that worst case would pass $24.75. Failed, retried and refused calls are all logged with tokens, provider-reported cost and latency. Forge's own internal retry loop (`fetchWithRetry`) is therefore counted attempt by attempt.
- Commands: `plan` (dry run), `rehearse` (mock model, $0), `smoke`, `shared`, `primary`, `matched`, `unrestricted`. Only `--execute` spends.
- `validate.mjs`: browser and static validation, separate from taste: three viewports, axe-core accessibility, console and network errors, links and controls, forms, image handling, html-validate and css-tree, fact scan against the brief and supplied details, static security scan, a run under Forge's real `SITE_CSP`, and Forge compatibility evidence.
- `build-blind.mjs`: rating page (3 questions), anonymized screenshot packs per business for ChatGPT, and a separate REVEAL file.

Offline rehearsal ($0, mock model) passed for all three briefs: Forge's real `sectionBriefs`, `composeSection`, `assemble`, claim-check wiring and `buildSite` ran end to end, the hero photo reached the page, and the validator and blind builder worked on the output.

## Design decisions to know about

- Home page versus Home page. Shared copy is Forge's own production copy for the brief (`produceWebsite`, generated once per brief with Sonnet 5.5 under Forge's own settings). A rebuilds only Home from sections. B gets that Home copy plus the supplied details. The template control is the page Forge's live path produces from the same copy.
- Direction. Forge's creative step (`inventTerritories`, Sonnet 5.5) runs once per brief; the first direction is used for A and the control. B receives no palette or type rules, only copy and facts. Intrinsic to the architectures; reported.
- Images. A and the control get one picture slot (the hero photo). B gets six. Matched-image follow-up gives B only the same single photo.
- Settings. A: Forge's request as is (`max_tokens` 6000 per section); only addition is `reasoning: {effort: "low"}` on A section calls for all three models, so GPT's default reasoning cannot consume the cap. B: `max_tokens` 16,000 including reasoning, `reasoning: low`, streamed. Sampling defaults. Claude arms go through OpenRouter, not Anthropic direct. Web-search tools are stripped if any shared-step call requests them.
- Incomplete output is rejected and reported (reliability), never retried for quality; one retry only for infrastructure errors, within the ceiling.
- Blinding. Forge pages end with "Site by Forge". Screenshots and the rating pages use a copy without that one credit; originals are untouched and static scans use them. Page structure may still hint at the method; reported.
- Sandbox. `SITE_CSP` isolates origin but sets no script, connect, form or image restrictions. The validator therefore also reports static risks (external scripts, forms posting out, network and storage APIs) and what breaks under the sandbox. Sandboxing is not treated as proof of safety.

## Dry-run worst case (every call at its cap)

| Item | Expected | Worst case |
|---|---|---|
| A sections, Sonnet, 6 sites x 4 sections | $0.96 | $1.68 |
| A sections, Opus | $1.92 | $3.36 |
| A sections, GPT-6.2 Astra | $3.84 | $6.72 |
| A claim check (Forge's own, Opus), 18 pages | $0.58 | $1.66 |
| B whole page, Sonnet, 6 sites | $0.28 | $0.99 |
| B whole page, Opus | $0.66 | $1.98 |
| B whole page, GPT | $0.79 | $3.95 |
| Shared copy, direction and template control, 3 briefs | $1.35 | $2.40 |
| Smoke test | $0.02 | $0.05 |
| **Primary total** | **$10.39** | **$22.79** |

Unreserved headroom at worst case: $2.21. Follow-ups run only if actual spend leaves room: matched-image (9 sites) expected about $0.86, worst $3.53; unrestricted winner (3 sites) worst about $1.99. Earlier plan's $0.15 for shared inputs was too low because the live copy chain runs a writer, critic, facts and claim checks; corrected above.

## Execution sequence (needs founder approval)

1. Smoke test, about $0.02.
2. Shared inputs for the three briefs (about $1.35, worst $2.40). Checkpoint: show direction, copy and template control for approval.
3. Primary sites, Quarry Roast first as a checkpoint, then the other two briefs.
4. Validation, blind rating page, ChatGPT packs. Ratings, then reveal.
5. Follow-ups only with remaining headroom and approval.
