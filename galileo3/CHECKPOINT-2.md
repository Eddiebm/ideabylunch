# Galileo III checkpoint 2: Quarry Roast

Spent so far in Galileo III: $1.91 of $25 (hard ceiling $24.75). Cost and time per site are held back for the reveal.

## What ran
12 generations (3 models x 2 architectures x 2) plus the live template control. Nothing was regenerated, edited or selected. Ten generated sites and the control were built; two section-pipeline generations produced no page (below). The rating page and screenshot pack hold the 11 sites that exist.

## Failures kept as evidence (not aesthetic data)
- **Two section-pipeline generations built no page.** In both, Forge's own claim check flagged the phrase "No investors, deliberate growth", which sits in the shared copy and therefore in the hero section. Forge drops the whole Home when its hero is flagged, so no page came out. This is Forge's production behaviour, not a harness fault.
- **The prices section failed Forge's exact-wording check in all six section-pipeline generations.** Forge requires every offer name and price to appear word for word. In the sections I examined, the price text was split across markup ("from £15" and "/month" in separate elements), or a name was shortened. Every section-pipeline page therefore has no price section. Needs a decision on whether that is the check being too literal.
- All six whole-page generations finished normally and complete.

## Harness caveats to be aware of
- The shared-step quality review returned nothing visible (hit its 500-token limit). Forge's request asks for low effort via `output_config`, which OpenRouter did not pass on, so Sonnet 5.5 spent the 500 tokens thinking. This may be a harness artefact. Recorded as P-11 (cause unconfirmed). It does not affect the primary sites, whose calls do not use that setting.
- Every validated page shows one "404" under the sandbox test. That is the browser asking my local test server for a favicon, not a page defect.
- Forge pages hide their other pages (About, Services, Contact) until clicked, so "hidden text after scrolling" counts for them reflect those hidden pages, not hidden content on Home.
- Forge's own pages carry a form address containing the test id. It is invisible, and the "Site by Forge" footer credit was removed only from the screenshot and rating copies.

## Unequal conditions (documented, not corrected)
Section-pipeline and template pages get one photo and Forge's chosen direction (gold, monospace). Whole-page generations get six photos and no palette or type instruction. Illustrative photographs carry their credits and are never presented as Quarry Roast's own.

## Technical validation
See `TECH-quarry.md` (facts only, by cell id).

## Ratings
Open `galileo3/blind/compare/index.html` (11 sites, random order, three questions, 1 to 5). The screenshot pack for ChatGPT is `galileo3/blind/packs/pack-quarry.zip` (opening screens and full pages at desktop and mobile, no method or model information). The reveal stays in `galileo3/blind/REVEAL.md`.
