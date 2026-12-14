# Sprint 0 Test Report

## Intent Verification
| Intent | Acceptance criterion | EARS / tests | Result | Intent evidence update |
|--------|----------------------|--------------|--------|------------------------|
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 1 — static export with no server | T-001 / `test_static_export_is_configured_without_an_image_optimizer`, `test_build_produces_static_export`, `test_export_has_no_image_optimizer_urls` | pass | This report linked as Test evidence |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 2 — both locales, matching `lang`, switcher preserves page | T-002, T-004 / `test_localized_path_prefixes_locale`, `test_locale_switcher_preserves_path`, `test_static_site_serves_all_routes`, `test_language_switch_round_trip` | pass | This report linked as Test evidence |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 3 — dictionary key parity | T-002 / `test_dictionaries_have_identical_key_sets`, `test_dictionaries_have_no_empty_translations` | pass | This report linked as Test evidence |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 4 — single-source tokens | T-003 / `test_button_defaults_to_button_type_and_token_classes`, `test_button_renders_anchor_when_href_present` | pass | This report linked as Test evidence |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 5 — 44px targets, visible focus, keyboard menu | T-003, T-004 / `test_mobile_menu_toggle_reflects_state`, `test_mobile_menu_closes_on_escape`, `test_skip_link_precedes_header` | pass (focus appearance deferred, C-001) | This report linked as Test evidence |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 1 — homepage sections | T-005 / `test_home_renders_all_required_sections` (en, fr) | pass | This report linked as Test evidence |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 2 — each entity reachable in both locales | T-005, T-006 / `test_entity_grid_links_every_entity`, `test_each_entity_page_has_single_h1_named_for_entity`, `test_export_contains_entity_pages` | pass | This report linked as Test evidence |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 3 — pending facts labelled | T-006 / `test_about_page_marks_pending_facts` | pass | This report linked as Test evidence |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 4 — no invented corporate facts | T-005, T-006 / `test_content_has_no_invented_corporate_facts`, `test_wordmark_is_typographic_and_names_the_group` | pass (denylist limit, C-004) | This report linked as Test evidence |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 5 — one `h1`, landmarks | T-005 / `test_home_has_single_h1_and_main`, `test_static_site_serves_all_routes` | pass | This report linked as Test evidence |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 1 — six routed categories | T-007 / `test_contact_lists_six_routed_categories` | pass | This report linked as Test evidence |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 2 — validation rules | T-007 / `test_contact_rejects_empty_submission`, `test_contact_rejects_malformed_email` | pass | This report linked as Test evidence |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 3 — inline localized errors and focus | T-007 / `test_contact_focuses_first_invalid_field` | pass | This report linked as Test evidence |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 4 — endpoint or mail draft | T-007 / `test_mailto_fallback_targets_entity`, `test_endpoint_delivery_posts_json`, `test_endpoint_failure_retains_input`, `test_category_selects_recipient_and_submission_route` | pass (C-003) | This report linked as Test evidence |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 5 — live-region outcomes | T-007 / `test_endpoint_delivery_posts_json` (`role="status"`), `test_mailto_fallback_targets_entity` | pass | This report linked as Test evidence |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 6 — no committed secrets | T-007 / `test_env_example_documents_endpoint_only`, `test_workflow_needs_no_repository_secrets` | pass | This report linked as Test evidence |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 1 — four pages built | T-008 / `test_export_contains_legal_pages`, `test_legal_pages_use_shared_layout` | pass | This report linked as Test evidence |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 2 — footer links on every page | T-008 / `test_footer_links_legal_pages`, `test_export_internal_links_resolve` | pass | This report linked as Test evidence |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 3 — privacy describes data handling | T-008 / `test_privacy_describes_data_handling` | pass | This report linked as Test evidence |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 4 — pending legal facts, no invented values | T-008 / `test_legal_marks_unconfirmed_details` | pass | This report linked as Test evidence |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 5 — shared layout | T-008 / `test_legal_pages_use_shared_layout` | pass | This report linked as Test evidence |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 1 — base-path-aware export | T-009 / `test_base_path_build_prefixes_internal_links`, `test_base_path_export_internal_links_resolve`, `test_default_build_has_no_duplicated_prefix`, `test_with_base_path_normalizes_slashes` | pass | This report linked as Test evidence |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 2 — Pages workflow | T-009 / `test_pages_workflow_declares_required_contract`, `test_build_uses_configure_pages_base_path` | pass | This report linked as Test evidence |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 3 — `.nojekyll` in the export | T-009 / `test_export_contains_nojekyll` | pass | This report linked as Test evidence |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 4 — deployment documentation | T-009 / `test_deployment_docs_cover_required_steps` | pass | This report linked as Test evidence |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 5 — no repository secrets | T-009 / `test_workflow_needs_no_repository_secrets` | pass | This report linked as Test evidence |

