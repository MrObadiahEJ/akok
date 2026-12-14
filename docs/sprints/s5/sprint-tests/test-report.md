# Sprint 5 — Test Report

**Sprint:** 5
**Date:** 2026-12-14
**Head SHA:** `a20636c60b1f9d1460ccd3e838cf39659481fe0c`
**Model:** openrouter/deepseek/deepseek-v4.1-flash-1017

## Summary
Sprint 5 integrated the usable parts of the client's traced artwork as optimised
derivatives (27 kB instead of 2.6 MB), added a dependency-free motion layer that
degrades to nothing without JavaScript or under reduced motion, and published a
feature-by-feature audit with four explicit percentages.

## Commands and outcomes

| Command | Outcome |
| --- | --- |
| `npm run typecheck` | exit 0 |
| `npx vitest run` | 22 files, **205 tests passed** |
| `npm run build` | exit 0, 24 HTML files |
| `npm run check:export` | `OK — 24 HTML files, 20 routes ... brand: 3 derivatives` |
| `npm run check:live` | `OK — https://mrobadiahej.github.io/akok` |
| Lighthouse `/en/` | 100 / 100 / 100 |

## Acceptance criteria

### INT-0013 — Supplied artwork integration
1. Header/footer emblem at 44 px — **met** (`ArtworkMark`, screenshot, intrinsic
   dimensions).
2. Entity marks where the trace is usable; sécurité keeps the typographic mark —
   **met** (`test_entity_mark_does_not_use_the_traced_securite_file`).
3. Every derivative < 40 kB; masters stay in the repository and are excluded
   from the export — **met** (`test_brand_derivatives_exist_and_are_small`,
   `check:export` "brand: 3 derivatives").
4. Explicit dimensions, no layout shift, accessible or decorative — **met**
   (`test_entity_mark_uses_artwork_when_supplied`).
5. `docs/BRAND_ASSETS.md` records sources, crops, optimisation, limitation —
   **met** (three documentation tests).

### INT-0014 — Restrained motion layer
1. No-JS default is visible — **met** (`test_server_render_has_no_hidden_state…`).
2. One-time reveal on intersection — **met**
   (`test_reveal_pends_on_mount_then_becomes_visible_on_intersection`).
3. Reduced motion removes transition and transform — **met**
   (`test_reveal_is_visible_under_reduced_motion`,
   `test_css_disables_motion_under_reduced_motion`).
4. Hero stagger under 400 ms — **met** (`test_hero_entrance_is_bounded…`).
5. No regression — **met** (Lighthouse 100/100/100, 0 overflow).

## Feature audit
`docs/FEATURE_STATUS.md` publishes 34 rows and four lenses:

| Lens | Result |
| --- | --- |
| A — Phase 1 interface scope | **97%** (16.5 / 17) |
| B — Interface + production essentials | **92%** (16.5 / 18) |
| C — Full vision incl. future phases | **51%** (17.5 / 34) |
| D — Client-dependent items | **19%** (1.5 / 8) |

The percentages are computed from the table and asserted by
`tests/unit/feature-status.test.ts`.

## Defects found and fixed
- The first derivative run was not byte-identical because it reused an earlier
  manual pipeline; the committed script is deterministic (verified by
  re-running and comparing checksums).
- `ApproachList` briefly became a `<div>` containing `<li>` children when the
  reveal wrapper was added; the `as` union was extended so it renders `<ol>`.

## Caveats carried
- C-501 derivatives instead of SVG in the UI (documented, one-line swap path).
- C-502 sécurité excluded without client sign-off (documented at length).
- C-503 motion hiding content (guarded by tests, failsafe and print rules).
- C-504 audit denominator is a judgement (row-by-row table published).
- C-505 mobile transfer not measured on a throttled profile.

## Remaining gaps
- Social preview image (only remaining interface item in Lens B).
- Vector masters, photography, mailboxes, legal identity, approved content,
  custom domain, Vercel GitHub App.
