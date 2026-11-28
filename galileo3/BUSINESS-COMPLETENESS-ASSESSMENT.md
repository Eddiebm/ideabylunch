# Forge: business completeness and commercial intelligence (read-only assessment)

2026-11-28. Nothing was changed in Forge, deployed or run against a paid model. Everything below comes from reading the code on `main` and the `whole-page-engine` branch, plus the two real Opus builds already made. "Confirmed" means I read it in code or output; "not found" means I searched and did not find it.

## Short answer

Your concern is right, and it is bigger than the whole-page engine. Forge already has **good machinery for not inventing facts** and a **fixed four-page copy brief**, but no concept of what a *complete* business site needs, no founder, team, credentials, history or legal content, and no sense of how mature the business is. The real Opus page for Quarry Roast had four sections (home, about, prices, contact), no privacy notice, no team or process section. It looked good because the brief happened to contain the founder story; a thinner brief gets a thinner site.

Most of the fix is **requirements and questions, not new generation calls.** It can ride on the calls Forge already makes.

## 1. What already exists

| Need | Existing capability | Where | Status |
|---|---|---|---|
| Business kind | Owner picks one of 11 types, or types their own. The type sets the main button text, what visitors decide on, and the facts needed before publishing (address and hours only for places people visit) | `businessType.ts`, `customBusinessType.ts` | Confirmed, used |
| Business profile | A cheap model call classifies kind and "what visitors decide on" (max 400 tokens), with a keyword fallback | `businessProfile.ts` | Confirmed, used |
| Facts from the brief | One call extracts the facts the brief states; plain string matching checks each reached the copy; one rewrite weaves in the missing ones | `briefFacts.ts` | Confirmed, used |
| Owner's real details | Prices, reviews (with a consent tick), own words, "what makes us different", booking link. Prices and reviews are rendered verbatim, never by a model | `ownerFacts.ts`, `OwnerFactsCard.tsx` | Confirmed, used (after the preview exists) |
| Contact details | Email, phone, WhatsApp, address, socials, registered name, tax number, with a rule for where each may appear | `businessDetails.ts`, `contactBlock.ts` | Confirmed, used |
| Place facts | Address, hours, check-in, map, "open now" badge; publishing is held until supplied | `placeFacts.ts`, `PlaceCard.tsx` | Confirmed, used |
| Portfolio | Approved project stories become a Work page and one page per project | `siteBuilder.ts` (`projects`) | Confirmed, used |
| Truth | A second model lists every claim the evidence does not support; one repair; a survivor is removed; unsupported claims become yes/no questions to the owner, and a "yes" becomes evidence | `claimCheck.ts`, `OwnerFactsCard.tsx` | Confirmed, used |
| Thin input | Draft mode fills believable sample content for a one-line brief, labelled with a banner, and holds publishing until the owner answers each sample (`FORGE_DRAFT_MODE`, **on in production**) | `sampleContent.ts` | Confirmed, used |
| Hard rule | Agent rule: never invent prices, reviews, awards, years in business, customer numbers, guarantees or qualifications | `forgeAgentCore.ts` | Confirmed, used |
| Publish checks | Contact form works, navigation resolves, home and contact exist, labels, alt text, three photos | `engagement.ts` `qaSite` | Confirmed, used. **Checks function, not completeness** |

## 2. What is missing

| Gap | Evidence |
|---|---|
| **No definition of "complete".** Nothing says what a clinic, law firm, charity or software site must contain beyond a place's address and hours | `businessType.ts` `needs` is only location, hours, check-in and phone |
| **No founder, leadership or team input or output** | No field, no copy rule, no check (searched for founder, leadership, team, careers; only the "do not invent" rule matched) |
| **No qualifications, certifications, licences or memberships** | Not found. Regulated types (clinic, professional) have no licence or registration field |
| **No company history, mission, values, process or FAQ inputs** | The About page is model-written from the brief; only "own words" and "what is different" exist |
| **No business maturity** | Not found. The only signal is "thin input" (30 words or fewer, no owner facts) |
| **No legal content** | No privacy notice or terms generated. Not found in `siteBuilder.ts` or the copy brief, even though the contact form collects names and emails |
| **No careers, partnerships, community, customer education, support page** | Not found |
| **Fixed page set** | The copy brief says "Produce four pages": Home, About, one third page named for the offer, Contact (`services.ts`) |
| **Pages are sections, not pages** | Navigation is in-page anchors (`#p-about`); there are no per-page URLs, and the whole-page engine is also a single document |
| **Questions come late and are generic** | Intake asks name, email, country, type, language, brief. Owner cards (facts, details, place, photos) appear on the project page and are the same for every business type |
| **Completeness is not verified** | `qaSite` and `claimCheck` check function and truth, never "an essential thing is absent" |

