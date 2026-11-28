# Forge: holistic business excellence assessment (read-only)

2026-11-28. Code reading and the two real Opus outputs only. No paid call, no change to Forge, no new experiment. "Verified" means I read it in code or output. "Not verified" means I inferred it and say so. Completeness is not feature accumulation: every "should not build" below is a deliberate limit.

## The ten findings that matter before commercialisation

Ranked by effect on customer trust, willingness to buy, successful delivery and financial protection.

| # | Finding | Why it matters | Cost to fix | Status |
|---|---|---|---|---|
| 1 | **Customer sites have no privacy notice, but the contact form collects names and emails** (Forge's own site has `/privacy` and `/terms`; customer sites do not). | Legal exposure for the customer and for Forge; a visible trust gap | Deterministic template, no model | Verified. Needs your approval (the step-7 item) |
| 2 | **Whole-page output carries no structured business data** (no JSON-LD). Both real Quarry outputs had none; the template path adds it only when contact details exist. | Weaker local search and AI-assistant discovery on the path we want to ship | Deterministic injection from owner details, no model | Verified on two outputs |
| 3 | **Images are third-party hotlinks** (Unsplash, Pexels, Wikimedia) in the whole-page output, and owner photos are served from Forge. | A downloaded or custom-domain site can lose its pictures; each visit tells an image host who visited; page weight is uncontrolled | Medium (copy to Forge-controlled storage at publish) | Verified for the output; the effect on the "Download your site" file is **not verified** |
| 4 | **Brand consistency can break on the whole-page route.** The brand kit, social kit and binder use the chosen direction's palette, wordmark and voice; the whole-page model is free to choose its own. | A customer sees one identity on the site and another in their kit | Small deterministic check (accent hue distance, name and wordmark present) | Not verified: needs one comparison against a real output |
| 5 | **No transactional path beyond enquiry and an owner-pasted booking link.** The shop says "Online ordering is coming soon"; a charity's button "Support our work" has no giving function. | Honest today, but the promise (a button) exceeds the function | Zero-cost step: let the owner paste a payment or donation link, as they do for booking | Verified |
| 6 | **A customer's site is a single document**, so supporting pages cannot rank or be linked separately. | Limits search value and the "complete business" story | Real build; defer | Verified |
| 7 | **No measure of the customer's own judgement.** Quality scores are AI or blind raters; none comes from the founder. | The product promise is "proud to call mine" | Small (three one-tap questions) | Verified: no such measure exists |
| 8 | **Continuing obligations are not costed in the product.** Hosting is per-site Workers; the retainer exists but is not offered (`FORGE_SHOW_RETAINER` off); a proposal exists for hosting and support policy. | A free or cheap build creates a standing cost and promise | Decision, not code | Verified |
| 9 | **No analytics on customer sites** (and none should be added): the site policy blocks scripts. The only conversion signal is inquiries. | Customers cannot see whether the site works | Reuse the inquiry count; no scripts | Verified |
| 10 | **Credentials, people and testimonials are never invented** (claim checker, owner consent, the new completeness verifier), **but stock photographs of people could read as staff.** | Fabricated human presence is the most damaging trust failure | Small prompt and check rule: stock people are never captioned or placed as team | Not verified in output; a risk to test |

## Dimension by dimension

Each block answers the eight questions. "Existing" means it can be done in the current architecture without a new subsystem.

### 1. Business objectives and maturity
- **Exists:** business type with a main button; profile call; maturity question and roadmap (PR 168). **Missing:** the owner's stated goal for the site (book, call, buy, donate, apply) beyond the type's default button. **Before launch:** a clear primary action (exists). **After purchase:** goal-specific journeys. **Opportunity:** pick the primary action from the owner's goal. **Existing architecture:** yes (one optional field or inference from type). **Cost:** none. **Do not build:** a business-plan questionnaire.

### 2. Target customer intelligence
- **Exists:** approved positioning (audience, main message, reasons to believe), editable by the owner; each direction carries an audience. **Missing:** a visible line between what the owner said and what Forge inferred about their customers (partly there as `flags`). **Before launch:** an approved audience statement (exists). **After purchase:** deeper segmentation (the strategist's deck is operator-facing). **Cost:** none for labelling. **Do not build:** persona simulations as proof (the audience panel is explicitly a hypothesis source and should stay one).

### 3. Customer psychology and conversion journeys
- **Exists:** one conversion action per page enforced by publish checks; funnels and a fair A/B test with a minimum sample. **Missing:** journey by business type and stage (a clinic builds trust before asking to book). **Before launch:** the primary action and the facts a visitor decides on (`matters`, exists). **After purchase:** variants and tests. **Do not build:** third-party tracking scripts on customer sites.

### 4. Leadership and authentic human presence
- **Exists:** nothing before PR 168; the roadmap now accepts founder and team text; owner photo upload exists. **Missing:** a founder portrait path and a rule that stock people are not presented as staff (finding 10). **Before launch:** no invented people. **After purchase:** a team section from supplied names and photos. **Do not build:** generated headshots or avatars, ever.

### 5. Credibility and supporting evidence
- **Exists:** reviews with a consent tick, rendered verbatim; claim checker with yes/no questions; credentials, licences and memberships as roadmap entries; completeness verifier. **Missing:** nothing can verify a credential; Forge must never say "verified". **Before launch:** only owner-supplied evidence, labelled by source. **After purchase:** case studies from approved project stories (exists as Work pages). **Do not build:** automated credential lookups.

### 6. Products, services and commercial offers
- **Exists:** offers and prices verbatim; third page named for the offer; booking link. **Missing:** packages, comparison and FAQ structure. **Before launch:** what, for whom, price where given, next step. **After purchase:** FAQ and packages from supplied text. **Do not build:** a catalogue manager.

### 7. Brand identity and cross-deliverable consistency
- **Exists:** wordmark, logomark, palette, type and bespoke guidelines (model-authored, validated), brand-kit ZIP, binder, social, email and ad kits, all fed by one service context. **Missing:** a consistency check between the whole-page site and the kit (finding 4). **Before launch:** the site and kit share name, accent family and voice. **Cost:** small and deterministic. **Do not build:** a second identity system.

### 8. Website information architecture
- **Exists:** four-part copy (Home, About, offer page, Contact), in-page navigation, Work pages from approved stories, a place page for visited businesses. **Missing:** a single document means no separate URLs (finding 6). **Before launch:** the blueprint's essential parts that the owner supplied. **After purchase:** extra sections from supplied facts; separate pages only if measured need appears. **Do not build:** a 20-page generator.

### 9. Functional and transactional completeness
- **Exists:** inquiry form stored and emailed, launch verification with a real test inquiry, WhatsApp, booking link, hosted site, custom domain. **Missing:** payment and donation links (finding 5). **Before launch:** the form works (verified). **After purchase:** owner-pasted payment or donation link. **Do not build:** carts, checkout, scheduling engines.

### 10. Accessibility, usability and performance
- **Exists:** three-width browser proof, contrast and overflow rules, label and alt checks, axe-clean whole-page output, in-page policy. **Missing:** a performance budget and image control (finding 3). **Before launch:** accessibility gates (exist). **After purchase:** image optimisation. **Do not build:** a performance dashboard.

### 11. Search visibility and discoverability
- **Exists:** title, description, canonical, robots (including AI crawlers), sitemap, `llms.txt`, JSON-LD on the template path. **Missing:** JSON-LD on the whole-page path (finding 2); business profile listing guidance. **Before launch:** title, description, canonical, hosted address (exist). **Cost:** deterministic. **Do not build:** keyword stuffing or generated blog farms.

### 12. Privacy, security and legal
- **Exists:** sanitiser, in-page policy, claim gate, access control on projects. **Missing:** customer-site privacy notice (finding 1); a stated retention period for inquiries (not found). **Before launch:** the notice; owner-confirmed regulated disclosures. **After purchase:** terms. **Do not build:** AI-written legal text or any claim of guaranteed compliance.

### 13. Customer ownership and portability
- **Exists:** download of the HTML, brand-kit ZIP, custom domain, handoff page saying what the customer owns. **Missing:** image portability (finding 3); an export of stored inquiries as a file is not verified. **Before launch:** download works (exists). **Do not build:** a migration service.

### 14. Post-launch maintenance and growth
- **Exists:** revision by note (one build each), roadmap, support agent with escalation, funnels and kits, a retainer that is not offered. **Missing:** a defined answer to "what if I stop paying" (hosting can be paused; the policy is a proposal only). **Before launch:** the written policy. **Do not build:** an account-management suite.

### 15. Financial sustainability and continuing obligations
- **Exists:** live package price $799 against measured about $0.21 per project and about $0.18 per whole-page build; breaker and ceilings; real versus estimated economics. **Missing:** a cost and end date for hosting and support promises; the free-period rule. **Before launch:** gate hosting and publishing by payment (not built). **Do not build:** unlimited revisions or lifetime hosting without a funding source.

## What should wait

Separate pages, payment engines, analytics, personas, headshots, migration services and a retainer offer. None is needed to sell the first website honestly.

## Learning register additions (proposed text)

- **L-42:** A complete business presence includes things no generator can supply (people, credentials, proof) and things Forge can supply deterministically (privacy notice, structured data, consistency checks). Separate them.
- **L-43:** Changing the generation route can silently drop what the old route provided (structured data, brand consistency). Compare outputs across routes against a fixed checklist before shipping one.
- **L-44:** Hotlinked third-party images are a portability, privacy and performance risk in any generated site. Treat image hosting as part of delivery.

## Universal principles proposed

1. Define the customer's complete outcome before measuring quality (E6).
2. When a route changes, diff what it produces against what the old route produced.
3. Never present supplied-but-unverified evidence as verified.
4. Pair every promise (a button, a policy) with the function and cost that back it.
5. Deterministic injection beats model generation for anything with one right answer (notices, structured data, contact details).
