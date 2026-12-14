Finalized - DO NOT EDIT

# Sprint 5 Test Plan

## Scope
Prove the artwork derivatives exist, are small and are the ones the UI uses;
prove the motion layer is invisible without JavaScript and inert under reduced
motion; prove the audit matches the repository.

## Layers
| Layer | Command | What it proves |
|-------|---------|----------------|
| Asset contract | `vitest run tests/unit/brand-assets.test.ts` | Files exist, sizes, dimensions, naming, source/derivative separation |
| Component contract | `vitest run tests/unit/ui.test.tsx` | `ArtworkMark` dimensions, alt/aria-hidden, base path |
| Surface contract | `vitest run tests/unit/home.test.tsx tests/unit/entities.test.tsx` | Right mark per entity, sécurité exception, one `h1` |
| Motion | `vitest run tests/unit/motion.test.tsx` | No-JS default, observer lifecycle, unavailable-observer fallback, reduced-motion CSS |
| Export | `npm run check:export` | `out/brand/` present, `out/logo/` absent |
| Live | `npm run check:live` | Deployed site still passes |
| Regression | `vitest run` | Sprints 0–4 intact |

## Task-to-test mapping

### T-030 — derivatives
- `test_brand_derivative_files_exist_and_are_small`: each declared file exists
  and is < 40 kB.
- `test_brand_derivative_dimensions_match_their_names`: the `-128` / `-192`
  suffix matches the decoded width.
- `test_brand_sources_stay_in_public_logo`.
- `test_export_check_keeps_the_source_derivative_boundary`: `postbuild` prunes
  `logo/` and not `brand/`; `check-export` fails if a `.svg` or `.jpg` from
  `public/logo` reaches `out/`.

### T-031 — integration
- `test_header_shows_the_group_emblem_once`.
- `test_entity_cards_use_supplied_marks_where_available`: immobilier and
  foundation render `img`; sécurité does not.
- `test_artwork_is_hidden_from_assistive_technology_when_text_names_it`.
- `test_artwork_mark_sets_intrinsic_dimensions`.

### T-032 — motion
- `test_reveal_renders_children_without_hidden_state_by_default`: server render
  has no `data-reveal` and no inline opacity.
- `test_reveal_pending_then_visible_on_intersection`: with a fake observer, the
  element becomes `pending`, then `visible` on the first callback.
- `test_reveal_falls_back_when_observer_is_unavailable`.
- `test_reveal_keeps_a_failsafe_timer`: with `vi.useFakeTimers`, 1.2 s reveals.
- `test_css_disables_motion_under_reduced_motion`: `globals.css` contains a
  `prefers-reduced-motion` block that targets `[data-reveal]` and `.hero-rise`.
- `test_hero_entrance_is_staggered_and_bounded`: at most four animated elements,
  delays ≤ 400 ms.

### T-033 — audit
- `test_feature_status_table_percentages_are_consistent`: the stated percentage
  equals delivered / total from the table.
- `test_every_vision_feature_row_has_a_status`.
- `test_brand_document_names_all_four_sources`.

## Browser re-check (manual, recorded)
- 1215 px: header mark renders sharp, no layout shift (CLS contribution 0).
- JavaScript disabled: every section visible.
- `prefers-reduced-motion` emulated: no transition on reveal.
- Lighthouse performance and accessibility re-recorded.

## Out of scope
- Animated illustrations, parallax, counters and page transitions.
- A vector master for the sécurité mark.
