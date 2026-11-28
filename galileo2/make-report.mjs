// Generates RESULTS.md from the saved evidence (meta.json and validation.json per run).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const ids = ["F1", "F2", "S1", "S2", "G1", "G2"];
const read = (p) => JSON.parse(readFileSync(join(here, p), "utf8"));
const ledger = readFileSync(join(here, "spend-ledger.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
const fullRuns = ledger.filter((l) => !l.smoke);
const smoke = ledger.filter((l) => l.smoke);
const sum = (a) => a.reduce((s, l) => s + l.actualCostUsd, 0);
const cr = read("runs/credits-before-after.json");

const gen = ids.map((i) => {
  const m = read(`runs/${i}/meta.json`);
  return `| ${i} | ${m.modelRequested.split("/")[1]} | ${m.providerReported} | ${m.finishReason} | ${m.completeness.complete ? "yes" : "NO"} | ${m.tokens.completionTotal} | ${m.tokens.reasoning ?? "n/a"} | ${m.tokens.visibleOutputEstimate} | $${m.actualCostUsd.toFixed(4)} | ${(m.timing.totalMs_streamStartToEnd / 1000).toFixed(1)}s | ${(m.timing.firstContentTokenMs / 1000).toFixed(1)}s | ${(m.contentChars / 1024).toFixed(1)} KB |`;
}).join("\n");

const val = ids.map((i) => {
  const v = read(`runs/${i}/validation.json`);
  const d = v.byViewport.desktop, mb = v.byViewport.mobile;
  return `| ${i} | ${v.visibilityPass ? "pass" : "FAIL"} | ${d.invisibleAfterFullScroll}/${d.textLeafElements} and ${mb.invisibleAfterFullScroll}/${mb.textLeafElements} | ${d.console.length + mb.console.length} | ${d.failedRequests.length + mb.failedRequests.length + d.badStatus.length + mb.badStatus.length} | ${d.imgCount - d.imgBroken.length}/${d.imgCount} | ${v.assetsUsedCount}/6 | ${v.creditsPresent ? "yes" : "no"} | ${d.overflowX || mb.overflowX ? "yes" : "no"} | ${v.facts.poundsNotInBrief.length} |`;
}).join("\n");

const doc = `# Galileo round 2: results

Brief: Quarry Roast (same as round 1). Three models, two generations each, one identical minimal prompt (\`prompt.txt\`), the same six stock photographs (\`assets.json\`). No SaaS structure, palette, feature grid, pricing tiers, testimonials or layout rules. Not deployed. No Fable. No Forge integration.

## Money

| Item | USD |
|---|---|
| Six generations (provider-reported cost, summed) | $${sum(fullRuns).toFixed(4)} |
| Three 300-token smoke calls | $${sum(smoke).toFixed(4)} |
| **Total incremental spend** | **$${sum(ledger).toFixed(4)}** of $10.00 approved |
| Independent check: OpenRouter account usage before and after the six runs | $${(cr.after.total_usage - cr.before.total_usage).toFixed(4)} (the account balance lagged by about 20 seconds when the harness read it; a later reading matched the ledger) |

Three earlier attempts used a different API key from my shell environment and were rejected before any generation ("User not found"). They cost nothing. The harness now reads only IdeaByLunch's own key.

## Reliability (all six completed; none rejected)

Output cap was 32,000 tokens including reasoning. Reasoning effort was "low" for all three. Tokens are as reported by the provider. "Visible output" is total minus reasoning.

| Run | Model | Provider (reported) | Finish | Complete | Total out tokens | Reasoning tokens | Visible out | Cost | Total time | First content | HTML size |
|---|---|---|---|---|---|---|---|---|---|---|---|
${gen}

Completeness means: finished normally, starts with the doctype, ends with the closing html tag, balanced script and style tags, no repeating loop. All six passed. Round 1's three broken pages (A2, B1, B2) would have been rejected by the same check.

Gemini Flash spent about half its tokens on reasoning (5,658 to 6,397). Sonnet and GPT reported zero reasoning tokens at "low" effort. That is what the providers returned; it may mean these models did not reason at this setting, or that reasoning is not reported for them. I cannot tell which.

## Browser validation (separate from creative judgement)

Real Chrome, 1440 px and 375 px wide, scrolled through the whole page before counting hidden text. Invisible = text elements still at zero opacity or hidden after scrolling. A page fails if more than 10% stay invisible.

| Run | Visibility | Invisible text, desktop and mobile | Console messages | Failed or error requests | Images loaded (desktop) | Provided photos used | All credits present | Horizontal overflow | £ amounts not in the brief |
|---|---|---|---|---|---|---|---|---|---|
${val}

Notes:
- S1 and S2 show 4 to 5 hidden text elements on mobile only (about 9 to 10%). They sit just under the 10% fail line. Worth looking at on a phone.
- No console errors and no failed image or font requests in any run.
- Fabrication scan (heuristic, for human review): no invented prices, percentages, awards, emails, phone numbers or testimonials found. The only invented detail found is a "2023" copyright year in F1 and F2 (the brief says founded 2019). G1 and G2 show "2019" and the brief's own figures (12, 20kg, 40+).
- Every page includes the image credits and says the photos are illustrative.

## What this does and does not show

- It shows that, with the template and constraints removed, all three models produced complete, working, visibly different sites, at $0.03 (Flash), $0.04 to $0.05 (Sonnet) and $0.13 (GPT) per site.
- It does not rate which is best. That is for you to judge in \`compare/index.html\` (blind labels, random order, desktop and mobile toggle, ratings saved in your browser, a "Reveal models" button).
- Six samples, one brief, one reasoning setting, stock photos rather than the business's own. Run-to-run variation inside a model is visible (compare F1 with F2, S1 with S2), so do not read a single page as that model's ceiling.
- It does not test the cause of round 1's weak pages by itself. Round 1 changed prompt, photos and output limits together with the model.

## Engineering fixes made (IdeaByLunch, local, not deployed)

| Defect found in round 1 | Fix |
|---|---|
| Truncated output accepted | \`app/lib/htmlCompleteness.ts\` rejects token-limit stops, missing closing tags, unbalanced script or style, repeating loops. Wired into \`app/lib/generate.ts\`. 5 unit tests. Checked against round 1's 10 pages: rejects exactly A2, B1, B2. |
| Content hidden until a script that never arrived | Prevented upstream by the completeness check; detected separately by \`validate.mjs\` (scroll through, count invisible text). |
| Timing measured before the body was read | Harness times the full stream and records time to first content token. |
| Costs from hand-set rates | Cost is the provider-reported figure, with a spend ledger, a refusal to start a call that could pass the ceiling, and an account-usage cross-check. |
| Raw responses and finish reasons discarded | Each run keeps the request, the complete raw stream, the unmodified content, finish reason, usage, provider, and generation lookup. |

\`generate.ts\` still does not store usage or cost for production builds; it logs rejected outputs only. That was outside this round.

## Files

\`compare/index.html\` is the blind comparison. \`runs/<id>/\` holds everything for each generation. \`prompt.txt\`, \`brief.txt\`, \`assets.json\`, \`run.mjs\`, \`validate.mjs\`, \`build-compare.mjs\` reproduce the experiment. \`compare/key.js\` holds the model behind each label and loads only when you press "Reveal models".
`;
writeFileSync(join(here, "RESULTS.md"), doc);
console.log("wrote RESULTS.md");
