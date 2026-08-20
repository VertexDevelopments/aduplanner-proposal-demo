# Design QA — v0.2

## Surface

Primary: **Decide / Learn** customer proposal. Secondary: **Compare** pricing, exclusions, and unresolved site risk.

## Browser verification

- Desktop viewport: 1280 × 900 px; cover hierarchy and metadata rendered without clipping.
- Mobile viewport: true Playwright 390 × 844 px.
- Mobile DOM evidence: `clientWidth = 390`, `scrollWidth = 390`; no horizontal overflow.
- Mobile toolbar, headline, project deck, and controls fit without overlap.
- Calculator drawer opens and updates the proposal.
- Current browser console: 0 errors, 0 warnings.

## Calculation and interaction evidence

- Default area override: 600 sq ft × $300–$315/sq ft = $180,000–$189,000.
- Override test: 500 sq ft = $150,000–$157,500.
- Dimension mode test: 20 × 30 ft = 600 sq ft = $180,000–$189,000.
- Entering dimensions clears the area override and updates the displayed dimension label.
- Automated pricing tests: 6 passed, 0 failed.

## Private print verification

- Confidential client proposal rendered as an 8-page US Letter PDF.
- All eight pages visually inspected through a contact sheet.
- No blank continuation pages, orphaned rows, clipped sections, or overlapping content.
- Original site media remains outside the public repository.

## Slop diagnostic

Score: **0/10**.

No tells fired:

- no tech gradient;
- no default indigo/violet accent;
- no generic feature-tile grid;
- no accent rails;
- no unearned glassmorphism;
- price emphasis is decision-critical, not a decorative monument stat;
- no icon toppers;
- composition is not a centered stack;
- typography is deliberately editorial/architectural;
- surface matches a proposal and comparison task.

## Privacy review

The current public tree contains only `Demo Client` and city-level `Pico Rivera, California`. A case-identifier scan for the private client name, street address, coordinates, and internal case ID returned zero matches. Original photos, video, measurements, and private proposal artifacts are not included.
