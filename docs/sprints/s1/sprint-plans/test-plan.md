Finalized - DO NOT EDIT

# Sprint 1 Test Plan

## Scope
Verify that the four client-supplied brand references are represented by
production-ready vector marks, that every identity surface renders the correct
mark, that icons and the manifest resolve under a base path, and that no
accessibility or editorial regression was introduced by the artwork.

## Layers
| Layer | Command | What it proves |
|-------|---------|----------------|
| Static asset contract | `vitest run tests/unit/brand.test.ts` | SVG files exist, parse, carry a viewBox, contain no `<image>`, and stay within a size budget |
| Component contract | `vitest run tests/unit/ui.test.tsx` | `Wordmark`/`EntityMark` expose the right accessible name or `aria-hidden`, and render the right mark |
| Surface integration | `vitest run tests/unit/home.test.tsx tests/unit/entities.test.tsx tests/unit/chrome.test.tsx` | Header, footer, cards and heroes each show the correct artwork |
| Metadata and export | `vitest run tests/unit/deployment.test.ts tests/e2e/static-export.test.ts` | Icons and manifest are declared, exist on disk, and survive a base-path build |
| Regression | `vitest run` | The whole suite including Sprint 0 contracts |

## Task-to-test mapping

### T-010 — group mark
- `test_group_svg_is_standalone_vector`: parse `public/brand/akok-group.svg`;
  assert a `viewBox`, no `<image>`, no `href` outside the document, and fewer
  than 60 kB.
- `test_wordmark_renders_group_mark_once`: render `Wordmark href="/en/"`; assert
  exactly one `svg[data-mark="group"]`, one link and one accessible name.
- `test_wordmark_light_tone_uses_light_tokens`: render with `tone="light"`;
  assert the wrapper carries the light tone class contract and no `text-ink-900`.
- `test_group_mark_is_decorative_when_text_present`: assert the inline SVG has
  `aria-hidden="true"` and no `role="img"` when the wordmark text is present.

### T-011 — entity marks
- `test_entity_svg_files_are_standalone_vector`: for each of the three files,
  assert `viewBox`, no `<image>`, and size under 60 kB.
- `test_entity_mark_selects_artwork_by_id`: render each id; assert the SVG's
  `data-mark` equals the id and that no other entity's `data-mark` is present.
- `test_entity_mark_is_aria_hidden`: assert every rendered entity mark has
  `aria-hidden="true"` and no accessible name.
- `test_entity_accents_match_sampled_palette`: assert the accent token for each
  entity equals the documented sampled value.
- `test_entity_marks_are_visually_distinct`: assert the three SVGs do not share
  an identical path set (guard against copy-paste artwork).

### T-012 — surface integration
- `test_header_shows_group_mark_and_single_link`: exactly one header link to the
  locale home, containing exactly one group mark.
- `test_footer_shows_light_group_lockup`: footer link contains the light tone
  class and one group mark.
- `test_entity_grid_marks_match_cards`: each card contains exactly one SVG whose
  `data-mark` matches the card's entity route.
- `test_entity_hero_has_one_mark_and_one_h1`: exactly one entity mark and one
  `h1` on each entity page.
- `test_about_page_lists_three_marks`: the about page shows the three entity
  marks next to their names.

### T-013 — icons and manifest
- `test_manifest_declares_required_fields`: parse
  `public/manifest.webmanifest`; assert the required keys and two icon entries.
- `test_document_head_references_icons_and_manifest`: inspect exported HTML for
  `rel="icon"`, `rel="apple-touch-icon"` and `rel="manifest"`.
- `test_icon_urls_resolve_in_base_path_export`: with
  `NEXT_PUBLIC_BASE_PATH=/akok`, assert every declared icon URL starts with
  `/akok/` and exists in `out/`.
- `test_check_export_covers_brand_assets`: `npm run check:export` exits 0 and
  reports the brand assets it verified.

### T-014 — documentation and reconciliation
- `test_no_test_asserts_placeholder_contract`: no test source contains the old
  "no `<img>`" wordmark assertion or an initials-tile expectation.
- `test_brand_document_lists_every_mark`: `docs/BRAND_ASSETS.md` names all four
  vector files and all four reference files.
- `test_book_records_artwork_state`: the Book of Intent mentions vector
  interpretations and the pending official masters.
- Full `npm test` and `npm run typecheck` must pass at the final commit.

## Accessibility gates
- Every decorative mark is `aria-hidden="true"`; every standalone mark exposed
  as content has one accessible name and no duplicated text.
- No mark introduces text below 4.5:1 contrast on its surface; marks that sit on
  dark chrome are drawn with light stops.
- Mark targets remain at least 40 × 40 CSS px inside the header link, which
  keeps the 44 px target contract satisfied by the link's padding.

## Export gates
- `npm run build` produces `out/` with all icons and the manifest present.
- `npm run check:export` passes for the default build and for
  `NEXT_PUBLIC_BASE_PATH=/akok`.
- The four reference JPEGs under `public/logo/` are not copied into `out/`;
  only the derived SVG and PNG assets ship.

## Out of scope
- Print proofing, trademark clearance, and comparison against official vector
  masters (client-owned, milestone M5).
- Visual regression snapshots: no browser baseline exists yet (carried concern
  C-001 from Sprint 0).
