# ADUPlanner.com Proposal Demo

Interactive, responsive proposal preview and square-foot ROM calculator for ADUPlanner.com.

## Demo rule

Use either a verified total-area override or measured width × length:

```text
area = supplied livable area, or width × length
low ballpark = area × $300/sq ft
high ballpark = area × $315/sq ft
```

Current redacted concept:

```text
600 sq ft × $300–$315/sq ft = $180,000–$189,000
```

The supplied 20 × 22 ft example equals 440 sq ft and produces **$132,000–$138,600**.

Permit/agency fees and plan/design fees are excluded unless explicitly included. The output is a non-binding ROM preview, not a fixed bid or construction contract.

## Run

```bash
npm test
npm run serve
```

Open `http://localhost:8765`.

## Files

- `index.html` — proposal presentation
- `styles.css` — responsive and print/PDF design
- `app.mjs` — calculator interaction and persistence
- `pricing-engine.mjs` — tested pricing logic
- `tests/` — Node test suite

## Privacy

The public demo uses a generic client and city-level location. Do not add private client addresses, photos, contact information, or project documents to the public repository.
