# Sprint 3 — Unit Test Record

## Commands
```bash
npm run typecheck
npx vitest run tests/unit
```

## Result
- `tsc --noEmit`: exit 0.
- Unit suite: 16 files, passing (157 tests overall across all layers).

## Files changed this sprint

| File | Tests | What it proves |
| --- | --- | --- |
| `tests/unit/chrome.test.tsx` | 9 (+2) | Footer grid is 3/2/2/2/3 of 12; the mailbox uses `break-words`, never `break-all`, and still points at `mailboxes.group` |
| `tests/unit/live-check.test.ts` | 10 (new) | Healthy site passes; trailing slash normalises; 404 route, wrong `lang`, missing canonical, sitemap mismatch, missing robots rules, sign-in page and a 200 on an unknown path each fail with a named message; default target is the project site |
| `tests/unit/deployment.test.ts` | 16 (+8) | Quality review states viewports, routes, date, measured focus ring, the footer defect and what was not measured; the live script is wired into `package.json`; the guide names the real repo, URL, enablement step and live check |

## Notable assertions

- `test_live_check_rejects_a_login_page` guards the failure mode where a
  `github.io` URL answers 200 with GitHub's sign-in page instead of the site.
- `test_live_check_requires_a_404_for_an_unknown_path` proves the checker does
  not accept a catch-all 200 (a common SPA misconfiguration).
- `test_quality_review_names_what_remains_unmeasured` keeps the record honest:
  the file must mention screen readers, zoom and high contrast.

## Coverage gaps
- The checker's own HTTP handling is exercised with a fake fetcher; the real
  network path is covered only by the manual `check:live` run against the local
  preview (43 requests, 20 sitemap URLs).
- Rendered widths are not asserted in jsdom; the footer fix is proven by class
  contract plus the browser measurement recorded in `docs/QUALITY_REVIEW.md`.