## 3. What exists but is not being used well

- `businessType.matters` ("who the advisers are", "what it costs") is passed to the profiler and copywriter, but never checked in the output. A law site that never names its advisers still passes.
- `missingFacts` in `briefFacts.ts` already measures "stated in the brief but absent from the copy". The same idea, "essential for this business but absent from the site", does not exist.
- Draft mode already has the right pattern for gaps: show the gap, ask, hold publishing. It only triggers for thin briefs, not for essential-but-missing categories.
- The claim checker already turns unsupported statements into owner questions. It is the template for "missing information becomes a question, not a fabrication."

## 4. Universal completeness framework

One table, set once per business type, not per site. **E** essential, **R** recommended, **O** optional, **–** not applicable. Columns are the types Forge already offers. The classification is **a default the owner can change**, and nothing is forced.

| Category | Place (food, venue, stay) | Clinic | Professional | Software | Non-profit | Creative | Shop | Education |
|---|---|---|---|---|---|---|---|---|
| Business identity (name, what it is, where) | E | E | E | E | E | E | E | E |
| Founder and leadership | R | E | E | R | E | E | R | R |
| Management and team | O | E | R | R | R | O | O | R |
| Mission, vision, values | O | O | O | R | E | O | O | R |
| Company history | R | O | O | O | R | O | R | O |
| Products and services (with real prices where given) | E | E | E | E | E | E | E | E |
| Differentiation | R | R | R | E | R | R | R | R |
| Qualifications, certifications, licences | O | E | E | O | R | O | O | E |
| Genuine testimonials and proof | R | R | R | E | R | R | R | R |
| Portfolio and case studies | – | – | R | R | R | E | O | O |
| Business process (how it works) | O | R | R | R | R | E | R | R |
| Customer acquisition (clear next step) | E | E | E | E | E | E | E | E |
| Customer education (FAQ, guides) | O | R | R | R | O | O | R | R |
| Contact and location | E | E | E | E | E | E | E | E |
| Careers | O | O | O | O | O | O | O | O |
| Partnerships | O | O | O | O | R | O | O | O |
| Community involvement | R | O | O | – | E | O | O | O |
| Legal and compliance (privacy notice; regulated-sector disclosures) | R | E | E | E | E | R | E | R |
| Customer support | O | R | O | E | O | O | E | R |
| Industry-specific functionality (booking, menu, orders, donation, application) | E | E | R | E | E | R | E | E |

Two rules apply to every cell: (1) a category that is essential but has **no supplied facts** is never written from nothing; it becomes a question, and until answered the site omits it gracefully or states only what is known; (2) owner-supplied facts are **always** shown if supplied, whatever the cell says.

## 5. Business maturity

Asked, not guessed: one question at intake with five choices, plus a default of "newly launched" when unanswered (the strictest no-claims setting). The brief can pre-fill the guess ("founded in 2019") but the owner confirms.

| Stage | Content emphasis | Credibility available | What must never appear |
|---|---|---|---|
| Idea | The problem, the plan, how to join early, how to be contacted | Founder background if supplied; nothing else | Customers, years, results, team of any size, "trusted by" |
| Newly launched | Who is behind it, what it offers, how to start, what happens next | Founder story, qualifications held, early real reviews if the owner has them | Years of experience the owner did not state, a team that does not exist |
| Established small business | History, how it works, local proof, reviews, process | Reviews, years, qualifications, memberships, portfolio | Awards or numbers the owner did not provide |
| Growing | Team, process, case studies, hiring, partnerships, more services | Case studies, named team, partners, press | Invented clients or metrics |
| Mature | Leadership, governance, locations, careers, press, legal, investor or partner paths | All of the above | Anything the owner has not supplied and cannot back up |

The stage drives which cells are promoted (for example "Management and team" moves from O to R at *growing*) and which proof elements may be asked for. The whole-page prompt receives the stage as a **constraint on claims**, not a layout instruction.

## 6. Discovery that does not overwhelm

Three tiers, each short, each skippable, none blocking the six looks:

