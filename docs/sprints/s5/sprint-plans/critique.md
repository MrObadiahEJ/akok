# Plan Critique — Sprint 5

## Concerns

### C-501: Shipping derivatives departs from the client's "SVG in the app" request
- **Where:** `INT-0013` "Hard boundary"
- **Quote:** "the interface ships optimised derivatives because the fondation trace alone is 2.49 MB"
- **Failure mode:** intent-coverage
- **Why it matters:** the client asked for SVG for clarity and precision; WebP derivatives at 192 px are a partial answer, and at very large display sizes (print, signage) they are not.
- **Suggested response:** proceed-with-caveats — the masters stay in the repository, the derivatives are 2× the largest UI size, and the brand document states the swap path (replace one `src` per mark). The alternative, a 2.5 MB badge on a mobile-first site, would be a worse failure.

### C-502: The sécurité mark is excluded without client sign-off
- **Where:** `INT-0013` table; `build-plan.md` T-031
- **Quote:** "the card keeps its clean typographic mark"
- **Failure mode:** intent-coverage
- **Why it matters:** the client supplied four files and three appear; the fourth needs a reason they can evaluate, not a hidden omission.
- **Suggested response:** proceed-with-caveats — the reason is recorded in three places (intent, brand document, sprint report) and the entity keeps a respectful typographic mark. The client can override by supplying a vector master.

### C-503: Motion can hide content from crawlers and no-JS users
- **Where:** `build-plan.md` T-032; `INT-0014` "Hard boundary"
- **Quote:** "the hidden state is applied by JavaScript at mount, never by CSS alone"
- **Failure mode:** flake-risk
- **Why it matters:** a regression that moves the hidden state into CSS would hide most of the site from a crawler that does not run JavaScript, and from print.
- **Suggested response:** proceed-with-caveats — the test asserts the server render carries no hidden state, there is a 1.2 s failsafe, and print forces visibility. The tests are the guard; the design is sound.

### C-504: The feature audit's percentage is inherently arguable
- **Where:** `build-plan.md` T-033
- **Quote:** "compute the percentages from that table rather than asserting a number"
- **Failure mode:** evidence-drift
- **Why it matters:** the denominator is a judgement (Phase 1 vision features vs the full vision), and a single number invites misreading.
- **Suggested response:** proceed-with-caveats — the audit publishes the row-by-row table, states the denominator, and gives separate figures for "interface scope", "client-content dependent" and "future phases". Anyone can recompute.

### C-505: Image weight on mobile data was not measured on a real device
- **Where:** `INT-0013` rationale
- **Quote:** "the audience is mobile-first in Cameroon, where page weight is a real cost"
- **Failure mode:** weak-assertion
- **Why it matters:** the claim is used to justify raster derivatives but no transfer-size measurement on a throttled profile is recorded.
- **Suggested response:** proceed-with-caveats — the audit records total shipped bytes and the per-asset budget; a throttled-field measurement belongs to the next browser pass.

## Confidence
proceed-with-caveats
