Finalized - DO NOT EDIT

# Sprint 0 Test Plan

## Intent Traceability
| Intent | Acceptance criterion | Build task / EARS clause | Verification |
|--------|----------------------|--------------------------|--------------|
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 1 — static export needs no server | T-001 / WHEN build runs THEN export exits 0 and `out/en/index.html` exists | `test_build_produces_static_export` |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 1 — no image optimizer | T-001 / WHEN export inspected THEN no `/_next/image` reference | `test_export_has_no_image_optimizer_urls` |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 2 — both locales and switcher | T-002, T-004 / WHEN switcher on `/fr/securite` THEN EN target `/en/securite` | `test_locale_switcher_preserves_path`, `test_export_contains_both_locale_trees` |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 3 — key parity | T-002 / WHEN dictionaries compared THEN zero missing keys | `test_dictionaries_have_identical_key_sets` |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 4 — single-source tokens | T-003 / WHEN primitives render THEN they use token classes | `test_button_uses_token_classes` |
| [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) | 5 — control size and focus | T-003, T-004 / WHEN toggle renders THEN accessible name and 44px min height | `test_mobile_toggle_meets_target_size` |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 1 — homepage sections | T-005 / WHEN homepage renders THEN positioning, entity cards, approach, partnership, contact | `test_home_renders_all_required_sections` |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 2 — entity routes | T-005, T-006 / WHEN entity grid renders THEN three locale-prefixed links | `test_entity_grid_links_every_entity`, `test_export_contains_entity_pages` |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 3 — pending facts labelled | T-006 / WHEN about page renders THEN unconfirmed details use the pending marker | `test_about_page_marks_pending_facts` |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 4 — no invented facts | T-005, T-006 / WHEN copy scanned THEN no registration, address, director or certification claim | `test_content_has_no_invented_corporate_facts` |
| [INT-0002](../../../intents/INT-0002-group-identity-experience.md) | 5 — semantics and one H1 | T-005 / WHEN homepage renders THEN exactly one H1 and one main | `test_home_has_single_h1_and_main` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 1 — six categories | T-007 / WHEN contact page renders THEN six categories mapped to recipients | `test_contact_lists_six_routed_categories` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 2 — validation | T-007 / WHEN submitted empty THEN four localized errors and no delivery | `test_contact_rejects_empty_submission` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 3 — field errors and focus | T-007 / WHEN invalid THEN focus moves to first invalid field and errors are described | `test_contact_focuses_first_invalid_field` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 4 — endpoint or mailto | T-007 / WHEN endpoint unset THEN mailto for entity mailbox; WHEN endpoint set THEN JSON POST | `test_mailto_fallback_targets_entity`, `test_endpoint_delivery_posts_json` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 4 — failed delivery keeps input | T-007 / WHEN endpoint returns 500 THEN failure shown and values retained | `test_endpoint_failure_retains_input` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 5 — live-region outcomes | T-007 / WHEN delivery succeeds THEN localized confirmation in live region | `test_success_announced_in_live_region` |
| [INT-0003](../../../intents/INT-0003-contact-pathways.md) | 6 — no secrets | T-007 / WHEN repo scanned THEN `.env.example` carries only the empty endpoint key | `test_env_example_documents_endpoint_only` |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 1 — four pages built | T-008 / WHEN export built THEN privacy and legal HTML exist in both locales | `test_export_contains_legal_pages` |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 2 — footer links | T-008 / WHEN footer renders THEN locale-correct privacy and legal links | `test_footer_links_legal_pages` |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 3 — privacy content | T-008 / WHEN privacy copy scanned THEN fields, no analytics, deletion route named | `test_privacy_describes_data_handling` |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 4 — pending legal facts | T-008 / WHEN legal copy scanned THEN pending marker present and no registration values | `test_legal_marks_unconfirmed_details` |
| [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) | 5 — shared layout | T-008 / WHEN legal pages render THEN one H1 and shared prose primitives | `test_legal_pages_use_shared_layout` |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 1 — base path | T-009 / WHEN built with `/akok` THEN internal hrefs start with `/akok/` | `test_base_path_build_prefixes_internal_links`, `test_default_build_has_no_duplicated_prefix` |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 2 — workflow | T-009 / WHEN YAML parsed THEN Pages permissions, concurrency and deploy action present | `test_pages_workflow_declares_required_contract` |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 3 — `.nojekyll` | T-009 / WHEN export listed THEN `.nojekyll` exists | `test_export_contains_nojekyll` |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 4 — deployment docs | T-009 / WHEN DEPLOYMENT.md read THEN repo, Pages, base path, domain and local-only profile documented | `test_deployment_docs_cover_required_steps` |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 5 — no secrets | T-009 / WHEN workflow parsed THEN no `secrets.*` other than the automatic token | `test_workflow_needs_no_repository_secrets` |
| [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) | 1 — no broken internal links | T-009 / WHEN every HTML file crawled THEN internal links resolve inside `out/` | `test_export_internal_links_resolve` |

