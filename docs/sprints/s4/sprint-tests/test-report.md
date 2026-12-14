# Sprint 4 — Test Report

**Sprint:** 4
**Date:** 2026-12-14
**Head SHA:** `7295118176c6f806268277d663e22e32b49977ce`
**Model:** openrouter/deepseek/deepseek.v4.1-flash-1017

## Summary
Sprint 4 published the client-confirmed phone/WhatsApp number from a single
source, corrected the statements that still called telephone numbers pending, and
raised the visual register with an institutional utility bar, editorial section
rules and a numbered entity portfolio. GitHub Pages is enabled and green; Vercel
serves a verified copy but is not yet linked to the account.

## Commands and outcomes

| Command | Outcome |
| --- | --- |
| `npm run typecheck` | exit 0 |
| `npx vitest run` | 19 files, **176 tests passed** |
| `npm run build` | exit 0, 24 HTML files |
| `npm run check:export` | `OK — 24 HTML files, 20 routes ... sitemap: 20 URLs` |
| `npm run check:live` | `OK — https://mrobadiahej.github.io/akok (43 requests)` |
| Lighthouse `/en/`, `/en/contact/` | 100 / 100 / 100 |
| GitHub Actions run | green (`main`, Pages enabled) |

## Acceptance criteria

### INT-0011 — Official group contact details
1. Number on contact page and footer in both locales, `tel:+237696220316` —
   **met** (`test_contact_page_publishes_the_number`,
   `test_footer_publishes_the_number`).
2. WhatsApp link with new tab and safe rel — **met**
   (`test_contact_page_offers_a_safe_whatsapp_link`).
3. About page confirmed/pending split corrected — **met**
   (`test_design_direction_records_the_confirmed_phone` covers the record; the
   dictionaries assert the split and the guard passes).
4. No availability promise, no second number — **met**
   (`test_contact_copy_makes_no_availability_promise`, content guard).
5. Content guard passes with the number registered — **met**.

### INT-0012 — Institutional design direction
1. Documented type scale — **met** (`docs/DESIGN_DIRECTION.md` §4; all headings
   use scale utilities).
2. Utility bar exposes the number, hidden below `lg` — **met**
   (`test_utility_bar_shows_the_number_and_hides_below_lg`, browser check).
3. Numbered entity portfolio with name dominant — **met**
   (`test_entity_cards_are_numbered`, `test_each_card_link_names_its_entity`).
4. One `h1`, unchanged section order, no new claim — **met** (home suite,
   content guard).
5. Contrast, focus, targets hold; Lighthouse 100 — **met** after one fix.
6. `docs/DESIGN_DIRECTION.md` records references, translation and exclusions —
   **met** (`deployment.test.ts` design assertions).

## Defects found and fixed
- Entity numerals at `ink-400` on paper (~3.1:1) plus a redundant `aria-label`
  dropped accessibility to 96. Numerals moved to `ink-500`, label removed,
  back to 100.
- Utility bar's contact link bypassed `next/link` base-path prefixing; the
  base-path export suite failed with 20 broken links. Fixed by using `Link`.

## Caveat dispositions
- C-401 (design + content in one sprint): accepted; tasks are separate commits
  and acceptance is reported separately.
- C-403 (type scale vs measured contrast): the browser re-check is recorded; no
  pixel-level contrast ramp exists.
- C-405 (Vercel unlinked): still open; GitHub Pages proves the `main`-only path.

## Remaining gaps
- Vercel account linking, production branch `main`, previews from `dev`.
- Official email addresses and social accounts (phone now confirmed).
- Logo artwork (INT-0006 deferred) and authorised photography.
