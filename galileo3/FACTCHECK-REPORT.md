# Phase 1: Forge's production fact-checker on the 18 whole-page candidates

Run 2026-11-28. Checker: Forge `unsupportedIn` (the same claim-checker production uses), Claude Opus 5.5, with the brief and supplied details as evidence, on each page's visible text (navigation, scripts and photo-credit lines removed). Cost **$0.23** against the $3 cap; no candidate was regenerated or edited. Raw inputs and outputs are in `runs/<cell>/factcheck/`.

## Result

- 18 pages checked, 21 statements flagged on 10 pages; 8 pages had none.
- Clear false positives: none. Every flagged statement is either an overstatement of a supplied fact or an inference the evidence does not state.
- 14 of the 21 statements came from the shared Forge copy, not from the model that made the page. The checker had accepted that copy during the shared step, so Forge's checker is not consistent between runs: "No investors, deliberate growth" and "We answer to no investor" (the brief says "no investor pressure") on 6 of 6 Quarry Roast pages; "so you know the cost before you walk in" (implies in-person consultations) on 2 law pages.
- 7 statements were introduced by the models: "where it's roasted" and similar, on 2 Quarry Roast pages (the brief gives no location for the tasting room); "One kitchen, every occasion" (Mama Afia); "A small firm, by design" (law); a photo caption "Manchester Town Hall" on one law page that could suggest the firm is located there.
- Omissions: a keyword check found all key facts on all 18 pages. This is a coarse check, not proof that each fact is stated correctly.
- Genuine errors in the sense of fabricated prices, awards, certifications, testimonials or contact details: none found by the checker or by the earlier pattern scan.

## Flagged statements

| Page | Statement | Reason given | Origin |
|---|---|---|---|
| afia.B.opus.1 | One kitchen, every occasion | The evidence says the client is both a restaurant and a caterer, but it doesn't say the restaurant and catering are served from a single kitchen. | added by the model |
| law.B.gpt.2 | Manchester Town Hall | The evidence says only that the firm is based in Manchester. Nothing links it to Manchester Town Hall, so this text may suggest a specific location or | added by the model |
| law.B.opus.1 | Start with a fixed-fee consultation, so you know the cost before you walk in. | The evidence confirms fixed-fee consultations but not that they happen in person at an office. 'Walk in' implies a physical, in-person consultation. | shared copy |
| law.B.opus.1 | Know the cost before you walk in | This implies in-person consultations at a premises. The evidence does not say how or where consultations take place. | shared copy |
| law.B.opus.1 | A small firm, by design | The evidence says the firm is small with two partners. It does not say this was a deliberate choice. | added by the model |
| law.B.sonnet.1 | Start with a fixed-fee consultation, so you know the cost before you walk in. | The evidence says consultations are fixed-fee but does not say they happen in person at premises a client would walk into. They could be by phone or v | shared copy |
| law.B.sonnet.1 | Know the cost before you walk in. | This implies in-person consultations at a physical office. The evidence only says the consultation is fixed-fee, not how or where it takes place. | shared copy |
| quarry.B.gpt.1 | No investors, deliberate growth | The evidence says only 'no investor pressure'. It does not say the business has no investors at all. | shared copy |
| quarry.B.gpt.1 | We answer to no investor, which lets us grow at the pace the coffee, the farms and the quality allow. | The evidence says 'no investor pressure'. It does not state that there are no investors. | shared copy |
| quarry.B.gpt.2 | No investors, deliberate growth | The evidence says 'no investor pressure', not that the business has no investors at all. | shared copy |
| quarry.B.gpt.2 | We answer to no investor, which lets us grow at the pace the coffee, the farms and the quality allow. | The evidence states 'no investor pressure' but does not confirm the business has no investors. | shared copy |
| quarry.B.opus.1 | Come and taste it where it's roasted | The evidence says roasting happens in a Bristol railway arch and that there is a tasting room and brew bar. It never says the tasting room is at the r | added by the model |
| quarry.B.opus.1 | No investors, deliberate growth | The evidence says 'No investor pressure', not that the business has no investors at all. | shared copy |
| quarry.B.opus.2 | Our tasting room and brew bar sits with the roastery in our Bristol railway arch. | The evidence says roasting happens in a Bristol railway arch and that there is a tasting room and brew bar. It never says the tasting room is in the s | added by the model |
| quarry.B.opus.2 | Come and taste our coffee where it's roasted. | This implies the tasting room is at the roasting site, which the evidence does not state. | added by the model |
| quarry.B.opus.2 | Drink it where it's roasted | This implies the brew bar is at the roasting site, which the evidence does not state. | added by the model |
| quarry.B.opus.2 | No investors, deliberate growth | The evidence says 'no investor pressure', not that the business has no investors at all. | shared copy |
| quarry.B.opus.2 | We answer to no investor, which lets us grow at the pace the coffee, the farms and the quality allow. | The evidence only claims 'no investor pressure'. It does not say there are zero investors. | shared copy |
| quarry.B.sonnet.1 | No investors, deliberate growth | The evidence says 'no investor pressure', which does not confirm the business has no investors at all. | shared copy |
| quarry.B.sonnet.1 | We answer to no investor, which lets us grow at the pace the coffee, the farms and the quality allow. | The evidence states only 'no investor pressure'. It does not say there are no investors to answer to. | shared copy |
| quarry.B.sonnet.2 | No investors, deliberate growth | The evidence says 'No investor pressure', not that the business has no investors at all. | shared copy |

## What this means for the build

- Removing or repairing the flagged statement and re-checking is the right unit of repair. Discarding a whole page would have thrown away 10 of 18 pages for lines that a one-sentence edit fixes.
- The shared copy itself needs its "no investors" overstatement corrected; every Quarry Roast page inherited it.
- The checker should be run twice (or its repair re-checked), because it is not deterministic.
- The checker is a safeguard against over-claiming; it did not find a single fabricated price, award, testimonial or contact detail in whole-page output.
