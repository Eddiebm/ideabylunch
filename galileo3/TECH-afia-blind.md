# Mama Afia's Table: technical validation, by site label

Objective facts only, measured in real Chrome (1440, 768 and 390 px wide) with axe-core, html-validate and css-tree. Nothing here rates design quality, and nothing says how any site was made. Technical results are kept separate from the aesthetic ratings.

| Site | Accessibility issues (axe-core nodes) | HTML errors | CSS parse errors | Console messages | Failed or bad requests | Broken images | Mobile horizontal overflow | Provided photos used (of 6) | Images missing alt | Script tags | External hosts (fonts) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Site 12 | 9 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 13 | 0 | 0 | 0 | 0 | 2 | 0 | no | 5 | 0 | 1 | 2 |
| Site 14 | 0 | 0 | 0 | 0 | 0 | 0 | no | 6 | 0 | 1 | 2 |
| Site 15 | 12 | 6 | 0 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 16 | 8 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 17 | 0 | 1 | 0 | 0 | 0 | 0 | no | 3 | 0 | 0 | 0 |
| Site 18 | 9 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 19 | 6 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 20 | 6 | 5 | 0 | 0 | 0 | 0 | no | 6 | 0 | 0 | 2 |
| Site 21 | 2 | 0 | 0 | 0 | 0 | 0 | no | 4 | 0 | 0 | 1 |
| Site 22 | 9 | 0 | 0 | 0 | 0 | 0 | no | 6 | 0 | 0 | 2 |
| Site 23 | 10 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 24 | 14 | 7 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |

## Security facts

| Site | Inline event handlers | iframes | Forms posting to other hosts | fetch / XHR / beacon calls | Storage or cookie use | Top-frame navigation |
|---|---|---|---|---|---|---|
| Site 12 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 13 | 2 | 0 | 0 | 0 | 0 | 0 |
| Site 14 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 15 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 16 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 17 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 18 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 19 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 20 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 21 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 22 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 23 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 24 | 0 | 0 | 0 | 0 | 0 | 0 |

## Business-fact scan (heuristic flags for human review, not verdicts)

- **Site 12**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 13**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['01', '02', '03', '4.0', '2']
- **Site 14**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0', '2', '03']
- **Site 15**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['01', '02', '03', '4.0']
- **Site 16**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 17**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0', '2', '03']
- **Site 18**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 19**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 20**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0', '2', '03']
- **Site 21**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['01', '02', '03']
- **Site 22**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['2', '03', '4.0']
- **Site 23**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 24**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']

## Notes

- Candidates that produced no page are excluded from this pack and from the screenshots. Generation reliability is reported separately after the ratings are recorded.
- Some pages hide secondary pages until clicked, so the hidden-text count is not reported here as a defect.
- Every page loads fonts from Google Fonts and the illustrative photographs from Wikimedia Commons. The photographs are stock images, not photographs of the business.
- The number of provided photographs used differs between sites because the number of photographs available to each site differed. This is a documented condition of the experiment, not a fault.
- Any 404 seen when testing under a publishing sandbox came from the test server asking for a favicon, not from the page.
