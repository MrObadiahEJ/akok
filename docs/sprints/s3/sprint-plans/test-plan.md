Finalized - DO NOT EDIT

# Sprint 3 Test Plan

## Scope
Prove the footer fix holds, the live checker detects each failure class it
claims to, and the delivery documentation matches the repository's actual state.

## Layers
| Layer | Command | What it proves |
|-------|---------|----------------|
| Footer contract | `vitest run tests/unit/chrome.test.tsx` | Column spans and wrapping classes are what the review requires |
| Live checker logic | `vitest run tests/unit/live-check.test.ts` | Success, 404, wrong `lang`, sitemap mismatch, robots mismatch each behave as specified |
| Live checker against the real export | `npm run build && npm run preview` then `npm run check:live -- http://localhost:4173` | The checker works against a real server, not only a fake |
| Documentation | `vitest run tests/unit/deployment.test.ts` | The guide names the real remote, base path and manual step; no invented deployment claim |
| Regression | `vitest run` | Nothing in sprints 0–2 broke |

## Task-to-test mapping

### T-021 — footer
- `test_footer_grid_columns_are_three_two_two_two_three`: footer container
  class contains `lg:col-span-3` twice and `lg:col-span-2` three times.
- `test_footer_mail_link_wraps_at_word_boundaries`: the mailto link has
  `break-words` and not `break-all`.
- `test_footer_mail_link_is_the_group_mailbox`: `href="mailto:…"` still matches
  `mailboxes.group`.

### T-022 — review record
- `test_quality_review_states_viewports_routes_and_date`: file contains the two
  widths, the inspected routes and an ISO date.
- `test_quality_review_records_measured_focus_ring`: contains the measured
  `2px solid` value and names the skip link and wordmark.
- `test_quality_review_names_what_remains_unmeasured`: mentions screen reader,
  zoom and high contrast.

### T-023 — live checker
- `test_live_check_passes_for_a_healthy_site`: fake fetcher returns 200 with
  correct `lang`, a valid sitemap and robots; `checkSite` returns `ok: true`.
- `test_live_check_reports_a_missing_route`: one route 404s; failure names the
  route and status.
- `test_live_check_reports_a_wrong_locale`: `/fr/` returns `lang="en"`; failure
  names the observed value.
- `test_live_check_reports_a_sitemap_mismatch`: sitemap lists a route the
  fetcher 404s.
- `test_live_check_reports_missing_robots_rules`: robots omits `Allow: /`.
- `test_live_check_rejects_a_login_page`: a 200 HTML page containing a sign-in
  form is not accepted as the site root.
- `test_live_check_accepts_a_trailing_slash_base_url`: normalisation of the
  target avoids `//`.

### T-024 — documentation
- `test_deployment_docs_name_the_real_repository_and_url`.
- `test_deployment_docs_give_the_pages_enablement_step`.
- `test_test_report_does_not_claim_a_live_deployment`.

## Browser re-check (manual, recorded)
- 390 px and 1215 px on `/en/`, `/en/projects/`, `/en/contact/`, `/fr/news/`.
- Footer mailbox on one line at 1215 px after the change.
- No horizontal overflow: `documentElement.scrollWidth === clientWidth`.
- Focus ring unchanged: `2px solid rgb(127, 96, 42)`.

## Out of scope
- Screen-reader output, 200 % zoom, Windows High Contrast and print styles.
- Enabling Pages on the repository: a one-time setting the workflow cannot make.
- A hosted green run: blocked until that setting exists.
