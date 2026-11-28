# Okonkwo & Reyes LLP: technical validation, by site label

Objective facts only, measured in real Chrome (1440, 768 and 390 px wide) with axe-core, html-validate and css-tree. Nothing here rates design quality, and nothing says how any site was made. Technical results are kept separate from the aesthetic ratings.

| Site | Accessibility issues (axe-core nodes) | HTML errors | CSS parse errors | Console messages | Failed or bad requests | Broken images | Mobile horizontal overflow | Provided photos used (of 6) | Images missing alt | Script tags | External hosts (fonts) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Site 25 | 1 | 0 | 0 | 0 | 0 | 0 | no | 1 | 0 | 0 | 0 |
| Site 26 | 8 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 27 | 7 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 28 | 0 | 1 | 0 | 0 | 0 | 0 | no | 2 | 0 | 0 | 2 |
| Site 29 | 2 | 0 | 0 | 0 | 0 | 0 | no | 1 | 0 | 0 | 0 |
| Site 30 | 6 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 31 | 8 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 32 | 11 | 6 | 0 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 33 | 6 | 5 | 1 | 0 | 0 | 0 | no | 1 | 0 | 1 | 2 |
| Site 34 | 0 | 1 | 0 | 0 | 0 | 0 | no | 2 | 0 | 1 | 2 |
| Site 35 | 0 | 1 | 0 | 0 | 1 | 0 | no | 4 | 0 | 1 | 2 |
| Site 36 | 0 | 2 | 0 | 0 | 0 | 0 | no | 2 | 0 | 0 | 2 |

## Security facts

| Site | Inline event handlers | iframes | Forms posting to other hosts | fetch / XHR / beacon calls | Storage or cookie use | Top-frame navigation |
|---|---|---|---|---|---|---|
| Site 25 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 26 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 27 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 28 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 29 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 30 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 31 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 32 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 33 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 34 | 0 | 0 | 0 | 0 | 0 | 0 |
| Site 35 | 1 | 0 | 0 | 0 | 0 | 0 |
| Site 36 | 0 | 0 | 0 | 0 | 0 | 0 |

## Business-fact scan (heuristic flags for human review, not verdicts)

- **Site 25**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief []
- **Site 26**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['3.0']
- **Site 27**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['3.0']
- **Site 28**: money not in the brief []; claim-style words []; emails []; phone numbers 2; numbers not in the brief ['3.0', '7577148', '2.0', '29955442088', '01', '390051', '390037']
- **Site 29**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['01', '02', '03']
- **Site 30**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['3.0']
- **Site 31**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['3.0']
- **Site 32**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['01', '02', '03', '3.0']
- **Site 33**: money not in the brief []; claim-style words []; emails []; phone numbers 0; numbers not in the brief ['3.0']
- **Site 34**: money not in the brief []; claim-style words []; emails []; phone numbers 2; numbers not in the brief ['01', '02', '03', '04', '3.0', '7577148', '2.0', '29955442088']
- **Site 35**: money not in the brief []; claim-style words []; emails []; phone numbers 2; numbers not in the brief ['01', '02', '03', '04', '3.0', '7577148', '2.0', '29955442088']
- **Site 36**: money not in the brief []; claim-style words []; emails []; phone numbers 2; numbers not in the brief ['3.0', '7577148', '2.0', '29955442088', '01', '390051', '390037']

## Notes

- Candidates that produced no page are excluded from this pack and from the screenshots. Generation reliability is reported separately after the ratings are recorded.
- Some pages hide secondary pages until clicked, so the hidden-text count is not reported here as a defect.
- Every page loads fonts from Google Fonts and the illustrative photographs from Wikimedia Commons. The photographs are stock images, not photographs of the business.
- The number of provided photographs used differs between sites because the number of photographs available to each site differed. This is a documented condition of the experiment, not a fault.
- Any 404 seen when testing under a publishing sandbox came from the test server asking for a favicon, not from the page.