1. **At intake (one addition).** "How far along is the business?" (five choices). Everything else at intake stays as it is.
2. **After the six looks, before choosing (optional, at most three questions).** The three most valuable gaps for this business type and stage, picked deterministically from the table above against the facts already held (brief facts, owner facts, details). Example for a clinic: "Who will patients see (names and qualifications)?" "What are your opening hours?" "What is your registration number, if you want it shown?"
3. **After choosing, or after payment (the full list).** Founder story, team, process steps, FAQs, credentials, history, partners, community, careers, legal details, as small cards on the project page, **shown only for categories that are essential or recommended for this business**.

The existing "confirm this claim" yes/no loop stays the way to resolve any statement the model proposed that is not supported. A missing answer is never filled; the site omits the section and the dashboard shows "Add your team to unlock this section."

## 7. Free preview versus paid delivery

Current flow (confirmed): six looks are deterministic layouts (almost no cost); the chosen direction is built after the choice; in production **the free period is on**, so the full build is currently free and bounded only by the new $0.75 unpaid cap.

| | Free preview (within $0.75) | Paid deliverable |
|---|---|---|
| Looks | Six looks, unchanged | Unchanged |
| Site | One document for the chosen direction: identity, offer, essential facts already held, contact, a clear next step. Missing categories are listed on the dashboard, not invented on the site | Complete site: team, history, process, FAQ, credentials, case studies, careers, legal pages, each built only when its facts are supplied; revisions |
| Questions | The three highest-value gap questions | The full progressive list |
| Whole-page engine | One build (about $0.18) | Regenerated when facts arrive (each about $0.18; the paid ceiling is $6) |
| Legal | Privacy notice stub only if the form is shown | Full privacy and terms from deterministic templates the owner confirms |

Supporting pages after payment is feasible and protects acquisition economics: the new facts that make them possible arrive after the owner is engaged, and the build is funded from the paid ceiling, not the unpaid cap.

## 8. Proposed improvements to the generation architecture

The principle: **constrain requirements, not imagination.** None of this adds a section template or a mandatory layout.

1. **A completeness blueprint (deterministic, no model).** A table (type × stage → category classification). Output: for each category, its status: essential/recommended/optional/not applicable, **and** its evidence state: *supplied*, *in the brief*, *missing*.
2. **Fold stage and unknown-type classification into the existing profiler call.** `profileBusiness` already reads the brief and returns JSON. Add the stage guess and, for "something else" types, the category classification. Output grows by about 300 tokens (under half a cent on Sonnet). **No new call.**
3. **Give the copy call and the whole-page prompt the blueprint as requirements.** "These categories must be represented where facts exist. These facts are supplied (verbatim). These categories have no facts: omit them, do not invent." The model still chooses composition, tone and sections. The copy brief's fixed "four pages" becomes "the pages the blueprint requires", still in one call.
4. **Add the new owner cards, driven by the blueprint.** Founder and team, credentials, history and mission, process, FAQs, partners and community, careers, legal details. Each is optional, with the consent and truth rules that already exist for reviews. Facts render verbatim where they are names, numbers or credentials (as prices and reviews do now); descriptive text goes through the existing claim checker.
5. **Add a completeness verifier beside `qaSite`.** Deterministic: for each essential category with supplied facts, check the supplied text or name appears in the final HTML; for each essential category without facts, check the dashboard lists it. Plus the existing fact-checker for truth. A critical failure (an essential supplied fact dropped; any fabricated person, credential, testimonial or number) **blocks**; it is never averaged away by a quality score.
6. **Legal pages from fixed templates, not a model.** A privacy notice that states only what the site actually does (the form collects name, email, message; where it is sent), filled from `businessDetails`. Marked "not legal advice; confirm with your adviser". Regulated disclosures (licence number, regulator) are owner-supplied or absent.

## 9. Evaluation framework (extends the Galileo one)

Each dimension is reported separately, with the check type and the failure that blocks:

| Dimension | Deterministic check | Model or human | Blocks release? |
|---|---|---|---|
| Visual excellence | Layout, overflow, contrast, image load | Blind rating | No (reported) |
| Business identity | Name, kind and location present and consistent | | **Yes** |
| Business content completeness | Blueprint vs supplied facts vs page | | **Yes**, for essential supplied facts |
| Credibility and trust | Only supplied credentials, reviews, people appear; stage rules | Fact-checker | **Yes**, for anything fabricated |
| Commercial effectiveness | One clear primary call to action, next step visible, price shown where supplied | Blind rating | No |
| Functional completeness | Form posts, booking link, navigation, legal link | | **Yes** |
| Factual accuracy | Fact-checker, semantic fidelity (E5), numbers in output exist in source | Fact-checker | **Yes** |
| Accessibility and usability | axe, 375px overflow, labels, alt text | | **Yes** for serious or critical |
| Security and performance | Policy, no scripts, page weight | | **Yes** |

