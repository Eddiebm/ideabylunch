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
