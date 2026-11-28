# Galileo III: reveal and analytical report

Prepared 2026-11-28 after all ratings were recorded. Models and methods were revealed only after ChatGPT rated all 36 built sites and a second set of ratings for the 11 finalists was exported from the finalist rating page. The provenance of that second set is not confirmed, so it is not attributed to the founder or treated as independent human evidence (see "Agreement" below). Full tables are in `analysis-tables.md`, the label-to-model mapping is in `REVEAL.md`, and raw evidence is in `runs/`.

## The short answer

1. **How the page is generated mattered far more than which model generated it.** Whole-page generation scored 4.59 out of 5 on average. Forge's experimental section pipeline scored 2.27. The live production template scored 3.11.
2. **Whole page was also the more reliable and the cheaper route.** 18 of 18 whole-page generations built; 15 of 18 section-pipeline generations built. Whole page cost $0.087 per built site; the section pipeline cost $0.146.
3. **The section pipeline was worse than the template Forge already ships.** It should not be adopted.
4. **Among models, with whole-page generation:** GPT-6.2 Astra 4.89, Opus 5.5 4.72, Sonnet 5.5 4.17. Sonnet is the cheapest at $0.039 a site and every Sonnet page scored 4.0 or better.
5. **Recommendation:** add whole-page generation to Forge behind safeguards, and keep the template as the fallback. Details and the one decision I need from you are in "Recommended production architecture".

Caveats that matter, explained below: one main rater, two samples per cell, the section pipeline got one photo and Forge's palette while whole page did not, and Forge's fact-checker was not run on whole-page text.

## What was run

36 generations (3 models x 2 architectures x 3 businesses x 2 samples) plus 3 live-template controls, one per business. 33 of the 36 produced a page. Everything was generated, validated and rated unedited and unselected. Total spend: **$4.19 of the $25 ceiling** (shared copy and direction for all three businesses $0.43, smoke test $0.001, the 36 generations $3.75). Nothing in Forge was changed and nothing was deployed.

## Model and architecture performance

Rating = mean of ChatGPT's three scores (visual excellence, business identity, commercial trust), over pages that were built. "Cost per built site" includes the cost of failed attempts, so reliability is inside the cost.

### By architecture

| Architecture | Built / attempted | Mean rating | Sites at 4.0 or above | Sites at 4.5 or above | Total cost | Cost per built site | Mean time |
|---|---|---|---|---|---|---|---|
| Whole page | 18 / 18 | 4.59 | 18 | 10 | $1.57 | $0.087 | 31 s |
| Section pipeline (Forge experimental) | 15 / 18 | 2.27 | 0 | 0 | $2.18 | $0.146 | 13 s |
| Live production template (control) | 3 / 3 | 3.11 | 0 | 0 | none beyond shared | none | n/a |

### By model

| Model | Whole page rating | Whole page cost per site | Whole page sites at 4.5+ | Section pipeline rating | Section pipeline built |
|---|---|---|---|---|---|
| GPT-6.2 Astra | 4.89 | $0.108 | 6 of 6 | 2.28 | 6 / 6 |
| Opus 5.5 | 4.72 | $0.115 | 4 of 6 | 2.13 | 5 / 6 |
| Sonnet 5.5 | 4.17 | $0.039 | 0 of 6 | 2.42 | 4 / 6 |

Pooled across both architectures the three models look almost identical (3.47, 3.55, 3.58) because the architecture effect swamps the model effect. Inside the section pipeline the three models are indistinguishable (2.1 to 2.4). Inside whole page they separate: GPT and Opus produced the strongest pages, Sonnet a competent, lower tier.

GPT costs $0.108 a page against Opus at $0.115, although its price per token is double, because it wrote far fewer tokens (about 2,000 to 2,800 against 3,900 to 7,500 for Opus).

### By industry

