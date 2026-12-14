# Sprint 0 — Unit Test Results

- **Head SHA:** `3f0bea36433ee6c30940f0395770ebea808c4cbb`
- **Command:** `npm run test:unit`
- **Environment:** Vitest 5.1.2, jsdom, Testing Library
- **Result:** 54 passed / 0 failed / 54 total

| Task | Test | Intent | Result |
| --- | --- | --- | --- |
| T-001 | `test_static_export_is_configured_without_an_image_optimizer` | INT-0001 AC1 | pass |
| T-002 | `test_dictionaries_have_identical_key_sets` | INT-0001 AC3 | pass |
| T-002 | `test_dictionaries_have_no_empty_translations` | INT-0001 AC3 | pass |
| T-002 | `test_is_locale_accepts_only_supported_values` | INT-0001 AC2 | pass |
| T-002 | `test_localized_path_prefixes_locale` | INT-0001 AC2 | pass |
| T-002 | `test_strip_locale_returns_route` | INT-0001 AC2 | pass |
| T-002 | `test_alternate_locale` | INT-0001 AC2 | pass |
| T-002 | `test_with_base_path_normalizes_slashes` | INT-0005 AC1 | pass |
| T-003 | `test_button_renders_anchor_when_href_present` | INT-0001 AC4 | pass |
| T-003 | `test_button_defaults_to_button_type_and_token_classes` | INT-0001 AC4 | pass |
| T-003 | `test_section_heading_level_controls_tag` | INT-0002 AC5 | pass |
| T-003 | `test_wordmark_is_typographic_and_names_the_group` | INT-0002 AC4 | pass |
| T-003 | `test_entity_mark_exposes_no_image` | INT-0002 AC4 | pass |
| T-004 | `test_locale_switcher_preserves_path` | INT-0001 AC2 | pass |
| T-004 | `test_mobile_menu_toggle_reflects_state` | INT-0001 AC5 | pass |
| T-004 | `test_mobile_menu_closes_on_escape` | INT-0001 AC2, AC5 | pass |
| T-004 | `test_skip_link_precedes_header` | INT-0002 AC5 | pass |
| T-005 | `test_home_has_single_h1_and_main` (en, fr) | INT-0002 AC5 | pass ×2 |
| T-005 | `test_home_renders_all_required_sections` (en, fr) | INT-0002 AC1 | pass ×2 |
| T-005 | `test_entity_grid_links_every_entity` (en, fr) | INT-0002 AC2 | pass ×2 |
| T-005 | `test_home_marks_projects_as_proposals` (en, fr) | INT-0002 AC4 | pass ×2 |
| T-006 | `test_each_entity_page_has_single_h1_named_for_entity` (×3 entities ×2 locales) | INT-0002 AC2, AC5 | pass ×6 |
| T-006 | `test_entity_services_are_localized` | INT-0002 AC2 | pass |
| T-006 | `test_about_page_marks_pending_facts` (en, fr) | INT-0002 AC3 | pass ×2 |
| T-006 | `test_content_has_no_invented_corporate_facts` | INT-0002 AC4 | pass |
| T-007 | `test_contact_rejects_empty_submission` | INT-0003 AC2, AC3 | pass |
| T-007 | `test_contact_focuses_first_invalid_field` | INT-0003 AC3 | pass |
| T-007 | `test_contact_rejects_malformed_email` | INT-0003 AC2 | pass |
| T-007 | `test_mailto_fallback_targets_entity` | INT-0003 AC1, AC4, AC5 | pass |
| T-007 | `test_endpoint_delivery_posts_json` | INT-0003 AC4 | pass |
| T-007 | `test_endpoint_failure_retains_input` | INT-0003 AC4, AC5 | pass |
| T-007 | `test_contact_lists_six_routed_categories` | INT-0003 AC1 | pass |
| T-007 | `test_env_example_documents_endpoint_only` | INT-0003 AC6 | pass |
| T-008 | `test_footer_links_legal_pages` (en, fr) | INT-0004 AC2 | pass ×2 |
| T-008 | `test_privacy_describes_data_handling` | INT-0004 AC3 | pass |
| T-008 | `test_legal_marks_unconfirmed_details` | INT-0004 AC4 | pass |
| T-008 | `test_legal_pages_use_shared_layout` (en, fr) | INT-0004 AC1, AC5 | pass ×2 |
| T-009 | `test_pages_workflow_declares_required_contract` | INT-0005 AC2 | pass |
| T-009 | `test_workflow_needs_no_repository_secrets` | INT-0005 AC5 | pass |
| T-009 | `test_build_uses_configure_pages_base_path` | INT-0005 AC1, AC2 | pass |
| T-009 | `test_workflow_needs_no_repository_secrets` | INT-0005 AC5 | pass |
| T-009 | `test_deployment_docs_cover_required_steps` | INT-0005 AC4 | pass |

## Notes
- `tests/unit/deployment.test.ts` reads the workflow and deployment document as
  files, so the security and documentation contract is checked by the suite
  rather than by review alone. `.nojekyll` itself is asserted in the export
  suite (`test_export_contains_nojekyll`), where the built artefact exists.
- No unit test calls the network. The contact endpoint is an injected `fetch`
  stub; the mail path is an injected opener that receives the generated URL.
- The French and English dictionary parity test compares recursive key sets, so
  a key added to one locale without the other fails twice: at `tsc` and here.