The report lists every dimension. A high visual score never offsets a failed blocking check.

## 10. Financial implications

- Current measured cost is about $0.21 per project for the existing path (maximum $0.40) and about $0.18 for a whole-page build with its fact-check. The $0.75 unpaid cap is therefore **tight but workable for one build**; it leaves room for about two more small calls.
- The proposal adds **no model calls to the free path**: stage and classification fold into the existing profiler call (about +$0.003); questions and the blueprint are deterministic; the verifier is deterministic.
- Paid delivery regenerates the page when new facts arrive: each build about $0.18, so a customer who supplies facts in three rounds costs about $0.55 against a $6 ceiling. This is the real cost lever, and it only runs after payment.
- Risk to flag: a richer prompt (blueprint plus supplied facts) lengthens input, and a complete page needs more output tokens than the 9,000 now allowed. Whether one document can hold a complete site, or the paid site needs a second call, is **not yet measured**. It would need one approved real build to resolve.
- No change to the $50, $3 or $0.75 limits.

## 11. Acceptance criteria

1. Given a business type and stage, the blueprint lists every category as essential, recommended, optional or not applicable, deterministically and with no model call. Tested for all eleven types and five stages.
2. A site for a *newly launched* business with no team facts contains no team, years, customer count or "trusted by" language. Tested with the fact-checker and a deterministic scan.
3. Every supplied founder, team member, credential, testimonial and price appears verbatim in the final page, or the build is rejected with the dropped item named.
4. Every essential category without facts appears on the dashboard as a question, and not on the site as invented text.
5. The existing six-look flow is unchanged; the six looks are produced with no added model call.
6. The unpaid path adds no model call and the total stays under $0.75; the paid path stays under the $6 ceiling; the breaker still blocks all limits (existing tests pass).
7. The privacy notice is deterministic, states only what the site does, and links from the page footer whenever a form is present.
8. Each of the nine dimensions is reported separately; one blocking failure fails the release regardless of the others.
9. Whole-page output keeps its creative freedom: no mandatory section order or layout appears in the prompt, and a blind comparison against the current output shows no loss in visual rating.

## 12. Smallest effective implementation plan

| Step | Change | Model calls added | Size |
|---|---|---|---|
| 1 | Blueprint table (type × stage) as pure code with tests, plus a facts inventory from existing data | 0 | Small |
| 2 | One "how far along" question at intake; stage stored with the project | 0 | Small |
| 3 | Fold stage into the profiler call; add the missing-category list to the dashboard | 0 (existing call) | Small |
| 4 | Pass the blueprint to the copy call and whole-page prompt as requirements (supplied, omit, never invent) | 0 | Small |
| 5 | Completeness verifier beside `qaSite` (deterministic) | 0 | Small |
| 6 | Owner cards: founder, credentials, history, FAQs, process (verbatim rendering for names, numbers and credentials) | 0 | Medium |
| 7 | Deterministic privacy notice | 0 | Small |
| 8 | One approved real build to measure whether a complete page fits one call | 1, about $0.20 | Needs approval |

Steps 1 to 5 deliver most of the value and add no cost. Steps 6 and 7 add content Forge cannot invent. Step 8 is the only paid step.

## 13. How "output completeness" applies to other repositories

By name only; I have not scanned most of them (many are evicted by iCloud), so this is a prompt for each repository's owner session, not a finding.

- **ideabylunch:** a complete brand or website brief defines required sections before judging quality.
- **medos-africa, pharma-africa, BioAxis:** a complete clinical or regulatory output (every required field, source and caveat) before readability.
- **grantval, grant-automator, GrantFather:** a complete application means every funder-required section is present and supported.
- **LexOS, formation-wizard:** a complete document contains every required clause or filing element.
- **rentscreen, LeasingApp, tenant-portal:** a complete screening or lease output covers every required check or term.
- **vuln-scan, inspection-style apps:** a complete report covers every required checklist item, with "not inspected" stated explicitly rather than omitted.

## 14. Decisions needed

1. Approve the five-stage maturity question at intake (my recommendation: yes, one question, default "newly launched").
2. Approve the default classification table as the starting point (you can change any cell later).
3. Approve building steps 1 to 5 (no model calls, no cost) before any paid test.
4. Confirm the free-period rule (P-15): whether a free prospect gets one whole-page build or only the template plus questions.
5. Approve step 8 (one real build, about $0.20, cap $0.50) after step 4 exists, to measure whether a complete page fits one call.

Nothing has been started on any of these.
