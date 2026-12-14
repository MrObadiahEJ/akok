# Test Critique — Sprint 0

## Concerns

### C-001: No browser-level accessibility or visual pass
- **Where:** `unit-tests.md` T-003/T-004; `e2e-tests.md` (served-site block)
- **Quote:** "Header and menu behaviour are asserted structurally, not visually."
- **Failure mode:** intent-coverage
- **Why it matters:** contrast, focus-ring visibility and real keyboard/tab order are acceptance-relevant (INT-0001 AC5) but markup assertions cannot see them; a passing suite could still ship an unusable focus state.
- **Suggested response:** defer-with-rationale — INT-0001 AC5 is partially proved (target size, `aria-expanded`, Escape, focus return, skip link). The full visual/contrast pass is scheduled at milestone M5 with the client, using a real browser; the test report records it as a coverage gap rather than a pass.

### C-002: Export suite mutates `out/` and depends on file order
- **Where:** `e2e-tests.md` "Method", base-path block
- **Quote:** "The base-path block runs a second build … and restores a default build afterwards."
- **Failure mode:** flake-risk
- **Why it matters:** if the file's tests ever run concurrently or the `afterAll` hook is interrupted, a later reading or a developer's `npm run preview` sees the wrong export.
- **Suggested response:** proceed-with-caveats — Vitest executes a file sequentially and the hooks ran in order here; the report names the ordering assumption so a future parallelisation does not silently invalidate it.

### C-003: Mail path is asserted on the opener, not a real navigation
- **Where:** `unit-tests.md` T-007 `test_mailto_fallback_targets_entity`
- **Quote:** "the mail path is an injected opener that receives the generated URL."
- **Failure mode:** weak-assertion
- **Why it matters:** jsdom cannot navigate; the test proves the URL is well-formed and addressed to the selected entity, but not that the browser opens the client.
- **Suggested response:** proceed-with-caveats — the contract under test is URL construction and routing, which is fully asserted, including encoding and recipient. Actual client launch is browser behaviour outside the suite; M5 manual verification covers it.

### C-004: Content guard is a denylist, not a proof of truth
- **Where:** `unit-tests.md` T-006 `test_content_has_no_invented_corporate_facts`
- **Quote:** "finds no `RCCM`, `NIU`…"
- **Failure mode:** weak-assertion
- **Why it matters:** it cannot catch a plausible invented fact phrased outside the listed patterns, so it lowers risk but does not establish editorial correctness.
- **Suggested response:** proceed-with-caveats — accept the limit explicitly. The real control is the approval workflow in `docs/BOOK_OF_INTENT.md` §6; the test only enforces the mechanical part.

### C-005: No hosted CI run confirmed
- **Where:** `test-report.md` "CI Confirmation"
- **Quote:** "CI not configured — local confirmations only."
- **Failure mode:** evidence-drift
- **Why it matters:** the workflow exists but has never executed on a host, so the report must not imply a green Pages run.
- **Suggested response:** proceed-with-caveats — the report states local-only confirmation and the exact commands; the first hosted run belongs to the deployment milestone.

## Confidence
proceed-with-caveats
