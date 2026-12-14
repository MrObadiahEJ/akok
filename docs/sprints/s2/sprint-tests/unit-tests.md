# Sprint 2 — Unit Test Record

## Commands
```bash
npm run typecheck
npx vitest run tests/unit
npm run check:export
```

## Result
- `tsc --noEmit`: exit 0, no diagnostics.
- Unit suite: 15 files, all passing (see the per-file table below).
- `check:export`: `OK — 24 HTML files, 20 routes, root-relative, no origin
  (sitemap: 20 URLs; robots: no origin)`.

## Files added or changed this sprint

| File | Tests | What it proves |
| --- | --- | --- |
| `tests/unit/projects.test.tsx` | 13 | Project records derive from `entityPages` initiatives; one card per initiative; every card states proposal status; pending items come from the entity module; no invented budget/date/certification; metadata localized |
| `tests/unit/updates.test.tsx` | 7 | Empty state is explicit and renders no `<time>`; the channel is explained; the page links to projects and contact; a fixture record renders a locale-formatted `<time>`; metadata unique per locale |
| `tests/unit/chrome.test.tsx` | 7 (+3 new) | Header exposes Projects/Updates and omits entity links at desktop; mobile menu lists all eight routes; footer lists the new routes |
| `tests/unit/seo.test.tsx` | 15 | `SITE_URL` parsing (missing, malformed, path-bearing); sitemap route count, uniqueness, relative vs absolute; robots rules and sitemap line; canonical/hreflang composition; JSON-LD omitted without an origin and free of identity fields |
| `tests/unit/content-guard.test.ts` | 9 | Registry coverage per locale; no unapproved number or entity name in public copy; the guard catches an invented capital, an unregistered entity and a deleted claim; denylist still passes |
| `tests/unit/export-lock.test.ts` | 4 | Lock creation, idempotent release, stale-lock reclamation, timeout on a live owner |
| `tests/unit/deployment.test.ts` | 8 (+4 new) | `SITE_URL` documented; `.env.example` declares it without a value; Book records the new IA; README lists the new content sources |

## Notable assertions

- `test_projects_derive_from_entity_initiatives` compares the project record to
  the entity page field by field, so the portfolio cannot drift into new claims.
- `test_no_unapproved_number_appears_in_public_copy` walks every publishable
  leaf string, ignoring colours, ISO dates and version strings, and rejects any
  numeric token outside the registry.
- `test_guard_detects_an_invented_number` proves the guard fails when it should,
  rather than passing vacuously.
- `test_stale_lock_from_a_dead_process_is_reclaimed` uses PID 2147483647 so the
  test does not depend on a race.

## Coverage gaps
- The date formatter is exercised through a mocked content module; the real
  module is empty by design, so the shipping path is the empty state.
- Colour contrast of the new pages is asserted only through token classes; no
  rendered-contrast measurement exists (carried concern C-001).