## Summary
- Unit tests: 54 passed / 0 failed / 54 total
- Integration tests: 4 passed / 0 failed / 4 total
- E2E tests: 13 passed / 0 failed / 13 total
- CI status: not-configured (local-only repository; workflow present, never executed on a host)

## CI Confirmation
- **Head SHA:** `3f0bea36433ee6c30940f0395770ebea808c4cbb`
- **CI run:** CI not configured — local confirmations only. No `origin` remote exists, so the Pages workflow has not run.
- **Conclusion:** local success across all three suites
- **Confirmations:**
  - `npm run typecheck` → exit 0, no diagnostics
  - `npm test` → 71 tests passed (11 files), exit 0
  - `npx vitest run tests/unit` → 54 passed
  - `npx vitest run tests/integration` → 4 passed
  - `npx vitest run tests/e2e` → 13 passed, including root and `/akok` exports
  - `npm run build && npm run check:export` → `check-export: OK — 20 HTML files, root-relative`

## Failures
None. Two failures were found and fixed during the phase rather than shipped:

1. `test_language_switch_round_trip` originally found no `hreflang` attribute
   because React emits `hrefLang` with a capital `L` in its markup; the matcher
   is now case-insensitive.
2. `test_base_path_build_prefixes_internal_links` exposed metadata
   `alternate` links that bypassed `basePath`; the locale layout now applies
   `withBasePath` to them.

## Technical Debt Identified
- [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) —
  browser-level contrast and focus-visible verification remains for milestone
  M5; the current suite proves structure and target size only (C-001).
- [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) — the export
  suite rebuilds inside the test run and mutates `out/`; sequential execution is
  an unstated dependency (C-002). Consider a fixture directory when a second
  suite needs to read the export.
- [INT-0002](../../../intents/INT-0002-group-identity-experience.md) — official
  logo artwork and photography are absent, so the site ships typographic marks
  and no imagery; this is a client-input dependency, not an implementation gap.

## Coverage Observations
- Every sprint EARS clause maps to at least one executed test; the traceability
  table above is the reverse index.
- The export suite proves link integrity across 20 generated documents and both
  base-path modes, which is the failure mode most likely to reach a visitor on
  GitHub Pages.
- French copy is exercised structurally (parity, empty-string checks, page
  rendering and served navigation) but not proofread: translation quality is a
  client-review item, not a code property.
- No test asserts that a *novel* invented fact is absent; the denylist lowers
  risk and the approval workflow is the real control (C-004).

## Post-close verification (2026-12-14)

A browser pass on the built export found two accessibility defects that the
structural suite could not see. Both were fixed in the commit
`a11y: fix small-text contrast and wordmark accessible name`, after Sprint 0
closed:

- **Small-text contrast:** `--color-brass-600` measured 3.70:1 on `paper-50`
  and 3.46:1 on `paper-100` for 12px text. The token is now `#7f602a`
  (5.6:1 on `paper-50`), and low-opacity `paper-200` text on the dark footer and
  initiative cards was raised above 4.5:1.
- **Label/name mismatch:** the wordmark link carried `aria-label="AKOK GROUP"`
  while displaying an additional "Group" subtitle. The redundant `aria-label`
  was removed so the accessible name comes from the visible text.

Lighthouse on `/en/`, `/fr/`, `/en/contact/` and `/fr/foundation/` after the
fix reports **accessibility 100, best practices 100, SEO 100** with no failing
audits. This closes C-001's contrast/focus concern for the audited pages; a
manual keyboard pass remains part of the client-review milestone.
