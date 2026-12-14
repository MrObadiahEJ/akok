# Sprint 5 — Unit Test Record

## Commands
```bash
npm run typecheck
npx vitest run tests/unit
```

## Result
`tsc --noEmit` exit 0; unit suite 20 files, passing (205 tests overall).

| File | Tests | What it proves |
| --- | --- | --- |
| `tests/unit/brand-assets.test.ts` | 6 (new) | Derivatives exist, are < 40 kB, dimensions match their names, only derivatives live in `public/brand/`, the four sources stay in `public/logo/`, the artwork map matches the files, the checker guards the boundary |
| `tests/unit/motion.test.tsx` | 12 (new) | Server render has no hidden state; pending → visible on intersection; ignore non-intersecting entries; 1.2 s failsafe; no-observer fallback; reduced-motion fallback; stagger custom property; CSS pending-only rule; print rule; hero delays bounded and ordered |
| `tests/unit/ui.test.tsx` | 7 | Wordmark shows the emblem once and keeps one accessible name; entity mark uses artwork when supplied, initials otherwise, never the sécurité trace |
| `tests/unit/feature-status.test.ts` | 4 (new) | 34 numbered rows, known statuses, counts match, percentages recompute to 97/92/51/19 |
| `tests/unit/deployment.test.ts` | 24 (+5) | Brand document lists all sources/derivatives and the limitation; feature-status document publishes the lenses |

## Notable assertions

- `test_brand_derivative_dimensions_match_their_names` parses the WebP header
  directly, so a wrong crop or a renamed file fails the build rather than
  silently shipping a blurry mark.
- `test_server_render_has_no_hidden_state_and_no_delay` is the no-JS guarantee:
  it uses `renderToStaticMarkup`, not a client render, because the latter runs
  effects.
- `test_css_hides_only_pending_reveals` fails if someone moves the hidden state
  into `.reveal` itself, which would hide the site from crawlers.
- `test_derived_counts_match_the_table` prevents the audit drifting from the
  repository: the number in the summary cannot be edited without editing rows.

## Coverage gaps
- Image decode timing and CLS are not measured here; the browser pass records
  zero overflow and no observed shift.
- Motion timing is asserted structurally; the easing curve is not.