## Unit Tests
### T-001 unit tests
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- `test_default_build_has_no_duplicated_prefix`: build output HTML at `out/en/index.html` links to `/en/...`, never `/en/en/` or `//en`.
- `test_export_has_no_image_optimizer_urls`: no generated HTML contains `/_next/image`.
- Stubs: none; asserts the real exported files.

### T-002 unit tests
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- `test_dictionaries_have_identical_key_sets`: recursive key comparison → empty symmetric difference.
- `test_is_locale_accepts_only_supported_values`: `en`, `fr` true; `de`, `undefined`, `''` false.
- `test_localized_path_prefixes_locale`: `/securite` → `/en/securite` and `/fr/securite`.
- `test_with_base_path_normalizes_slashes`: `/akok` + `/en/` → `/akok/en/`; empty base leaves `/en/`.
- Stubs: none.

### T-003 unit tests
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- `test_button_renders_anchor_when_href_present`: `href="/en/contact"` → one `<a>`, no `<button>`.
- `test_button_defaults_to_button_type`: no `type` prop → `type="button"`.
- `test_button_uses_token_classes`: class attribute contains the shared token utility set.
- `test_section_heading_level_controls_tag`: `level={2}` → one `<h2>`, zero `<h1>`.
- `test_wordmark_has_no_image_and_names_entity`: no `<img>`; text contains the entity name.
- Stubs: none.

### T-004 unit tests
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- `test_locale_switcher_preserves_path`: `/fr/securite` → EN `/en/securite`, FR `/fr/securite`.
- `test_mobile_menu_toggle_reflects_state`: closed → `aria-expanded="false"` and no panel in tree.
- `test_mobile_menu_closes_on_escape`: Escape → panel removed and focus on toggle.
- `test_mobile_toggle_meets_target_size`: toggle class carries the 44px minimum token.
- `test_skip_link_precedes_header`: DOM order has the `#main` skip link before `<header>`.
- Stubs: none.

### T-005 unit tests
- **Intent:** [INT-0002](../../../intents/INT-0002-group-identity-experience.md)
- `test_home_renders_all_required_sections`: positioning, three entity cards, approach, updates state, partnership, contact band present in both locales.
- `test_home_has_single_h1_and_main`: exactly one `<h1>` and one `<main>`.
- `test_entity_grid_links_every_entity`: hrefs `/en|fr/immobilier`, `/securite`, `/foundation`.
- `test_home_marks_projects_as_proposals`: rendered copy includes the proposal notice for the housing and prison-agriculture initiatives.
- Stubs: none.

### T-006 unit tests
- **Intent:** [INT-0002](../../../intents/INT-0002-group-identity-experience.md)
- `test_each_entity_page_has_single_h1_named_for_entity`: three renders → one `<h1>` each with the entity name.
- `test_entity_services_are_localized`: every service entry has non-empty `en` and `fr` text; count > 0.
- `test_about_page_marks_pending_facts`: pending marker rendered for unconfirmed corporate details.
- `test_content_has_no_invented_corporate_facts`: scan of all dictionaries and content modules finds no `RCCM`, `NIU`, `S.A.`, street-address pattern, or `ISO` claim.
- Stubs: none.

