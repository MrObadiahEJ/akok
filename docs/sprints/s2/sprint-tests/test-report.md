# Sprint 2 — Test Report

**Sprint:** 2
**Date:** 2026-12-14
**Head SHA:** `c5774ec9bbb8d3622b091e37c5a2a0897e33d4ed`
**Model:** openrouter/deepseek/deepseek-v4.1-flash-1017

## Summary
Sprint 2 delivered the project portfolio and updates pages, wired them through
navigation, generated a sitemap and robots file, added canonical and `hreflang`
metadata, and closed the two Sprint 0 test concerns (C-002, C-004). Every
command below was run locally on the commit above.

## Commands and outcomes

| Command | Outcome |
| --- | --- |
| `npm run typecheck` | exit 0, no diagnostics |
| `npx vitest run` | 17 files, **137 tests passed** |
| `npx vitest run tests/unit` | 15 files, 111 tests passed |
| `npx vitest run tests/integration` | 1 file, 6 tests passed |
| `npx vitest run tests/e2e` | 2 files, 20 tests passed |
| `npm run build` | exit 0, 24 HTML files exported |
| `npm run check:export` | `OK — 24 HTML files, 20 routes ... sitemap: 20 URLs` |
| `SITE_URL=… npm run build` + `check:export --site-url` | `OK — origin … robots: sitemap advertised` |
| `bash scripts/check-book.sh` | valid v2 Book (8 intent chapters) |

## Acceptance criteria

### INT-0007 — Project and updates pages
1. `/en/projects/`, `/fr/projects/`, `/en/news/`, `/fr/news/` exported and
   reachable from header, mobile menu, footer and the homepage preview — **met**
   (`test_projects_page_has_single_h1_and_landmark`,
   `test_mobile_menu_lists_every_route_including_new_pages`,
   `test_footer_lists_projects_and_updates`, `test_home_updates_preview_links_to_news`).
2. Portfolio lists every initiative with entity, objective, proposal status and
   outstanding confirmations — **met** (`test_projects_derive_from_entity_initiatives`,
   `test_each_card_states_proposal_status_and_entity`).
3. Updates page states that nothing is published, describes the channel, and
   renders a first record without redesign — **met**
   (`test_updates_page_empty_state_is_explicit`,
   `test_update_list_renders_a_record_when_present`).
4. One `h1`, one `main`, localized metadata, locale switch preserves the page —
   **met** (`test_updates_metadata_is_unique_per_locale`,
   `test_mobile_menu_lists_every_route_including_new_pages`).
5. Content guard passes — **met** (`test_projects_copy_contains_no_invented_facts`,
   `content-guard` suite).

### INT-0008 — Discoverability and verification hardening
1. `out/sitemap.xml` lists every public route once — **met**
   (`test_sitemap_lists_every_exported_route_once`, `check:export` reports
   20 URLs for 20 routes).
2. `out/robots.txt` allows crawling and never invents a domain — **met**
   (`test_robots_allows_crawling_without_inventing_a_domain`,
   `test_robots_links_sitemap_when_configured`).
3. Canonical plus reciprocal `hreflang` on every page, targets resolve — **met**
   (`test_pages_emit_canonical_and_hreflang_alternates`,
   `test_base_path_sitemap_and_canonicals_carry_the_prefix`).
4. Export suite no longer mutates `out/` for later readers and is safe under
   concurrency — **met** (isolated suite, cross-process lock, full parallel run
   green; C-002 closed).
5. Content guard gains a positive direction — **met** (approved-claims registry
   coverage plus unregistered-number and unregistered-entity detection; C-004
   mitigated, not "proved").

## Deviations
- The desktop header now shows About / Projects / Updates / Contact; the three
  entity links moved to the mobile menu, footer and homepage grid. Recorded in
  the plan critique (C-201) and in the Book as a deliberate information
  architecture change, not a broken link.
- `public/logo/` reference images are pruned from the export rather than
  relocated, so the client's files stay where they were placed.

## CI confirmation
No hosted CI run: the repository still has no remote. All confirmations above
are local. The workflow contract itself is asserted statically
(`deployment.test.ts`) but has never executed on GitHub.

## Remaining coverage gaps
- No browser-level visual or contrast measurement (carried C-001).
- The updates page ships in its empty state; the populated path is covered by a
  mocked module only.
- `SITE_URL` correctness on the real domain cannot be verified until the client
  confirms it.
