# Quality review — browser pass

**Date:** 2026-12-14
**Build:** static export from `dev` (sprint 3 working tree)
**Tooling:** Chromium inside the OpenCode desktop app (accessibility snapshots,
DOM measurements, full-page screenshots, Lighthouse), served by
`npm run build && npm run preview` at `http://localhost:4173`.

This record closes the browser/visual half of the Sprint 0 caveat C-001. It is
not a WCAG conformance audit and does not claim to be one; §5 lists what it did
not measure.

## 1. Routes and viewports

| Route | Desktop (1215 px) | Phone (390 × 780) |
| --- | --- | --- |
| `/en/` | screenshot, Lighthouse, DOM measurements | screenshot |
| `/fr/` | Lighthouse | — |
| `/en/projects/` | screenshot, Lighthouse | screenshot |
| `/en/contact/` | Lighthouse | screenshot |
| `/en/immobilier/` | Lighthouse | — |
| `/fr/news/` | screenshot, Lighthouse | — |

Phone widths were rendered through 390 px frames so the site's own media queries
applied; the frames load the same served export.

## 2. Automated scores

Lighthouse (desktop emulation off, no performance benchmark):

| Route | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| `/en/` | 100 | 100 | 100 |
| `/en/projects/` | 100 | 100 | 100 |
| `/en/contact/` | 100 | 100 | 100 |
| `/en/immobilier/` | 100 | 100 | 100 |
| `/fr/news/` | 100 | 100 | 100 |

The score is an input, not a conclusion: Lighthouse checks a subset of WCAG.

## 3. Measured behaviour

| Check | Measurement | Verdict |
| --- | --- | --- |
| Horizontal overflow at 1215 px | `documentElement.scrollWidth` 1215 = `clientWidth` 1215 | pass |
| Focus ring, first focusable (skip link) | `outline: 2px solid rgb(127, 96, 42)` | pass |
| Focus ring, second focusable (wordmark) | same token, offset 3 px | pass |
| Keyboard order | skip link → wordmark → primary nav → locale switch → menu | pass |
| Mobile header at 390 px | wordmark, locale switch and menu fit on one row | pass |
| Mobile hero / cards / form | single column, no clipped text or controls | pass |
| `prefers-reduced-motion` | declared in `globals.css`: transitions reduced to 0.01 ms | implemented (not separately emulated) |
| Footer mailbox at 1215 px (before) | 145 px box, 2 lines, broke inside the domain | **defect** |
| Footer mailbox at 1215 px (after) | 184 px box, 1 line, no mid-word break | fixed |

## 4. Defect fixed

`Footer.tsx` gave the contact column 2 of 12 columns and the mailbox
`break-all`, so `contact@akokgroup.example` split as `…group.ex` / `ample` at
desktop widths. The grid is now 3 / 2 / 2 / 2 / 3 and the link uses
`break-words`. The class contract is asserted in
`tests/unit/chrome.test.tsx` (`test_footer_grid_columns_are_three_two_two_two_three`,
`test_footer_mail_link_wraps_at_word_boundaries`).

## 5. Not measured

- Screen-reader output (VoiceOver, NVDA, Orca): landmarks and names are asserted
  structurally in tests, not heard.
- 200 % text zoom and reflow at 320 px CSS width.
- Windows High Contrast / forced-colours mode.
- Full keyboard traversal of all 20 routes (the menu's Escape, focus return and
  `aria-expanded` are covered by unit tests; tab order was sampled on the home
  page only).
- Colour contrast was not sampled pixel by pixel; the small-text token
  (`brass-600` → `#7f602a`) was chosen for 5.6:1 in the earlier fix, and
  Lighthouse's contrast rule passes, but no manual ramp of every pair exists.
- Print styles: none are defined.

These belong to the client-review milestone (M5) or to a dedicated assistive
technology pass, not to this record.

## 6. Sprint 4 re-measurement (after the institutional refresh)

**Date:** 2026-12-14 · **Build:** sprint 4 working tree · same tooling.

| Check | Before | After |
| --- | --- | --- |
| Lighthouse accessibility, `/en/` | 100 | 100 |
| Lighthouse accessibility, `/en/contact/` | — | 100 |
| Horizontal overflow at 1215 px | 0 | 0 |
| Utility bar at 1215 px | absent | visible, `hidden lg:block` |
| Utility bar at 390 px | — | hidden (number in mobile menu) |
| Focus ring, skip link | `2px solid rgb(127, 96, 42)` | unchanged |
| Phone link | — | `tel:+237696220316` at 12 px in the bar, 24 px card on contact |
| WhatsApp link | — | `https://wa.me/237696220316`, `rel="noreferrer noopener"` |

One regression was introduced and fixed during the pass: the entity index
numerals used `ink-400` on paper (≈3.1:1) and an `aria-label` on the card link
duplicated the visible text, dropping the score to 96. The numerals moved to
`ink-500` and the redundant label was removed; both routes returned to 100.

## 7. Sprint 5 re-measurement (artwork and motion)

**Date:** 2026-12-14 · same tooling.

| Check | Result |
| --- | --- |
| Header emblem | `/brand/akok-group-mark-128.webp`, intrinsic 128 × 106, `aria-hidden`, no lazy (priority) |
| Entity marks | immobilier and foundation render 192 px WebP; sécurité keeps its typographic mark |
| Intrinsic dimensions | every mark carries `width`/`height`; no layout shift observed |
| Reveal behaviour | 4 sections start `pending`, become `visible` on scroll, never re-animate |
| Horizontal overflow | 0 at 1215 px on `/en/` and `/fr/foundation/` |
| Lighthouse `/en/` | 100 / 100 / 100 |
| Brand payload | 27 kB total for three derivatives (was 2.6 MB for the raw traces) |

Reduced-motion behaviour is asserted in `tests/unit/motion.test.tsx` (CSS media
query plus the component's `matchMedia` branch), not emulated in the browser.

## 8. Interface restyle and theme switch re-measurement

**Date:** 2026-12-14 · **Build:** post-restyle working tree · Chromium at 430 px
and desktop width.

| Check | Result |
| --- | --- |
| Header lockup | Gold monogram with dark outline on the rounded navy plate, no inner circle; theme switch + menu fit at 375 px |
| Entity marks | All three supplied marks render as 192 px WebP; sécurité now uses `akok-securite-192.webp` on the light plate |
| Brand payload | ~39 kB total for four derivatives (was 2.6 MB for the raw traces) |
| Theme switch | Header button toggles `data-theme`, persists to `localStorage` (`akok-theme`) and is applied before paint by the root layout script |
| Light/dark coverage | Verified `/fr/`, `/fr/contact/`, `/fr/immobilier/` and `/fr/about/` at 430 px; navy bands stay navy, cream canvas and cards flip, text and chips remain legible |
| Focus ring | Dual ring: 2 px `ink-950` outline plus a 4 px `brass-400` halo, readable on both surfaces |
| Horizontal overflow | None observed at 430 px; 320 px header keeps the wordmark on one line |
| Reduced motion | Existing CSS contract unchanged |

## 9. Reproducing

```bash
npm run build
npm run preview                          # http://localhost:4173
npm run check:live -- http://localhost:4173
```

The live checker asserts the routes, locale, canonical, sitemap and robots
contract; the visual items above need a browser.
