# Mama Afia's Table technical validation (separate from ratings; cell ids shown, labels not)

Facts only. Cost and time are held back for the reveal.

| Cell | Built | Axe nodes | HTML errors | CSS errors | Console | Failed/bad requests | Broken images | Mobile overflow | Photos used of 6 | Alt missing | Scripts | External hosts | Forms | Forge inquiry form | Editable from copy |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| afia.A.gpt.1 | yes | 14 | 7 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| afia.A.gpt.2 | yes | 8 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| afia.A.opus.1 | yes | 9 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| afia.A.opus.2 | yes | 6 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| afia.A.sonnet.1 | yes | 10 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| afia.A.sonnet.2 | yes | 9 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |
| afia.B.gpt.1 | yes | 0 | 1 | 0 | 0 | 0 | 0 | no | 3 | 0 | 0 | 0 | 0 | no | no |
| afia.B.gpt.2 | yes | 2 | 0 | 0 | 0 | 0 | 0 | no | 4 | 0 | 0 | 1 | 0 | no | no |
| afia.B.opus.1 | yes | 0 | 0 | 0 | 0 | 0 | 0 | no | 6 | 0 | 1 | 2 | 0 | no | no |
| afia.B.opus.2 | yes | 0 | 0 | 0 | 0 | 2 | 0 | no | 5 | 0 | 1 | 2 | 0 | no | no |
| afia.B.sonnet.1 | yes | 6 | 5 | 0 | 0 | 0 | 0 | no | 6 | 0 | 0 | 2 | 0 | no | no |
| afia.B.sonnet.2 | yes | 9 | 0 | 0 | 0 | 0 | 0 | no | 6 | 0 | 0 | 2 | 0 | no | no |
| afia.T.production.1 | yes | 12 | 6 | 0 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 | 1 | yes | yes |

## Security facts

| Cell | Inline handlers | iframes | External form actions | fetch/XHR/beacon | storage/cookie | top navigation |
|---|---|---|---|---|---|---|
| afia.A.gpt.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.A.gpt.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.A.opus.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.A.opus.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.A.sonnet.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.A.sonnet.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.B.gpt.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.B.gpt.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.B.opus.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.B.opus.2 | 2 | 0 | 0 | 0 | 0 | 0 |
| afia.B.sonnet.1 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.B.sonnet.2 | 0 | 0 | 0 | 0 | 0 | 0 |
| afia.T.production.1 | 0 | 0 | 0 | 0 | 0 | 0 |

## Failed requests (desktop)

- **afia.B.opus.2**: ['https://upload.wikimedia.org/wikipedia/commons/thumb/4/5/53/Waakye_Festival_03.jpg/1920px-Waakye_Festival_03.jpg :: net::ERR_BLOCKED_BY_ORB', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/A_table_of_waakye%2C_salad%2C_spaghetti%2C_shito%2C_stew%2C_eggs_and_kelewele.jpg/ :: net::ERR_BLOCKED_BY_ORB']

## Business-fact scan (heuristic flags)

- **afia.A.gpt.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0']
- **afia.A.gpt.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0']
- **afia.A.opus.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0']
- **afia.A.opus.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0']
- **afia.A.sonnet.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0']
- **afia.A.sonnet.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0']
- **afia.B.gpt.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0', '2', '03']
- **afia.B.gpt.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['01', '02', '03']
- **afia.B.opus.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0', '2', '03']
- **afia.B.opus.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['01', '02', '03', '4.0', '2']
- **afia.B.sonnet.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['4.0', '2', '03']
- **afia.B.sonnet.2**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['2', '03', '4.0']
- **afia.T.production.1**: money not in source []; claim words []; emails []; phones 0; numbers not in source ['01', '02', '03', '4.0']

## Section pipeline (A) build record

- **afia.A.gpt.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: []
- **afia.A.gpt.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: ['The price list']
- **afia.A.opus.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: []
- **afia.A.opus.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'FAILED'), ('cta', 'ok')]; claims flagged: ['The same pots, brought to your office lunch, wedding or funeral.']
- **afia.A.sonnet.1**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: []
- **afia.A.sonnet.2**: built=True; sections [('hero', 'ok'), ('story', 'ok'), ('prices', 'ok'), ('cta', 'ok')]; claims flagged: []

## Whole-page (B) completeness

- **afia.B.gpt.1**: finish=stop; complete=True; failures=[]
- **afia.B.gpt.2**: finish=stop; complete=True; failures=[]
- **afia.B.opus.1**: finish=stop; complete=True; failures=[]
- **afia.B.opus.2**: finish=stop; complete=True; failures=[]
- **afia.B.sonnet.1**: finish=stop; complete=True; failures=[]
- **afia.B.sonnet.2**: finish=stop; complete=True; failures=[]
