# Test Critique — Sprint 4

## Concerns

### C-406: The number is now the only real contact channel
- **Where:** `tests/unit/contact-details.test.tsx`; `INT-0011`
- **Quote:** "test_footer_publishes_the_number"
- **Failure mode:** intent-coverage
- **Why it matters:** the mailboxes are still `.example` placeholders, so a visitor who does not use WhatsApp has no working written channel; the form falls back to a mail draft addressed to a placeholder.
- **Suggested response:** proceed-with-caveats — the number is a real improvement over no channel, and the contact form plus WhatsApp cover most enquiries. The sprint report repeats that official mailboxes are still client input.

### C-407: Utility bar is untested at the breakpoint that matters
- **Where:** `tests/unit/chrome.test.tsx` utility bar assertions
- **Quote:** "expect(bar.className).toContain('lg:block')"
- **Failure mode:** weak-assertion
- **Why it matters:** the bar could be hidden at a width where the header already overflows, and jsdom cannot see it.
- **Suggested response:** proceed-with-caveats — 1215 px and 390 px were checked in a browser with no horizontal overflow; 1024 px is inferred from the `lg` token. The next browser pass should measure it directly.

### C-408: Design references are implemented from memory of the sites
- **Where:** `docs/DESIGN_DIRECTION.md` §1–2
- **Quote:** "What is adopted / what is not"
- **Failure mode:** evidence-drift
- **Why it matters:** the document describes the references' register without capturing evidence (screenshots or notes) at the time of review, so a later reader cannot verify the interpretation.
- **Suggested response:** proceed-with-caveats — the design document states the translation explicitly and the sites are linked; capturing reference screenshots would raise licensing questions for a public repository and was deliberately avoided.

### C-409: The design change is judged by one reviewer
- **Where:** `QUALITY_REVIEW.md` §6
- **Quote:** "One regression was introduced and fixed during the pass"
- **Failure mode:** intent-coverage
- **Why it matters:** "institutional register" is subjective; the client may judge the result differently from the implementer.
- **Suggested response:** proceed-with-caveats — the direction document exists precisely so the client can reject specific decisions (scale, accent, numbering) rather than the whole design. The references and priorities came from the client.

### C-410: Vercel remains a manual, unverified pipeline
- **Where:** `research-report.md` §1; `e2e-tests.md`
- **Quote:** "the project is not linked to the account yet"
- **Failure mode:** evidence-drift
- **Why it matters:** the client asked for `dev` previews and `main` production on Vercel; only an ad-hoc deployment exists, so the policy is unproven.
- **Suggested response:** proceed-with-caveats — the deployment builds and serves the same commit and passes the same live checks, so the platform works; linking requires an authenticated account, which is recorded as the next step.

## Confidence
proceed-with-caveats
