# Test Critique — Sprint 3

## Concerns

### C-306: The live checker's route list is fixed, not derived at runtime
- **Where:** `scripts/check-live.mjs` `ROUTES`
- **Quote:** "const ROUTES = [ … 20 entries … ]"
- **Failure mode:** evidence-drift
- **Why it matters:** a new route is not checked until someone edits the array; the sitemap loop would catch it only if the sitemap itself is correct.
- **Suggested response:** proceed-with-caveats — the sitemap check does cover every published URL, and `check:export` already fails when a route is missing from the export or the sitemap. The fixed list is the independent sanity check that the sitemap agrees with reality, so the two would diverge loudly rather than silently.

### C-307: `check:live` is not part of `npm test`
- **Where:** `package.json`, `docs/DEPLOYMENT.md` §4
- **Quote:** "three layers, each answering a different question"
- **Failure mode:** flake-risk
- **Why it matters:** a network-dependent check in the default suite would make local runs fail offline and in CI before deployment exists; but as a separate command it can be forgotten.
- **Suggested response:** proceed-with-caveats — the CI workflow does not run it (there is no deployment to check until Pages is enabled); the deployment checklist names it as a gate. Keeping network calls out of the deterministic suite is deliberate.

### C-308: C-001 is closed on a narrower reading
- **Where:** `test-report.md` "Caveat dispositions"
- **Quote:** "closed for the browser/visual half it named"
- **Failure mode:** intent-coverage
- **Why it matters:** the original caveat referenced accessibility broadly; closing it while screen-reader and zoom behaviour are untested could be read as claiming more than was proved.
- **Suggested response:** proceed-with-caveats — the review document explicitly lists what was not measured, and the successor item is recorded. The alternative, leaving C-001 open forever, hides the progress that was made.

### C-309: The hosted failure could be misread as a code defect
- **Where:** `e2e-tests.md` "Live checker against the deployed site"
- **Quote:** "fails, 20 routes and both crawler files return 404"
- **Failure mode:** evidence-drift
- **Why it matters:** a reader scanning for red results may not read the explanation and conclude the export is broken.
- **Suggested response:** proceed-with-caveats — the run, the failing step and the cause are recorded in three places (report, end-to-end record, deployment guide), and the checker prints the hint itself.

### C-310: No test measures the rendered footer width
- **Where:** `tests/unit/chrome.test.tsx` footer contract
- **Quote:** "expect(columns).toEqual([…])"
- **Failure mode:** weak-assertion
- **Why it matters:** the class names could be right while the layout still wraps, for example if the font size or padding changed.
- **Suggested response:** proceed-with-caveats — the width was verified in a real browser before and after (145 px two lines → 184 px one line) and recorded with the numbers. A layout assertion would need a browser runner, which the sprint explicitly deferred.

## Confidence
proceed-with-caveats