### T-007 unit tests
- **Intent:** [INT-0003](../../../intents/INT-0003-contact-pathways.md)
- `test_contact_lists_six_routed_categories`: six options, each with a recipient entity id.
- `test_contact_rejects_empty_submission`: four inline errors, `deliver` stub not called.
- `test_contact_focuses_first_invalid_field`: active element is the name input after empty submit.
- `test_contact_rejects_malformed_email`: `not-an-email` → email error, blocked.
- `test_mailto_fallback_targets_entity`: unset endpoint → `mailto:` to the category's mailbox, encoded subject/body.
- `test_endpoint_delivery_posts_json`: fake `fetch` receives URL, POST, `content-type: application/json`, six fields; success message shown.
- `test_endpoint_failure_retains_input`: fake `fetch` resolves 500 → failure live-region text, name/email/message values unchanged.
- `test_success_announced_in_live_region`: success node has `role="status"`.
- `test_env_example_documents_endpoint_only`: `.env.example` contains `NEXT_PUBLIC_CONTACT_ENDPOINT=` and no other assigned key.
- Stubs: injected `fetch`; deterministic locale `en` unless the test targets FR copy.

### T-008 unit tests
- **Intent:** [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md)
- `test_footer_links_legal_pages`: footer hrefs `/en/privacy`, `/en/legal` (and FR equivalents).
- `test_privacy_describes_data_handling`: copy names name, email, message, consent; states no analytics by default; names the deletion request route.
- `test_legal_marks_unconfirmed_details`: pending marker present; no registration-value pattern.
- `test_legal_pages_use_shared_layout`: one `<h1>` per page and prose wrapper class present.
- Stubs: none.

### T-009 unit tests
- **Intent:** [INT-0005](../../../intents/INT-0005-github-pages-delivery.md)
- `test_pages_workflow_declares_required_contract`: YAML contains `pages: write`, `id-token: write`, `concurrency:`, `actions/deploy-pages`.
- `test_workflow_needs_no_repository_secrets`: no `secrets.` reference other than `secrets.GITHUB_TOKEN`.
- `test_export_contains_nojekyll`: `out/.nojekyll` exists after build.
- `test_deployment_docs_cover_required_steps`: DEPLOYMENT.md mentions Pages source, `NEXT_PUBLIC_BASE_PATH`, custom domain, `local-only` profile.
- Stubs: none.

## Integration Tests
### Bilingual application shell integration
- **Intents:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md), [INT-0002](../../../intents/INT-0002-group-identity-experience.md)
- `test_locale_layout_wraps_page_with_chrome`: render `[locale]` layout + homepage for `en` and `fr` → `<html lang>` matches, header nav labels are localized, footer entity links localized.
- `test_unknown_locale_is_not_found`: `generateStaticParams` yields exactly `en` and `fr`; an unknown slug is rejected by the layout guard.

### Contact delivery integration
- **Intent:** [INT-0003](../../../intents/INT-0003-contact-pathways.md)
- `test_category_selects_recipient_and_submission_route`: choosing "security" then valid submit → delivery payload `category: "security"` and `to: securite`; choosing "foundation-partnership" → foundation recipient.

### Export integration
- **Intents:** [INT-0005](../../../intents/INT-0005-github-pages-delivery.md)
- `test_base_path_build_prefixes_internal_links`: export built with `NEXT_PUBLIC_BASE_PATH=/akok` → `out` HTML internal hrefs and asset URLs all start with `/akok/`.
- `test_export_internal_links_resolve`: crawl every `out/**/*.html`, strip base path and fragment, assert the target file exists.
- `test_export_contains_both_locale_trees`: `out/en/index.html` and `out/fr/index.html` exist.
- `test_export_contains_entity_pages`: six entity HTML files exist.
- `test_export_contains_legal_pages`: four legal/privacy HTML files exist.
- `test_build_produces_static_export`: `npm run build` exits 0 and `out/en/index.html` is non-empty.

## End-to-End Tests
- **Status:** possible
- `test_static_site_serves_all_routes`: serve `out/` over HTTP on an ephemeral port; GET `/en/`, `/fr/`, `/en/immobilier/`, `/fr/foundation/`, `/en/contact/`, `/fr/legal/` → 200, correct `lang`, one `<h1>`, and localized navigation text. Pass when every response matches; fail with the first mismatched route.
- `test_language_switch_round_trip`: from `/en/securite/` extract the FR switcher href, GET it, assert it is `/fr/securite/` and its EN switcher href returns to `/en/securite/`.
- Unlocked by: none; no browser dependency is required because the export is fully static and all behaviour under test is expressed in markup and links.
