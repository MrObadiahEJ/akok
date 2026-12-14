Finalized - DO NOT EDIT

# Sprint 4 Test Plan

## Scope
Prove the confirmed number is published from one source, the pending statements
are corrected, the design change keeps accessibility and semantics, and the
export plus the deployed site still pass.

## Layers
| Layer | Command | What it proves |
|-------|---------|----------------|
| Contact contracts | `vitest run tests/unit/contact-form.test.tsx tests/unit/chrome.test.tsx` | `tel:` and `wa.me` links, footer and utility bar presence, no response-time promise |
| Content guard | `vitest run tests/unit/content-guard.test.ts` | The number is registered; no other number or entity name appears |
| Design contracts | `vitest run tests/unit/home.test.tsx tests/unit/entities.test.tsx` | Numbered cards, one `h1`, accent wiring, no new copy |
| Export | `npm run check:export` | 20 routes, sitemap, robots, links |
| Deployed | `npm run check:live` | The live Pages site matches the export |
| Regression | `vitest run` | Nothing from sprints 0–3 broke |

## Task-to-test mapping

### T-025 — phone and WhatsApp
- `test_group_phone_is_published_in_footer_and_contact`: both surfaces show the
  display form and a `tel:` link with the dial form.
- `test_whatsapp_link_targets_the_group_number`: href is
  `https://wa.me/237696220316`, new tab, safe rel.
- `test_phone_display_is_derived_from_dial`: formatting helper returns the
  spaced display for the stored dial value.
- `test_contact_copy_makes_no_availability_promise`: the contact corpus contains
  no "24/7", "within", "business hours" or "immediately".

### T-026 — confirmed and pending lists
- `test_about_confirmed_lists_the_public_number`.
- `test_about_pending_no_longer_lists_telephones` and still lists email/social.
- `test_book_open_questions_drop_the_phone_gap`.

### T-027 — type scale and utility bar
- `test_utility_bar_shows_the_number_and_hides_below_lg`: element exists with
  `hidden lg:flex`, number text and contact link.
- `test_skip_link_is_still_first_focusable`: the utility bar renders after the
  skip link in DOM order.
- `test_headings_use_the_shared_scale`: no component declares `text-[` heading
  sizes.

### T-028 — entity portfolio
- `test_entity_cards_are_numbered`: `01`, `02`, `03` present and `aria-hidden`.
- `test_entity_card_name_is_dominant`: the name is the card's heading and the
  accessible name of its link.
- `test_homepage_keeps_one_h1_and_section_order`: unchanged.

## Browser re-check (manual, recorded)
- 1215 px and 390 px: no horizontal overflow; utility bar hidden on mobile.
- Focus ring: `2px solid rgb(127, 96, 42)` on the skip link.
- Lighthouse: homepage and one entity page remain at 100 accessibility.

## Out of scope
- Photography, logo artwork and entity-level identity (INT-0006 deferred).
- Vercel account linking and production domain.
- Screen-reader and zoom passes (successor to C-001).