| Business | Whole page | Section pipeline | Live template |
|---|---|---|---|
| Quarry Roast | 4.50 | 2.17 (4 of 6 built) | 3.00 |
| Mama Afia's Table | 4.72 | 2.17 | 3.33 |
| Okonkwo & Reyes LLP | 4.56 | 2.47 (5 of 6 built) | 3.00 |

The same ordering holds in all three industries. Whole-page ratings by model and industry (two samples each): Quarry Roast GPT 4.83, Opus 4.67, Sonnet 4.00; Mama Afia Opus 5.00, GPT 4.83, Sonnet 4.33; law firm GPT 5.00, Opus 4.50, Sonnet 4.17. Sonnet is lowest everywhere; GPT and Opus trade the lead, so their order is not settled.

## Cost

| Measure | Whole page | Section pipeline |
|---|---|---|
| Cost per generation attempt | $0.087 | $0.121 |
| Cost per successful build | $0.087 | $0.146 |
| Cost per deliverable rated 4.0 or above | $0.087 | none: no section-pipeline page reached 4.0 (highest 3.0) |
| Cost per deliverable rated 4.5 or above | $0.157 | none |

By model, whole page: Sonnet $0.039 per site rated 4.0 or above; GPT $0.108 per site rated 4.5 or above; Opus $0.173 per site rated 4.5 or above. The three failed section-pipeline attempts wasted $0.29. The shared copy and direction cost about $0.14 per business and is the same for every route.

Not yet priced: the safeguards I recommend (fact-check, image check) at roughly $0.05 a page, and repair or retry cost.

## Generation reliability, failed builds included

| | Section pipeline | Whole page |
|---|---|---|
| Built a page | 15 of 18 (83%) | 18 of 18 (100%) |
| No page at all | 3: Forge's fact-check flagged a line in the hero and Forge discards the page when the hero is flagged | 0 |
| Page built but a section missing | 6 of 15 built pages had no price section. The price check failed in 8 runs: all six Quarry Roast runs (two of those then produced no page at all) and two Mama Afia runs | not applicable |
| Truncated or incomplete output | 0 | 0 |
| Broken or wrong image address | none | 2 of 18 (both Opus; one page carried a fallback script that swapped in a different photo) |

The section pipeline's problems come from Forge's own checks (exact-wording price match, claim gate), not from model failures. The whole-page weakness is that models occasionally alter a photo address.

## Accessibility and technical quality

| | Section pipeline | Whole page | Live template |
|---|---|---|---|
| Mean accessibility issues (axe-core, desktop) | 8.3, all "moderate" | 1.3 (19 moderate, 5 serious across 18 pages) | 12.3 (35 moderate, 2 serious) |
| Mean HTML errors | 5.1 | 1.3 | 5.7 |
| CSS parse errors per page | 1.0 | 0 | 0 |
| Horizontal overflow on mobile | none | none | none |
| Console errors | none | none | none |

Why the template and section pipeline score worse (register item L-4): nearly all of their issues are page-landmark rules ("content not inside a landmark", "one main region"): 124 of the section pipeline's 125 issues, and most of the template's. This is Forge's shared page shell, not the generated sections, and looks cheap to fix. One honest caution: whole-page pages have fewer issues but the ones they have are more severe (5 colour-contrast or label problems against none in the section pipeline), so a contrast check belongs in any gate.

## Security findings

