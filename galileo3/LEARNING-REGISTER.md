# Galileo learning register

Observations for later investigation. Nothing here is fixed during Galileo III, none of it changes a prompt or condition, and failed candidates are never regenerated. Each entry says whether it is a **confirmed production defect**, a **possible harness artefact**, or an **open question**.

Source for entries 1 to 6: Quarry Roast results, founder checkpoint 2 (2026-11-28). Entries from later businesses are appended.

| # | Observation | Classification | Evidence so far | Next step (after the primary experiment, subject to budget) |
|---|---|---|---|---|
| L-1 | Does whole-page generation offer engineering reliability advantages as well as creative ones? | Open question | Quarry: whole-page 6 of 6 built and complete; section pipeline 4 of 6 built. Whole-page pages also reported fewer axe-core issues than the section pipeline and the template. | Compare reliability across all three businesses before concluding. Keep reliability separate from taste. |
| L-2 | Exact-string validation is brittle. Compare it with normalised visible-text and semantic checks. | Confirmed production behaviour (Forge's `hasVerbatim` in `composedHome.ts`) | All six Quarry section-pipeline prices sections failed the exact-wording check; in the sections examined the price was split across markup or a name was shortened. | Replay the saved raw section responses offline through a normalised and a semantic check and count how many would pass. No new model calls. |
| L-3 | When an unsupported claim is found, repair the content instead of discarding the whole website. | Confirmed production behaviour (a flagged hero drops the whole Home) | Two Quarry section-pipeline Sonnet generations produced no page because the hero held "No investors, deliberate growth". Related to PROBLEMS P-12. | Design a targeted repair that is re-checked after the edit. Not built here. |
| L-4 | Why does the production template report more accessibility issues than the generated whole-page sites? | Open question | Quarry axe-core nodes on desktop: template 14, section pipeline 8 to 9, whole page 0 to 2. | Read the axe rule list per page (stored in each `validation.json`) and find which rules the template repeats. |
| L-5 | Record generation failures as a separate production-reliability metric. | Method decision | Failures are logged per cell with finish reason, sections returned and claim flags, and are excluded from aesthetic ranking. | Report reliability per model and architecture alongside, never inside, the aesthetic scores. |
| L-6 | Keep confirmed production defects apart from possible harness artefacts. | Method decision | Example: the 500-token quality-review failure (PROBLEMS P-11) is **unconfirmed** and may come from OpenRouter dropping Forge's `output_config: {effort: "low"}`. The "404" in every sandbox test is my test server missing a favicon. | Verify P-11 with one direct Anthropic call after the primary experiment, only if budget remains. Label every finding with one of the three classes above. |

## Classification key

- **Confirmed production defect:** reproduced by Forge's own unmodified code, independent of how the harness routes calls.
- **Possible harness artefact:** could be caused by the OpenRouter route, the interceptor, the test server or the blinding copy. Not to be reported as a Forge fault until reproduced directly.
- **Open question:** a pattern worth examining, no cause yet.

## Added from Mama Afia's Table (2026-11-28)

| # | Observation | Classification | Evidence so far | Next step |
|---|---|---|---|---|
| L-7 | A whole-page generation changed a photo address, so two images failed to load. | Open question (model reliability, not a Forge defect) | One whole-page site's page requested a Wikimedia path that does not exist (a digit inserted into the folder name); the browser blocked the 404 response. The other eleven whole-page generations across two businesses used the supplied addresses correctly. | Add an image-address check to the production gate for any whole-page route; count how often it happens over more samples. |
| L-8 | The exact-wording price check passed far more often when the offers were short and had no prices. | Confirmed production behaviour, supports L-2 | Mama Afia: the price section passed in 4 of 6 section-pipeline generations. Quarry: failed in 6 of 6, where one offer carried "from £15/month" and others were long phrases. | Replay saved sections through a normalised check (L-2). |
| L-9 | The fact-check flagged a section heading, "The price list", as an unsupported claim, which removed that section. | Confirmed production behaviour (false positive) | One section-pipeline generation for Mama Afia lists "The price list" as flagged, although the business supplied no prices; the heading itself is not a claim. Related to L-3 and P-12. | Review how flagged phrases map back to sections; consider ignoring headings. |

## Added from the blind ratings of Quarry Roast and Mama Afia's Table (2026-11-28)

Ratings by ChatGPT from anonymous screenshots are in `ratings-chatgpt-blind.json`. Models and methods are still hidden. Classifications below stay open until the reveal and the law firm ratings.

| # | Observation | Classification | Evidence so far | Next step |
|---|---|---|---|---|
| L-10 | Strong separation between the best and worst designs. Top-rated: Quarry 09, 10, 05; Mama Afia 17, 13, 14, honourable mention 21. Reviewer's words for the strongest: coherent whole-page art direction, distinctive typography, strong identity, photographic storytelling, restraint, emotional appeal, commercial credibility, consistency across desktop and mobile. For the weakest: excess whitespace, disconnected components, repetitive layouts, weak emotional engagement, limited photographic storytelling, generic identity. | Open question (qualitative, one rater) | Scores spread from 2 to 5 inside both businesses, with few middle scores. | After the reveal, test whether the strong and weak groups line up with model, architecture or image availability, and check the reviewer's reasons against the screenshots. |
| L-11 | Did the strongest designs use the shared copy verbatim, or take extra freedom with headlines and presentation? | Open question | `copy-use-analysis.md` (heuristic text match, no identities). The shared headline was used word for word on 21 of 24 sites. The three exceptions-to-note: Mama Afia 17 replaced it with the business name and 21 shortened it to "Home-style Ghanaian food", and both were top-rated. All three top Quarry sites used the shared headline verbatim. Reuse of shared Home sentences does not separate winners from losers: Quarry top sites reused 6 to 7 of 10, bottom sites 3 of 10, but Mama Afia sites 18 and 23 reused 7 of 10 and scored 2. | Re-read the top and bottom pages side by side after the reveal; treat sentence matching as a rough guide only (it counts hidden About and Services pages differently). |
| L-12 | Ratings so far come from one reviewer. The experiment design also called for the founder to rate the finalists independently; see L-21 on the provenance of the ratings that came back. | Method note | Finalists by ChatGPT's ranking: Quarry 09, 10, 05; Mama Afia 17, 13, 14, 21. | Founder rates those finalists in the rating page before any reveal. |

## Added from Okonkwo & Reyes LLP (2026-11-28)

| # | Observation | Classification | Evidence so far | Next step |
|---|---|---|---|---|
| L-13 | Forge's fact-check flagged plain restatements of the supplied facts as unsupported, and one flag dropped a whole page. | Confirmed production behaviour (false positives), supports L-3, L-9 and P-12 | Flagged lines include "Book a fixed-fee consultation with one of our two partners" and "A small firm run by two partners", although the brief says two partners and fixed-fee consultations. In one section-pipeline generation the hero was flagged, so no page was built (11 of 12 law generations produced a page). | Replay the flagged lines against the supplied facts to count false positives; test a check that matches meaning, not wording. |
| L-14 | A second whole-page generation requested a photo address that does not exist, so one image failed to load. | Open question (model reliability), updates L-7 | Mama Afia had one such page (two failed images); the law firm has one more (one failed image). Two of 18 whole-page generations so far. | Count again across the follow-ups; consider an image-address check in any whole-page route. |

## Added from the law firm ratings (2026-11-28)

All 36 built sites now have ChatGPT ratings (`ratings-chatgpt-blind.json`). A second set of finalist ratings was exported from the finalist page before the reveal (provenance unconfirmed, L-21).

| # | Observation (what was seen) | What is not concluded | Verified |
|---|---|---|---|
| L-15 | Law firm ratings span 2 to 5. Preferred ranking: 29, 25, 34; honourable mention 35. The six highest-rated sites (25, 29, 34, 28, 35, 36) averaged 0.5 axe-core accessibility issues; the six lowest-rated (26, 32, 27, 30, 31, 33) averaged 7.67. | Higher ratings do not show that accessibility drives quality, or the reverse. The two measures may share a cause, such as the way each page was built. Reliability and accessibility are reported apart from ratings. | Both averages recomputed from the stored validation files: 0.5 and 7.67 confirmed. |
| L-16 | The two highest-rated law sites (25 and 29) each used one of the six provided photographs. | This does not show that photo count is irrelevant. All six of the lowest-rated sites also used one photograph, and 8 of the 12 law sites used one, so photo count does not separate good from poor here. Creative direction, structure and copy handling vary together with it. The hypothesis that the advantage comes mainly from photographic availability is weakened for this business, not disproved, and the matched-image follow-up has not been run. | Photo counts recomputed from validation files: 25 and 29 used one each; the lowest six used one each; the 12 sites used 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 4, 2 (Sites 25 to 36). |

## Added at the reveal (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-17 | Whole-page generation: 18 of 18 built, mean 4.59, $0.087 per built site. Section pipeline: 15 of 18 built, mean 2.27, $0.146. Live template 3.11. The section pipeline scored below the template in all three businesses. | Observed result, one main rater, two samples per cell | `REPORT.md`, `analysis-tables.md` | Run Forge's fact-check over the whole-page pages before adoption. |
| L-18 | L-4 answered: the template's and section pipeline's accessibility issues are almost all landmark rules in Forge's shared page shell. Whole-page pages had fewer issues but 5 were serious (contrast and label). | Confirmed by measurement | axe rule lists in each `validation.json` | Fix the shell's landmarks; add a contrast check to any whole-page gate. |
| L-19 | Photo count does not explain the gap: whole-page pages with 2 or fewer photos averaged 4.61, with 3 or more 4.58; in the law firm, whole page on 1 to 2 photos averaged 4.60 against 2.47. | Observed, not randomised | `REPORT.md` confounds section | Matched-image follow-up is optional and unlikely to change the decision. |
| L-20 | Model-written pages sometimes alter a photo address (2 of 18, both Opus; one carried an `onerror` fallback). | Open question, model reliability | `TECH-afia.md`, `TECH-law.md` | Add an image-address check to any whole-page route. |

## Added with the fact-check and provenance correction (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-21 | The finalist ratings exported from the finalist page cannot be shown to be the founder's. They are labelled "second finalist ratings, provenance unconfirmed" and are not counted as independent human evidence. | Method correction | `ratings-finalist-page-export.json`; `REPORT.md` agreement section | The founder should confirm who produced them, or rate the finalists himself, before human-versus-model claims are made. |
| L-22 | Forge's production fact-checker, run on the visible text of all 18 whole-page pages ($0.23): 10 pages had at least one flagged statement (21 statements), 8 pages none. No clear false positives. 14 of the 21 came from the shared Forge copy, which the same checker had accepted earlier ("No investors, deliberate growth" on 6 Quarry Roast pages; "before you walk in" on 2 law pages). 7 were added by the models ("where it's roasted" on 2 Quarry Roast pages, "one kitchen, every occasion", "by design", a photo caption "Manchester Town Hall"). All 18 pages carried every supplied key fact (keyword check). | Observed; checker is not deterministic | `FACTCHECK-REPORT.md`, `runs/*.B.*/factcheck/` | Repair by removing the flagged statement, then re-check (as designed); fix the shared copy's "no investors" overstatement. |

## Added from the financial exposure audit, the fact-check and the circuit-breaker build (2026-11-28)

Only validated findings are listed. "V" means verified from an account, the database, the code or a test; the rest is labelled.

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-23 | The free path lets any visitor run the whole paid build free: the payment gate always passes while `FORGE_FREE_PERIOD` is on, and publishing has no payment check at all. 10 projects are published and hosted, all unpaid. | Confirmed production behaviour (V) | Database: 10 published, 10 unpaid, 0 deploy acceptances; `publishAction` has no payment check | Gate publishing and hosting with the same rule as building; give the free period an end (PROBLEMS P-15) |
| L-24 | 80% of recorded model spend ($9.28 of $11.63) has no project attached, so cost per prospect cannot be measured; image and screenshot spend is not metered; the daily-budget table has no rows after 15 November. | Confirmed (V) | Aggregate queries of `cost_events` and `daily_budget` | Scope every call to a project and metering of all paid hosts (done in the breaker branch for the free path; remaining scopes listed in the PR) |
| L-25 | Three document pages (`/proposal`, `/presentation`, `/binder`) called the model on every view with no limit. | Confirmed (V from code); fixed on the breaker branch, not released | Code audit; 6 cache tests pass | Release with the breaker after approval |
| L-26 | A reserve-before-spend breaker with one fetch wrapper, constants-only limits, an emergency switch and fail-closed behaviour was built and tested: 24 breaker tests and 6 page tests pass on an in-memory Postgres. | Implemented, not released. **Unverified:** true multi-connection concurrency (the in-memory test serialises queries), behaviour on real Neon, SDK path in production | `spend-circuit-breaker` branch, draft PR #166 | Verify on a throwaway Neon branch before release |
| L-27 | Forge's own fact-check on 18 whole-page pages: no clear false positives; 14 of 21 flagged statements were inherited from the shared Forge copy ("no investors" overstates "no investor pressure"), 7 added by models. | Confirmed (V) | `FACTCHECK-REPORT.md` | Validate and correct the source copy before generating from it (Constitution E1) |
| L-28 | Stripe has never delivered a webhook event (`stripe_events` empty), Paystack has no secret for any currency, and the two Forge documents disagree on whether Stripe is live. Payment has never been exercised. | Confirmed (V) for the counts and secret names; **U** for key mode | Database, Worker secret names, documents | One Stripe test-mode payment on staging, with approval (`PHASE2-COMMERCIAL-VERIFICATION.md`) |
| L-29 | After the price became $799, the Africa prices were not re-based: Kenya (about $930) and South Africa (about $850) now cost more than the US price. The code default price is still $2,400. | Confirmed (V from code and the document's own exchange rates) | `regionalPricing.ts`, `packagePrice.ts`, `AFRICA_PRICING.md` | Founder decides the intended prices; one source of truth (P-19) |
| L-30 | `wrangler` on this Mac is logged into a different Cloudflare account from the one that holds the live Worker; a manual deploy would create an empty Worker in the wrong account. | Confirmed (V) | `wrangler whoami` versus the account listing | Confirm the account of the GitHub deploy token before any release |
| L-31 | Hosting, stored versions, uploaded photos, revision rounds and support are promised with no end, no counting and no funding; chargebacks are uncapped by policy. | Confirmed (V from code and terms) | `HOSTING-AND-SUPPORT-POLICY-PROPOSAL.md` | Founder chooses a policy for future customers only |
| L-32 | No marker separates internal test projects from genuine prospects, so conversion and cost-per-prospect figures are mixed. | Confirmed (V) | Heuristics: 2 of 32 names look like tests, 0 tester tags, 1 email, 2 visitor ids | Add an origin and an internal flag; report them apart |
| L-33 | At the founder's limits ($50 a month, $3 a day, $0.75 per unpaid project) a full free build (about $0.55 to $1.50 by the repo's own estimate) may exceed the per-project cap and stop part-way, falling back to the safe template. | **Unverified estimate**; a real consequence of the limits to decide | Repo estimate; breaker behaviour | Decide whether the free build waits for payment or verified email, or the cap is different for the build |

## Breaker verified on a real database (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-34 | L-26's concurrency gap is closed for the database layer: on a real Neon database with simultaneous connections, 9 of 9 checks passed (exact caps under 40 and 20 simultaneous requests, compensation when the month binds, exact settling, real-wrapper counters equal real cost, fail closed, down migration). Reservation adds about 97 ms median per paid call. Worst-case reservations are conservative: a simultaneous burst can be refused although real costs would fit. | Verified (V) | `scripts/verify-breaker-neon.mts`, PR #166 comment | Still unverified: running inside the Cloudflare Worker; Browser Rendering is not metered |

## Portfolio scan (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-35 | The Forge exposure pattern exists elsewhere. In ideabylunch, an anonymous POST to `/api/video/generate` submits a paid video job with no auth, limit or cache (confirmed by me); the logo and website-builder routes are reported to be similarly ungated. No repository has a budget module. Only 6 of about 60 repositories could be scanned because the rest are evicted by iCloud; the others are UNKNOWN. | Confirmed for the video route; reported for the rest | `PORTFOLIO-SPEND-EXPOSURE-SCAN.md` | Apply the breaker starter to ideabylunch first, on your approval; download the other repositories before scanning them |

## Whole-page engine built (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-36 | Whole-page generation is built behind `FORGE_WHOLE_PAGE` (off), stacked on the spend breaker (draft PR 167, Forge branch `whole-page-engine`): one capped Opus call for the chosen direction; a parser-based rebuild to declarative HTML and CSS; Forge's own form, prices and reviews; bounded repairs; Forge's fact-checker with removal and re-check; Forge's own publish checks; an in-page Content-Security-Policy; template fallback. 21 new tests; full suite passes. | Implemented, not released. **Unverified against the live API** (no paid call) | `docs/WHOLE_PAGE.md` | One small approved real build before the flag is considered |
| L-37 | Looking at the rendered output found a defect the unit tests did not: the CSS import of a font stylesheet contains semicolons, so the first sanitiser version cut the import in the middle and swallowed the colour variables after it (the page turned white). Fixed and covered by a regression test. Lesson: render real model output and compare it with the original, not only assert on strings. | Confirmed (V) | Side-by-side screenshots before and after the fix | Add a rendered before-and-after check to any pipeline that rewrites model output |
| L-38 | Under Forge's real response headers plus the page's own policy, the inquiry form posts the right fields to Forge's endpoint with no policy violation, inline scripts are blocked, and a real model page keeps its design after sanitising (cream background, fonts, call to action). Mobile overflow caused by the form's box sizing was found and fixed. | Verified in Chrome on a same-origin test server; hosted and custom-domain paths **unverified** | Browser check script output | Exercise a hosted `workers.dev` site and a custom domain |
| L-39 | The new route cannot be released ahead of the breaker: one build reserves up to about $0.20 for the page and about $0.09 per fact-check round, so under the $0.75 unpaid-project limit a project that already spent most of it falls back to the template. | Design consequence, estimate | `docs/WHOLE_PAGE.md` | Decide the free-period rule (PROBLEMS P-15) before enabling |

## Semantic fidelity (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-40 | **Principle: semantic fidelity (Constitution E5).** In the first real Opus whole-page build (Quarry Roast), the brief said "no investor pressure" and the model wrote "0 investors" and "We answer to no investor": a qualified statement hardened into an absolute and a number. Forge's independent fact-checker flagged it in all three rounds (8 statements flagged, 7 removed by repair), one survived two repairs, and the engine fell back to the template instead of shipping it ($0.19). A prompt rule was then added (stay at the strength of the supplied facts; do not harden soft statements; do not turn descriptions into numbers); the second real build ($0.18) passed the fact-check in one round with nothing flagged. | Confirmed (one failure, one pass: **not** proof the prompt rule is reliable). The independent check, not the prompt, is what stopped the bad page | `runs/wholepage-quarry/` (first build's call logs), commit `719080d` on `whole-page-engine` | Treat the checker as the control and the prompt as a helper. Consider a deterministic check that flags figures and absolutes ("0", "no", "every", "all", "never") in the output that the source does not contain. Apply the principle to every repository that generates claims, starting with health, legal, financial and inspection apps |

## Business completeness (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-41 | Forge checks that a site works and that its claims are true, but nothing defines what a complete site for a given business is. The copy brief fixes four pages (Home, About, one offer page, Contact); there is no founder, team, credential, history, process, FAQ or legal input or output; no business-maturity concept; no privacy notice although the form collects names and emails. The real Quarry Roast page had four sections and looked strong only because the brief carried the founder story. Existing machinery (business type and profile, owner facts, claim checker with owner questions, draft mode) already supplies the right pattern: show the gap, ask, never fill. | Confirmed by code reading and one real output; not tested at scale | `BUSINESS-COMPLETENESS-ASSESSMENT.md` | Approve the completeness blueprint and maturity question; build the deterministic steps first (no model cost); one approved real build to test whether a complete page fits one call |

## Holistic and founder assessments (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-42 | A complete business presence mixes things no generator can supply (people, credentials, proof) with things Forge can supply deterministically (privacy notice, structured data, consistency checks). Customer sites have no privacy notice although the form collects personal data. | Confirmed | `HOLISTIC-BUSINESS-EXCELLENCE-ASSESSMENT.md` | Deterministic privacy notice (needs approval) |
| L-43 | Changing the generation route can silently drop what the old route provided: whole-page output carries no structured data, and its brand consistency with the kit is unchecked. | Confirmed (structured data, two outputs); possible (brand consistency, not verified) | Two real outputs | Diff routes against a fixed checklist before shipping one |
| L-44 | Hotlinked third-party images are a portability, privacy and performance risk in any generated site. | Confirmed for the output; effect on the downloaded file not verified | Real output | Decide image hosting at publish |
| L-45 | Forge mirrors understanding and varies directions strategically in its data, but shows neither: direction cards show mainly the concept; positioning is a form; the founder's motivation and ambition are not captured; no possibilities are offered; no founder-reported measure exists. | Confirmed by code reading | `FOUNDER-EXPERIENCE-ASSESSMENT.md` | Ranked recommendation awaiting approval |

## Launch readiness (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-46 | Merging to `main` deploys Forge, and the deploy does not run migrations. A fail-closed breaker without its tables would refuse every paid call. Release order is itself a safety control. | Confirmed (workflow file) | `.github/workflows/deploy.yml` | Constitution H1, H2 |
| L-47 | Payment gates builds, revisions and the brand kit, but not publishing or hosting. A gate placed on the first step of a flow can be bypassed by a later step. | Confirmed by code reading | `publishAction` versus `buildAllowed` | Gate every step that delivers value or creates a continuing cost |
| L-48 | A code default that differs from the configured value ($2,400 versus $799) turns a missing variable into a silent price change. | Confirmed by code reading | `engagementBilling.ts`, `wrangler.jsonc` | Missing configuration fails the deploy check |
| L-49 | One real build passing out of two is not a reliability rate. The independent fact-check, not the prompt, is the control. | Confirmed (L-40) | Real builds | Test on more briefs only if evidence is wanted before enabling |

## Commercial policy (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-50 | Free discovery plus one private preview, then paid production, matches the agreement text and costs about $0.40 average (about $0.58 worst) per prospect with a whole-page preview, against the $0.75 cap. | Derived from measured $0.214 average over 11 projects plus a measured whole-page build | Production ledger, read-only | Preview/production split (plan section 1) |
| L-51 | 80 percent of recorded Forge AI spend ($9.28 of $11.63) had no project attached: an operator task runner on a 10-minute cron, with a $7.64 burst in one day. Under a $1 daily ceiling it can starve customers. | Confirmed (read-only query) | `cost_events` | Background executor off for the pilot; carve out |
| L-52 | A shared ceiling is first come, first served. Without a reserve for paid work, prospects can spend what a paying customer needs. | Confirmed by code reading | `reserveSpend` | Reserve and a capacity check before payment |
| L-53 | The tester exemption was authorised by a URL tag, which anyone can supply. | Confirmed by code reading | `paymentGate.ts` | Operator grants, capped, expiring, logged |

## PR 170 findings (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-54 | Several paid project paths ran outside any cost scope (positioning, specialist deliverables, funnels, video plans, project stories), so a prospect's $0.75 ceiling undercounted them; the rest of the unattributed spend came from the autonomous task runner. | Confirmed by code reading; consistent with the ledger (80% unattributed) | `ensurePositioning`, `launchServices`, actions | Scoped to the project; unattributed paid calls refused unless a purpose is listed |
| L-55 | The chosen-design page `/p/<slug>` was public as soon as it existed, so a "private preview" would have been public. | Confirmed by code reading | `publishedPitchBySlug` | Public only after payment clears |
| L-56 | Real Opus whole-page output matched the direction's accent and name but used different typefaces and no logomark: brand consistency beyond colour was not guaranteed. | Confirmed on one real output | `brandCheck` against the Quarry fixture | Prompt asks for the brand typefaces as a strong preference; logomark not yet injected |
| L-57 | Adding a privacy notice at serve time changed the bytes the launch verification compared; the check had to compare the stored page for integrity and the notice-added page for the live copy. | Confirmed by code reading | `engagement.ts` | Test pins both comparisons |
| L-58 | The Neon figure in an earlier plan (12 of 100 compute hours) was wrong: the provider reports 47.8 CU-hours used this month. | Confirmed (read) | `docs/INFRASTRUCTURE_COSTS.md` | Corrected; free plan suspends compute at the limit |

## Business ecosystem audit (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-59 | Forge has a front-only starter business card (exact 3.5 x 2 in, no bleed, no safe margin, system fonts, no logomark, no QR, no PDF), a basic letterhead and a plain-text signature, inside the paid brand kit but not in the advertised package. They are starter designs, not print-ready assets. | Confirmed by code reading | `brandKitZip.ts` | Reword as starter designs; print-ready pack is a deferred option |
| L-60 | The pricing page promises "a binder with every deliverable in one PDF" but the binder is the pitch document: it omits the website, social kit, article and SEO check. | Confirmed by code reading | `binder.ts` headings | Reword the claim (class C), or later build the Business Launch Book |
| L-61 | A paid asset can be reachable from a free preview by an unguarded address: the public brand-guidelines page and the binder were. | Confirmed; fixed in PR 170 | `/b/[slug]`, `/binder/[id]` | K6: audit every address against the preview |
| L-62 | Data collected for a purpose that no output uses (a tax number "for invoices", with no invoice) is a sign of an unfinished flow. | Confirmed by code reading | `businessDetails.ts` | Inventory collected-but-unused data |
| L-63 | A substantially richer launch kit (cards, letterhead, signature, social images, company profile, Launch Book) is deterministic and costs $0 AI; effort about 15 engineer-days. | Estimate | `docs/BUSINESS_ECOSYSTEM_AUDIT.md` | Wait for customer evidence |

## Commercial readiness (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-64 | Forge answers "who will buy" and "why choose me" well (positioning, strategist segments, proof stances, evidence prompts) but leaves "what should I sell", "how will they find me" (no Google Business Profile or WhatsApp Business help) and "how will I make money" to the owner. | Confirmed by code reading | `docs/BUSINESS_ECOSYSTEM_AUDIT.md` addendum | Checklists inside the Launch Book, only after customer evidence |
| L-65 | A personalised First 100 Customers plan can be assembled from data already held, with fixed checklists by business type, at $0 AI. | Estimate | Same | Part of Launch Book (P12) |
| L-66 | Gift cards, vouchers and employee ID cards look like simple templates but carry regulatory or security meaning; they need labelled caution, not silent inclusion. | Judgement | Same | Template only, with owner responsibility stated |

## Founder clarifications (2026-11-28)

| # | Observation | Classification | Evidence | Next step |
|---|---|---|---|---|
| L-67 | Refusing to invent financial projections must not suppress legitimate product, service, pricing-model and revenue-opportunity recommendations; the line is labelling (recommendation versus verified fact versus forecast), not silence. | Founder decision | Constitution L3a | No functionality added |
| L-68 | Do not pre-rank deliverables (for example the Launch Book over business cards); customer demand, effort, usefulness and incremental cost set the order. | Founder decision | Constitution L5 | Audit wording amended |
