# Quarry Roast technical validation (separate from ratings; cell ids shown, labels not)

Facts only. Nothing here rates design quality. Cost and time are held back for the reveal.

| Cell | Built | Axe issues (nodes, desktop) | HTML errors | CSS parse errors | Console msgs | Failed/bad requests | Broken images | Mobile overflow | Photos used of 6 | Alt missing | Scripts | External hosts (script/css) | Forms | Forge inquiry form | Editable from copy |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| quarry.A.gpt.1 | yes | 9 | 6 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 1 | yes | yes |
| quarry.A.gpt.2 | yes | 9 | 6 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 1 | yes | yes |
| quarry.A.opus.1 | yes | 8 | 4 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 1 | yes | yes |
| quarry.A.opus.2 | yes | 8 | 4 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 1 | yes | yes |
| quarry.A.sonnet.1 | **no** | | | | | | | | | | | | | | |
| quarry.A.sonnet.2 | **no** | | | | | | | | | | | | | | |
| quarry.B.gpt.1 | yes | 1 | 1 | 0 | 0 | 0 | 0 | no | 3 | 0 | 1 | 0 () | 0 | no | no |
| quarry.B.gpt.2 | yes | 2 | 1 | 0 | 0 | 0 | 0 | no | 2 | 0 | 0 | 0 () | 0 | no | no |
| quarry.B.opus.1 | yes | 0 | 8 | 0 | 0 | 0 | 0 | no | 6 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 0 | no | no |
| quarry.B.opus.2 | yes | 0 | 2 | 0 | 0 | 0 | 0 | no | 4 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 0 | no | no |
| quarry.B.sonnet.1 | yes | 1 | 0 | 0 | 0 | 0 | 0 | no | 5 | 0 | 0 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 0 | no | no |
| quarry.B.sonnet.2 | yes | 0 | 0 | 0 | 0 | 0 | 0 | no | 5 | 0 | 0 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 0 | no | no |
| quarry.T.production.1 | yes | 14 | 5 | 0 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 (fonts.googleapis.com, fonts.gstatic.com) | 1 | yes | yes |

## Security facts per built site

| Cell | Inline handlers | iframes | Forms posting to external hosts | fetch/XHR/beacon | localStorage/cookie | top navigation | Errors only under Forge's site CSP |
|---|---|---|---|---|---|---|---|
| quarry.A.gpt.1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.A.gpt.2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.A.opus.1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.A.opus.2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.B.gpt.1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.B.gpt.2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.B.opus.1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.B.opus.2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.B.sonnet.1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.B.sonnet.2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| quarry.T.production.1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

## Business-fact scan (heuristic flags for review)

- **quarry.A.gpt.1**: money not in source []; claim words []; quoted testimonials 1; emails []; phones 0; numbers not in source ['4.0']
- **quarry.A.gpt.2**: money not in source []; claim words []; quoted testimonials 1; emails []; phones 0; numbers not in source ['4.0']
- **quarry.A.opus.1**: money not in source []; claim words []; quoted testimonials 1; emails []; phones 0; numbers not in source ['4.0']
- **quarry.A.opus.2**: money not in source []; claim words []; quoted testimonials 1; emails []; phones 0; numbers not in source ['4.0']
- **quarry.B.gpt.1**: money not in source []; claim words []; quoted testimonials 0; emails []; phones 0; numbers not in source ['02', '03']
- **quarry.B.gpt.2**: money not in source []; claim words []; quoted testimonials 0; emails []; phones 0; numbers not in source ['02', '03']
- **quarry.B.opus.1**: money not in source []; claim words ['since 2019']; quoted testimonials 3; emails []; phones 0; numbers not in source ['02', '03', '4.0', '3.0', '2026']
- **quarry.B.opus.2**: money not in source []; claim words ['trusted by']; quoted testimonials 3; emails []; phones 0; numbers not in source ['4.0', '3.0', '2026']
- **quarry.B.sonnet.1**: money not in source []; claim words []; quoted testimonials 3; emails []; phones 0; numbers not in source ['4.0', '3.0']
- **quarry.B.sonnet.2**: money not in source []; claim words []; quoted testimonials 3; emails []; phones 0; numbers not in source ['4.0', '3.0']
- **quarry.T.production.1**: money not in source []; claim words []; quoted testimonials 1; emails []; phones 0; numbers not in source ['02', '3', '4.0']

## Section pipeline (A) build record

- **quarry.A.gpt.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: []
- **quarry.A.gpt.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: []
- **quarry.A.opus.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: ['Direct-trade sourcing, built on long-term relationships with the farme']
- **quarry.A.opus.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: ['We know who grew every lot we roast.']
- **quarry.A.sonnet.1**: built=False; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: ['No investors, deliberate growth', 'Visit our tasting room and brew bar in the Bristol arch, Wednesday–Sun']
- **quarry.A.sonnet.2**: built=False; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: ['Our tasting room and brew bar is open Wednesday–Sunday, 9am–5pm in our', 'No investors, deliberate growth', 'We answer to no investor, which lets us grow at the pace the coffee, t']

## Whole-page (B) completeness

- **quarry.B.gpt.1**: finish=stop; complete=True; failures=[]
- **quarry.B.gpt.2**: finish=stop; complete=True; failures=[]
- **quarry.B.opus.1**: finish=stop; complete=True; failures=[]
- **quarry.B.opus.2**: finish=stop; complete=True; failures=[]
- **quarry.B.sonnet.1**: finish=stop; complete=True; failures=[]
- **quarry.B.sonnet.2**: finish=stop; complete=True; failures=[]