Across all 33 built pages: no iframes, no forms posting to other hosts, no fetch/XHR/beacon calls, no top-window navigation, no email addresses and no phone numbers (the scan's only phone-like matches were file numbers in the photo credits). Only outside resources: Google Fonts and the Wikimedia photographs. Three inline event handlers appeared, all in whole-page pages, all `onerror` image fallbacks (benign, but Forge's current sanitizer would remove them). Whole-page pages ran fewer scripts (0.4 per page against 1.0 for Forge pages, which always carry Forge's page-switching script).

These are findings about this sample, not a guarantee. Forge's publishing sandbox isolates a page's login origin but does not restrict where a page may load scripts from, send data, or post forms. A model-written page could do those things. Before any whole-page route ships, the policy needs to be tightened (restrict script, connect and form targets, allow only known image and font hosts) and tested. I have not tested a stricter policy.

## Business-fact accuracy

Heuristic scan of all 33 pages: no invented prices, percentages, awards, certifications, testimonials, emails or phone numbers. Worth noting: "Est. 2019" and "Since 2019" are supported (founded 2019); "already trusted by 40+ independent cafes" slightly overstates "supplies 40+ cafes"; footers on some whole-page pages show 2026, which is not in the source.

The limits of this evidence: it is pattern matching. Forge's own claim-checker ran on the section-pipeline pages (and flagged several plain restatements as unsupported, false positives that dropped sections or whole pages). It was **not** run on whole-page text, to avoid new spend, so whole-page factual accuracy is unproven. Running it costs about $0.05 a page and is the first thing to do before adopting.

## Agreement between ChatGPT and the second finalist ratings (provenance unconfirmed)

**Provenance correction.** An earlier version of this report called these ratings the founder's. The file was exported from the finalist rating page, but nothing in it shows who or what produced the scores, so they are labelled here as a second set of finalist ratings of unconfirmed provenance (`ratings-finalist-page-export.json`). They must not be attributed to the founder, and must not count as independent human evidence, unless the founder confirms they are his own. The numbers below describe agreement between two sets of scores only.

The second set covers only the 11 finalists ChatGPT ranked highest.

- Mean per-site average: ChatGPT 4.85, second set 4.76. Mean absolute difference 0.27.
- Of 33 individual scores, 20 matched exactly, all 33 were within one point, the second set scored 8 lower and 5 higher.
- Both gave a perfect 5.00 to Sites 09, 10 and 17. The second set also gave 5.00 to 34 and 35 (ChatGPT 4.67 and 4.33) and scored Sites 13 and 14 lower (4.33 against 5.00, mainly business identity).
- The rank correlation across these 11 is slightly negative (-0.30). That is not meaningful: all 11 scored between 4.3 and 5.0, so there is almost no spread to correlate.
- Possible same-family preference: ChatGPT rated GPT pages highest. Among the finalists, the second set's average for GPT pages was 4.78 and for Opus pages 4.73, so it shows no preference for GPT. Because its provenance is unconfirmed, this does not settle the question. The finalists are too few to rule out some preference in the 25 sites only ChatGPT rated.

The agreement is strong at the top and says nothing about the bottom of the range, because the second set does not include any weak site.

## Experimental confounding variables

1. **Photographs.** Section-pipeline and template pages received one photo, whole page up to six. Partial control from the data: whole-page pages that used two photos or fewer averaged 4.61 (6 pages) against 4.58 for pages using three or more. In the law firm, whole-page pages using one or two photos averaged 4.60 against the section pipeline's 2.47 on one photo. So photo count does not explain the gap. The matched-image follow-up would test it directly but is unlikely to change the decision.
2. **Creative direction.** The section pipeline and template used Forge's chosen palette and fonts. Whole page got none. This is a real difference between the routes, and may itself be part of the gap.
3. **Prompt and constraints.** Section prompts forced a library reference, colour tokens, no images, no scripts. Whole page got a minimal prompt, which is the point of the comparison.
4. **Scope.** The section pipeline replaces the Home content inside Forge's multi-page shell; whole page is a single page. Judged on Home appearance.
5. **Settings.** Section calls used 6,000 output tokens and low reasoning; whole-page calls 16,000 and low reasoning. Both went through OpenRouter, not Anthropic direct.
6. **Raters.** One model rater (ChatGPT) for all 36 sites, and a second set of ratings of unconfirmed provenance for 11. Finalists were chosen by that rater. Samples are two per cell.
7. **Blinding was imperfect.** "Site by Forge" was removed from the viewing copies, but the layout of Forge pages is recognisable.
8. **Claim gating** applied to the section pipeline only.
9. **Unconfirmed harness artefact (P-11).** The shared-step quality review returned no verdict. It may be caused by routing, not Forge. It affected only the shared copy step, not the 36 compared pages.

## Recommended production architecture

**Adopt whole-page generation for the Home page as a second route, behind a flag, with the live template as the automatic fallback. Do not adopt the section pipeline.**

The smallest change that captures the demonstrated gain:

1. One model call per site using the Galileo prompt: brief, supplied details, the written copy, the photographs and the no-invention rules, returning one self-contained HTML file. No palette, layout or section rules.
2. A gate before anything is shown or published, in this order: output complete (the check already built in IdeaByLunch); every image address loads (reject or swap bad ones); no external scripts or form targets; accessibility check including contrast; Forge's claim-check run on the page text, with the offending sentence repaired or removed instead of discarding the page. If any gate fails, serve the live template.
3. Tighten the publishing policy as described under Security, and test it.
4. Hook-ups Forge needs and whole-page pages do not have today: the inquiry form wired to Forge's endpoint, search-engine metadata, and editing. A whole-page site cannot be rebuilt from copy, so edits become a regenerate-with-note step (cost about $0.1 each) or a targeted patch.

**Model: a decision for you.**
- **Opus 5.5** through the Anthropic connection Forge already has: no new provider or key. Rated 4.72, about $0.115 a page. Weakness: 4 of 6 pages reached 4.5, and both broken-photo cases were Opus, which the image check would catch.
- **GPT-6.2 Astra**: rated 4.89, every page 4.5 or better, no broken photos, about $0.108 a page. Needs a new provider connection, key and billing, plus a response adapter.
- **Sonnet 5.5** as a low-cost tier: $0.039, every page 4.0 or better, none at 4.5.

The gap between GPT and Opus (0.17) is small against the gap between routes (2.3), and from six samples each it may be noise. My suggestion: start with Opus, then try GPT behind the same flag if you want the extra consistency.

**Cost to Forge:** about $0.11 to $0.17 per site for the model plus gates, against nothing incremental for the template today. Whether that fits Forge's pricing is your call; I did not touch pricing.

**What would change this recommendation:** a fact-check failing often on whole-page text, a stricter security policy breaking real pages, or edits costing too much. Each can be tested cheaply before building.

### Optional follow-ups: should they run?
- **Matched-image whole page (about $1):** unlikely to change the decision, given the photo-count data above.
- **Unrestricted copy by the winning model:** could matter for copy quality but is separate from this production decision.
- **P-11 direct check (pennies):** worth doing anyway.
- **More useful than either:** running the fact-check over the whole-page pages (about $2 for all 18) because it closes the biggest evidence gap.
None are started.

## Findings applicable to other repositories

- **IdeaByLunch** (the three production paths): the lessons are directly usable. Its main prompt asks for a templated SaaS style; Galileo II and III show a minimal prompt with real facts and real images produces better pages. The completeness check already added to `generate.ts` should be kept. Production still does not store usage, cost, finish reason or time per generation.
- **Any repo that generates pages with a model:** reject incomplete output; store provider-reported cost and finish reason per call; verify every image address; strip or tightly restrict scripts and handlers; run a fact-check and repair, don't discard; use blind comparisons with a ledger and a hard budget, as built here (`galileo3/`).
- **Any repo with an exact-string content check:** compare normalised visible text or meaning, not raw strings (L-2, L-8).
- **Fact-checkers:** measure their false-positive rate; here they dropped true statements (L-9, L-13).

## Not concluded

That GPT is better than Claude in general; that the creative advantage is caused by freedom rather than by the absence of Forge's palette and fixed section structure; that whole-page pages are factually safe; that a stricter publishing policy works; that results hold for more than three businesses.

## Evidence index

`REVEAL.md` (mapping), `analysis-tables.md` (all tables), `ratings-chatgpt-blind.json`, `ratings-finalist-page-export.json`, `LEARNING-REGISTER.md` (L-1 to L-20), `runs/<cell>/` (request, raw responses, sites, screenshots, validation), `spend-ledger.jsonl` (every call), `TECH-*.md`.
