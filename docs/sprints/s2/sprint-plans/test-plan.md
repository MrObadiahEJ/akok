Finalized - DO NOT EDIT

# Sprint 2 Test Plan

## Scope
Prove that the two new page types exist, are reachable, are bilingual, assert
nothing unconfirmed, and that the export is machine-discoverable and its
verification is order-independent.

## Layers
| Layer | Command | What it proves |
|-------|---------|----------------|
| Content and components | `vitest run tests/unit/projects.test.tsx tests/unit/updates.test.tsx` | Project records derive from entity content; empty state is truthful; first-item rendering works |
| Chrome | `vitest run tests/unit/chrome.test.tsx` | Nav, mobile menu, footer and locale switch cover the new routes |
| Metadata | `vitest run tests/unit/seo.test.ts` | Sitemap/robots/canonical/alternate logic with and without `SITE_URL` and `BASE_PATH` |
| Editorial guard | `vitest run tests/unit/content-guard.test.ts` | Registered claims plus the existing denylist |
| Export | `vitest run tests/e2e/static-export.test.ts tests/e2e/base-path-export.test.ts` | Route presence, link integrity, both builds, deterministic restore |
| Full suite | `vitest run` | No regression across sprints 0–2 |

## Task-to-test mapping

### T-015 — project page
- `test_projects_page_has_one_h1_and_one_card_per_initiative`: count cards
  against the content module, not a hard-coded number.
- `test_every_project_card_states_proposal_status`: each card contains the
  localized proposal marker.
- `test_project_pending_items_come_from_entity_content`: for each card, its
  pending list equals the entity page's list.
- `test_projects_copy_contains_no_invented_facts`: denylist scan (budget,
  date, partner, approval, certification).
- `test_projects_page_is_bilingual`: rendered FR text differs from EN and both
  contain their own initiative title.

### T-016 — updates page
- `test_updates_page_empty_state_is_explicit`: no `<time>` element, explicit
  "nothing published" copy, contact link present.
- `test_update_record_renders_localized_date_and_title`: with a fixture record,
  both locales render the title and a locale-formatted date.
- `test_home_updates_preview_links_to_news`: preview contains the localized
  updates route.
- `test_updates_metadata_is_unique_per_locale`: titles differ between locales
  and from the home page.

### T-017 — navigation
- `test_header_exposes_projects_and_updates`: two links with localized labels
  and correct hrefs.
- `test_mobile_menu_includes_new_routes`: menu panel contains both routes.
- `test_locale_switcher_preserves_projects_route`: `/fr/projects/` → `/en/projects/`.
- `test_footer_group_column_lists_new_routes`: footer links resolve.

### T-018 — discoverability
- `test_sitemap_lists_every_public_route_once`: parse XML, compare with the
  route module × locales; assert no duplicates.
- `test_sitemap_is_relative_without_site_url`: no `http` in `<loc>`.
- `test_sitemap_uses_site_url_and_base_path_when_configured`: prefix checks.
- `test_robots_allows_crawl_and_links_sitemap_when_configured`.
- `test_pages_emit_canonical_and_hreflang_alternates`: exported HTML contains
  `rel="canonical"`, `hreflang="en|fr|x-default"`, and each target exists.
- `test_website_jsonld_has_no_organisation_identity`: no `address`,
  `legalName`, `taxID`, `identifier`.

### T-019 — verification hardening
- `test_export_suites_run_in_isolation`: base-path suite acquires its own
  build lock, asserts against its own build and restores the default build.
- `test_content_guard_matches_registry`: every registered claim appears in the
  rendered content and no unregistered factual fragment is introduced by the
  fixture page.
- `test_content_guard_still_rejects_denylisted_terms`: the Sprint 0 denylist
  assertions remain.

### T-020 — closure
- `npm run check:export` reports 24 HTML files plus crawler files, exit 0.
- `npm test` and `npm run typecheck` exit 0.
- Book, README and deployment documentation mention `SITE_URL`, the new
  routes and the remaining client inputs.

## Accessibility gates
- Both new pages: one `h1`, one `main`, no heading level skipped.
- Project cards use a definition-style list so the entity/status relationship
  is readable without colour alone; status is text, never colour-only.
- Updates list uses `<time datetime>` only when a real record exists.
- Navigation active state remains `aria-current="page"`; no icon-only control
  is added.

## Export gates
- All 24 routes (12 per locale) exist as `index.html`.
- `sitemap.xml` and `robots.txt` exist at the export root.
- Base-path build: every internal URL, sitemap entry and canonical carries the
  prefix.
- Reference images under `public/logo/` remain excluded from the shipped
  export (checked by the export verifier's asset allowlist).

## Out of scope
- RSS/Atom feed, Open Graph image generation and search-console submission.
- Real project records and news items: client input, milestone M5.
- Browser-level visual checks (carried concern C-001 from Sprint 0).
