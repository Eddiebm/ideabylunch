# Okonkwo & Reyes LLP technical validation (separate from ratings; cell ids shown, labels not)

Facts only. Cost and time are held back for the reveal.

| Cell | Built | Axe nodes | HTML errors | CSS errors | Console | Failed/bad requests | Broken images | Mobile overflow | Photos used of 6 | Alt missing | Scripts | External hosts | Forms | Forge inquiry form | Editable from copy |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| law.A.gpt.1 | yes | 6 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| law.A.gpt.2 | yes | 8 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| law.A.opus.1 | **no** | | | | | | | | | | | | | | |
| law.A.opus.2 | yes | 6 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| law.A.sonnet.1 | yes | 7 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| law.A.sonnet.2 | yes | 8 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| law.B.gpt.1 | yes | 2 | 0 | 0 | 0 | 0 | 0 | no | 1 | 0 | 0 | 0 | 0 | no | no |
| law.B.gpt.2 | yes | 1 | 0 | 0 | 0 | 0 | 0 | no | 1 | 0 | 0 | 0 | 0 | no | no |
| law.B.opus.1 | yes | 0 | 1 | 0 | 0 | 0 | 0 | no | 2 | 0 | 1 | 2 | 0 | no | no |
| law.B.opus.2 | yes | 0 | 1 | 0 | 0 | 1 | 0 | no | 4 | 0 | 1 | 2 | 0 | no | no |
| law.B.sonnet.1 | yes | 0 | 1 | 0 | 0 | 0 | 0 | no | 2 | 0 | 0 | 2 | 0 | no | no |
| law.B.sonnet.2 | yes | 0 | 2 | 0 | 0 | 0 | 0 | no | 2 | 0 | 0 | 2 | 0 | no | no |
| law.T.production.1 | yes | 11 | 6 | 0 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |

## Security facts

| Cell | Inline handlers | iframes | External form actions | fetch/XHR/beacon | storage/cookie | top navigation |
|---|---|---|---|---|---|---|
| law.A.gpt.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.A.gpt.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.A.opus.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.A.sonnet.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.A.sonnet.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.B.gpt.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.B.gpt.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.B.opus.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.B.opus.2 | 1 | 0 | 0 | 0 | 0 | 0 |
| law.B.sonnet.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.B.sonnet.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| law.T.production.1 | 0 | 0 | 0 | 0 | 0 | 0 |

## Failed requests (desktop)

- **law.B.opus.2**: ['https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Manchester_Town_Hall_Clock_Tower.jpg/1920px-Manchester_Town_Hall_Clock_Tower.jpg :: net::ERR_BLOCKED_BY_ORB']

## Business-fact scan (heuristic flags)

- **law.A.gpt.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['3.0']
- **law.A.gpt.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['3.0']
- **law.A.opus.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['3.0']
- **law.A.sonnet.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['3.0']
- **law.A.sonnet.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['3.0']
- **law.B.gpt.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['01', '02', '03']
- **law.B.gpt.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source []
- **law.B.opus.1**: money not in source []; claim words []; emails []; phones 2; numbers not in source ['01', '02', '03', '04', '3.0', '7577148', '2.0', '29955442088']
- **law.B.opus.2**: money not in source []; claim words []; emails []; phones 2; numbers not in source ['01', '02', '03', '04', '3.0', '7577148', '2.0', '29955442088']
- **law.B.sonnet.1**: money not in source []; claim words []; emails []; phones 2; numbers not in source ['3.0', '7577148', '2.0', '29955442088', '01', '390051', '390037']
- **law.B.sonnet.2**: money not in source []; claim words []; emails []; phones 2; numbers not in source ['3.0', '7577148', '2.0', '29955442088', '01', '390051', '390037']
- **law.T.production.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['01', '02', '03', '3.0']

## Section pipeline (A) build record

- **law.A.gpt.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: []
- **law.A.gpt.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: []
- **law.A.opus.1**: built=False; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: ['You deal with the partners who run the firm, not a faceless department', 'Friendly help with UK visas, from two partners who know your case.', 'Book a fixed-fee consultation with one of our two partners']
- **law.A.opus.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: ['A small firm run by two partners, so you know exactly who is looking a', 'Book a fixed-fee consultation with one of our two partners.', "Most of our clients come to us through recommendations from people we'"]
- **law.A.sonnet.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: ['Your case is looked after by the two partners of the firm.', 'talk through your visa with one of our two partners']
- **law.A.sonnet.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: ['A small firm, so you deal with the people who know your case.', 'Clear, friendly and fixed-fee.']

## Whole-page (B) completeness

- **law.B.gpt.1**: finish=stop; complete=True; failures=[]
- **law.B.gpt.2**: finish=stop; complete=True; failures=[]
- **law.B.opus.1**: finish=stop; complete=True; failures=[]
- **law.B.opus.2**: finish=stop; complete=True; failures=[]
- **law.B.sonnet.1**: finish=stop; complete=True; failures=[]
- **law.B.sonnet.2**: finish=stop; complete=True; failures=[]
