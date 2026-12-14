# Sprint 3 — Test Report

**Sprint:** 3
**Date:** 2026-12-14
**Head SHA:** `438789dc4304af1f85ad2c43b1c5899b5acebbf7`
**Model:** openrouter/deepseek/deepseek-v4.1-flash-1017

## Summary
Sprint 3 fixed the one presentation defect found in the first browser review,
recorded the accessibility and responsive evidence, and added a deployed-site
checker so a green build is no longer mistaken for a working site. GitHub Pages
is not enabled on the repository, so the hosted run remains red and the live
checker correctly reports 404s; both facts are recorded rather than papered
over.

## Commands and outcomes

| Command | Outcome |
| --- | --- |
| `npm run typecheck` | exit 0 |
| `npx vitest run` | 18 files, **157 tests passed** |
| `npm run build` | exit 0, 24 HTML files |
| `npm run check:export` | `OK — 24 HTML files, 20 routes ... sitemap: 20 URLs` |
| `npm run check:live -- http://localhost:4173` | `OK — 43 requests; sitemap: 20 URLs` |
| `npm run check:live` (deployed) | **fails**: 404 on all routes, Pages hint printed |
| `bash scripts/check-book.sh` | valid v2 Book (10 intent chapters) |

## Acceptance criteria

### INT-0009 — Post-review presentation fixes
1. Mailbox on one line at ≥1024 px — **met** (measured 184 px, one line rect,
   was 145 px over two lines).
2. Column rhythm and no overflow at 390/768/1024/1215 — **met** for 390 and
   1215 by measurement; 768/1024 by the `md`/`lg` grid definition, with the
   class contract asserted.
3. Written browser-review record — **met** (`docs/QUALITY_REVIEW.md`, with
   viewports, routes, date, measurements and the "not measured" list).
4. Footer contract enforced by tests — **met**
   (`test_footer_grid_columns_are_three_two_two_two_three`,
   `test_footer_mail_link_wraps_at_word_boundaries`).

### INT-0010 — Hosted delivery verification
1. Deployment guide names the real remote, URL, setting and re-run step —
   **met** (asserted by three tests in `deployment.test.ts`).
2. `npm run check:live` verifies routes, language, canonical, sitemap, robots
   and the 404 — **met** (43 real requests against the preview; 10 unit tests).
3. Clear failures and non-zero exit — **met** (named failures for 404, wrong
   lang, missing canonical, sitemap mismatch, robots mismatch, sign-in page,
   catch-all 200).
4. Works against the local preview — **met**.
5. Hosted run recorded accurately with the manual step — **met**
   (`e2e-tests.md`, and this report).

## Caveat dispositions

| Caveat | Disposition |
| --- | --- |
| C-001 (no browser pass) | **closed** for the browser/visual half it named, by `docs/QUALITY_REVIEW.md`. Screen readers, 200 % zoom, forced colours and print remain untested and are listed there; those become a successor item at M5. |
| C-005 (no hosted CI run) | **still open**. A hosted run now exists and it failed at `Configure Pages` because the repository setting is absent. C-005 closes when a run reaches the deploy job and `check:live` passes. |

## Deviations
- The sprint-3 planning commit was first written on `main` by mistake; it was
  cherry-picked to `dev` and reverted on `main` (commit `ed8f418`). The Book
  state now lives on `dev` only.
- 768 px and 1024 px were not measured in a browser; only 390 px and 1215 px
  were. The gap is stated rather than implied.

## Remaining gaps
- Pages enablement (one repository setting) and therefore a live URL.
- Assistive-technology and zoom testing (successor to C-001).
- `SITE_URL` repository variable not yet set, so the deployed sitemap would use
  relative URLs until it is.
