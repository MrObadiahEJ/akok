Finalized - DO NOT EDIT

# Sprint 3 Build Plan

## Intents
- [INT-0009](../../../intents/INT-0009-presentation-fixes.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4.
- [INT-0010](../../../intents/INT-0010-hosted-delivery.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.
- [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) — state: realized; reinforced: 2, 4 (the deployed site, not just the export, is now the check target).
- [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) — state: realized; reinforced: 5 (focus, contrast and reduced motion are measured rather than assumed).

## Schema Tree
- Sprint Goal: fix the review findings and make delivery verifiable outside the repo
  - Presentation
    - T-021: fix the footer mailbox layout and lock the contract
  - Evidence
    - T-022: record the browser accessibility and responsive review
  - Delivery
    - T-023: add the deployed-site checker
  - Closure
    - T-024: document the real remote, the Pages setting and the live check

## Execution Sequence

### T-021: Fix the footer mailbox layout
- **Intent:** [INT-0009](../../../intents/INT-0009-presentation-fixes.md)
- **Touches:** `src/components/layout/Footer.tsx`, `tests/unit/chrome.test.tsx`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0009 criteria 1, 2 and 4.
- **Success criterion (EARS):**
  - **WHEN** the footer renders at 1024 px or wider, **THEN** the group mailbox **SHALL** occupy a single line and **SHALL NOT** break inside the domain.
  - **WHEN** any footer link is inspected, **THEN** it **SHALL NOT** carry `break-all`, and the mailbox **SHALL** use word-boundary wrapping.
  - **WHEN** the footer grid is inspected at `lg`, **THEN** the brand and contact columns **SHALL** each span 3 of 12 columns and the three middle columns **SHALL** remain 2.
  - **WHEN** the footer is rendered at 390 px in the browser, **THEN** it **SHALL** stack to a single column with no horizontal overflow.
- **Notes:** The width maths: at 1215 px the 2/12 contact column gives the link 145 px, while `contact@akokgroup.example` needs ~170 px at 14 px. Three columns give ~205 px. `break-words` keeps a future longer address wrapping at a legal point instead of splitting the domain.

### T-022: Record the browser review
- **Intent:** [INT-0009](../../../intents/INT-0009-presentation-fixes.md)
- **Touches:** `docs/QUALITY_REVIEW.md`, `docs/SUMMARY.md`, `README.md`
- **Depends on:** T-021
- **Acceptance criterion:** INT-0009 criterion 3.
- **Success criterion (EARS):**
  - **WHEN** the review record is read, **THEN** it **SHALL** state the tool, the viewport widths, the routes inspected and the date.
  - **WHEN** keyboard focus is described, **THEN** the record **SHALL** give the measured ring (`2px solid rgb(127, 96, 42)`) and the two elements observed.
  - **WHEN** contrast is described, **THEN** the record **SHALL** distinguish token-level checks from measured rendering and **SHALL** cite the Lighthouse accessibility score rather than claim a manual contrast audit.
  - **WHEN** the record closes C-001, **THEN** it **SHALL** name what remains unmeasured (screen-reader output, zoom to 200 %, Windows High Contrast).
- **Notes:** The record is evidence, not a test. It must not imply a full WCAG audit; the honest claim is a browser pass on named routes at two widths plus automated scores.

### T-023: Add the deployed-site checker
- **Intent:** [INT-0010](../../../intents/INT-0010-hosted-delivery.md)
- **Touches:** `scripts/check-live.mjs`, `package.json`, `tests/unit/live-check.test.ts`
- **Depends on:** T-021
- **Acceptance criterion:** INT-0010 criteria 2, 3 and 4.
- **Success criterion (EARS):**
  - **WHEN** `npm run check:live` runs with no argument, **THEN** it **SHALL** target the documented project-site URL, and with an argument it **SHALL** target that URL.
  - **WHEN** a route returns a non-200 status, **THEN** the checker **SHALL** report the route and status and exit non-zero.
  - **WHEN** a page's `<html lang>` does not match its locale, **THEN** the checker **SHALL** fail with the observed value.
  - **WHEN** `sitemap.xml` lists a URL that does not resolve, or `robots.txt` omits `Allow: /`, **THEN** the checker **SHALL** fail.
  - **WHEN** every check passes against the local preview at `http://localhost:4173`, **THEN** it **SHALL** print one summary line and exit 0.
- **Notes:** Export `checkSite(baseUrl, { fetchImpl })` so a unit test can drive it with a fake fetcher: success, 404 route, wrong `lang`, sitemap mismatch and robots mismatch. The route list is imported from `src/content/indexable.ts` through a small duplication-free read: the script parses the generated `out/sitemap.xml` when present, and otherwise falls back to the 10 known route segments. The sprint documents that choice.

### T-024: Document the real delivery state
- **Intent:** [INT-0010](../../../intents/INT-0010-hosted-delivery.md)
- **Touches:** `docs/DEPLOYMENT.md`, `README.md`, `docs/BOOK_OF_INTENT.md`, `docs/SUMMARY.md`, `docs/sprints/s3/sprint-tests/*`
- **Depends on:** T-021, T-022, T-023
- **Acceptance criterion:** INT-0010 criteria 1 and 5.
- **Success criterion (EARS):**
  - **WHEN** the deployment guide is read, **THEN** it **SHALL** name `github.com/MrObadiahEJ/akok`, the expected URL `https://mrobadiahej.github.io/akok/`, the `NEXT_PUBLIC_BASE_PATH=/akok` value and the Source → GitHub Actions setting.
  - **WHEN** the guide explains the failing run, **THEN** it **SHALL** attribute it to Pages not being enabled and **SHALL** give the exact re-run step.
  - **WHEN** the test report is read, **THEN** it **SHALL** record the hosted run conclusion (`failure` at `Configure Pages`) with its run URL, and **SHALL NOT** claim a deployed site.
  - **WHEN** the sprint closes, **THEN** C-001 **SHALL** be recorded as closed by the review record and C-005 **SHALL** be recorded as still open with the missing step named.
- **Notes:** `SITE_URL` for this repository is `https://mrobadiahej.github.io`, with the base path carrying `/akok`; do not put the path in `SITE_URL`.

## Test Plan Reference
The matching verification contract is in [`test-plan.md`](test-plan.md).
