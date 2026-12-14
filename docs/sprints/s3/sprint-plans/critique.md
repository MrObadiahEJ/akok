# Plan Critique — Sprint 3

## Concerns

### C-301: The live checker duplicates route knowledge
- **Where:** `build-plan.md` T-023 "Notes"
- **Quote:** "parses the generated `out/sitemap.xml` when present, and otherwise falls back to the 10 known route segments"
- **Failure mode:** evidence-drift
- **Why it matters:** the fallback list is a second source of truth for routes; add a page and the live checker could silently skip it, which is the failure the checker exists to catch.
- **Suggested response:** proceed-with-caveats — the primary path reads the deployed `sitemap.xml` and checks every URL in it, so a new route is covered as soon as the sitemap includes it (which the export check already enforces). The fallback exists only for a site whose sitemap is missing, and then the check fails anyway on the missing sitemap. The script prints which mode it used.

### C-302: The review record is prose, not a gate
- **Where:** `INT-0009` criterion 3; `test-plan.md` T-022
- **Quote:** "The record is evidence, not a test."
- **Failure mode:** weak-assertion
- **Why it matters:** documentation cannot prevent a future layout regression, and the class-contract test only checks class names, not rendered widths.
- **Suggested response:** proceed-with-caveats — the durable protection is the footer contract test plus the build-time export check; the visual claim is explicitly scoped to the named viewports and date, and the record says what it did not measure.

### C-303: C-001 cannot be fully closed by this pass
- **Where:** `INT-0009`; `test-report.md` (planned)
- **Quote:** "name what remains unmeasured (screen-reader output, zoom to 200 %, Windows High Contrast)"
- **Failure mode:** intent-coverage
- **Why it matters:** the Sprint 0 caveat asked for a "browser-level accessibility or visual pass"; closing it while screen-reader and zoom behaviour are untested may overstate the evidence.
- **Suggested response:** proceed-with-caveats — close C-001 narrowly, for the browser/visual pass it named, and open a successor item for assistive-technology and zoom testing at the client-review milestone. The sprint report states the split.

### C-304: Pages may stay disabled indefinitely
- **Where:** `INT-0010`; hosted run 49185386193
- **Quote:** "the hosted run is red for a repository setting"
- **Failure mode:** evidence-drift
- **Why it matters:** the sprint could look successful while the site is unreachable, which is the project's actual goal.
- **Suggested response:** proceed-with-caveats — the sprint's deliverable is the verification tooling and an honest record, not a live site. The test report marks the deployment blocked, names the exact setting, and will not close C-005 until a green run exists.

### C-305: Lighthouse 100 does not mean WCAG conformance
- **Where:** `INT-0009` rationale; `docs/QUALITY_REVIEW.md` (planned)
- **Quote:** "Lighthouse 100/100/100 on all five routes"
- **Failure mode:** weak-assertion
- **Why it matters:** automated audits cover a fraction of WCAG, and a reader may read 100 as "accessible".
- **Suggested response:** proceed-with-caveats — the record cites the score as one input among measurements, states that the audit is not a conformance assessment, and lists the untested criteria.

## Confidence
proceed-with-caveats
