# Plan Critique — Sprint 0

## Concerns

### C-001: Consent link target is built after the form that depends on it
- **Where:** `build-plan.md` T-007 / T-008 and the Execution Sequence order
- **Quote:** "Consent text links to the privacy page." / "**Depends on:** T-002, T-003"
- **Failure mode:** hidden-dep
- **Why it matters:** the contact form's consent sentence would point at a route that does not exist at T-007's commit, leaving a broken internal link in an intermediate sprint state and a dependency the plan does not declare.
- **Suggested response:** fix-in-plan — done: T-007 now declares T-008 as a dependency, and the Execution Sequence and Schema Tree run T-008 before T-007.

### C-002: Export E2E assertions rely on string scraping
- **Where:** `test-plan.md` End-to-End Tests / `test_static_site_serves_all_routes`
- **Quote:** "GET ... → 200, correct `lang`, one `<h1>`, and localized navigation text."
- **Failure mode:** EARS-vague
- **Why it matters:** HTML is minified and attribute order is not guaranteed, so a naive `indexOf` assertion can fail for formatting reasons and, worse, pass for the wrong element.
- **Suggested response:** proceed-with-caveats — implement tolerant, anchored regular expressions over the served HTML and assert counts rather than ordering. The test report records the exact patterns.

### C-003: Invented-fact scanner can false-positive on ordinary words
- **Where:** `test-plan.md` T-006 / `test_content_has_no_invented_corporate_facts`
- **Quote:** "finds no `RCCM`, `NIU`, `S.A.`, street-address pattern, or `ISO` claim"
- **Failure mode:** assert-risk (plan-test-mismatch adjacent)
- **Why it matters:** `S.A.` and `ISO` appear inside unrelated words and would fail the suite for the wrong reason, eroding trust in the assertion.
- **Suggested response:** proceed-with-caveats — scan with word-boundary and case-sensitive patterns against a narrow token list, and assert the specific forbidden claims rather than bare substrings.

### C-004: Two production builds in one suite is slow
- **Where:** `test-plan.md` Integration Tests / base-path row
- **Quote:** "export built with `NEXT_PUBLIC_BASE_PATH=/akok`"
- **Failure mode:** flake-risk (cost, not determinism)
- **Why it matters:** a second full Next.js build adds minutes and can exceed a default test timeout on CI runners.
- **Suggested response:** proceed-with-caveats — build the base-path variant once in a dedicated `beforeAll` with an explicit 5-minute timeout, and keep the default-export assertions on the primary build.

## Confidence
proceed-with-caveats
