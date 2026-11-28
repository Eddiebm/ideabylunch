# Quarry Roast: technical validation, by site label

Objective facts only, measured in real Chrome (1440, 768 and 390 px wide) with axe-core, html-validate and css-tree. Nothing here rates design quality, and nothing says how any site was made. Technical results are kept separate from the aesthetic ratings.

| Site | Accessibility issues (axe-core nodes) | HTML errors | CSS parse errors | Console messages | Failed or bad requests | Broken images | Mobile horizontal overflow | Provided photos used (of 6) | Images missing alt | Script tags | External hosts (fonts) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Site 01 | 0 | 0 | 0 | 0 | 0 | 0 | no | 5 | 0 | 0 | 2 |
| Site 02 | 14 | 5 | 0 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 03 | 1 | 0 | 0 | 0 | 0 | 0 | no | 5 | 0 | 0 | 2 |
| Site 04 | 9 | 6 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 05 | 2 | 1 | 0 | 0 | 0 | 0 | no | 2 | 0 | 0 | 0 |
| Site 06 | 8 | 4 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 07 | 0 | 2 | 0 | 0 | 0 | 0 | no | 4 | 0 | 1 | 2 |
| Site 08 | 8 | 4 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 09 | 1 | 1 | 0 | 0 | 0 | 0 | no | 3 | 0 | 1 | 0 |
| Site 10 | 0 | 8 | 0 | 0 | 0 | 0 | no | 6 | 0 | 1 | 2 |
| Site 11 | 9 | 6 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |

## Security facts

| Site | Inline event handlers | iframes | Forms posting to other hosts | fetch / XHR / beacon calls | Storage or cookie use | Top-frame navigation |
|---|---|---|---|---|---|---|
| Site 01 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 02 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 03 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 04 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 05 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 06 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 07 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 08 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 09 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 10 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 11 | 0 | 0 | 0 | 0 | 0 | 0 |

## Business-fact scan (heuristic flags for human review, not verdicts)

- **Site 01**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0', '3.0']
- **Site 02**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['02', '3', '4.0']
- **Site 03**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0', '3.0']
- **Site 04**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 05**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['02', '03']
- **Site 06**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 07**: money not in the brief []; claim-style words ['trusted by']; emails []; phone numbers 0; numbers not in the brief ['4.0', '3.0', '2026']
- **Site 08**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']
- **Site 09**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['02', '03']
- **Site 10**: money not in the brief []; claim-style words ['since 2019']; emails []; phone numbers 0; numbers not in the brief ['02', '03', '4.0', '3.0', '2026']
- **Site 11**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['4.0']

## Notes

- Candidates that produced no page are excluded from this pack and from the screenshots. Generation reliability is reported separately after the ratings are recorded.
- Some pages hide secondary pages until clicked, so the hidden-text count is not reported here as a defect.
- Every page loads fonts from Google Fonts and the illustrative photographs from Wikimedia Commons. The photographs are stock images, not photographs of the business.
- The number of provided photographs used differs between sites because the number of photographs available to each site differed. This is a documented condition of the experiment, not a fault.
- Any 404 seen when testing under a publishing sandbox came from the test server asking for a favicon, not from the page.
