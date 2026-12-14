# Sprint 2 — Integration Test Record

## Scope
The integration layer renders whole pages through `SiteShell` and asserts that
the new routes compose with the shared chrome, dictionary and content modules.

## Commands
```bash
npx vitest run tests/integration
```

## Result
`tests/integration/app-shell.test.tsx` passes. The existing shell assertions
still hold after the navigation change:

| Check | Result |
| --- | --- |
| Skip link precedes the header in DOM order | pass |
| One `main` landmark with `id="main"` | pass |
| Header renders the group wordmark link | pass |
| Locale switcher resolves the current page | pass |
| Footer renders entity and legal columns | pass |

## New-route composition
The new pages are rendered as async server components in
`tests/unit/projects.test.tsx` and `tests/unit/updates.test.tsx`; each asserts a
single `h1`, the section headings, working links and the localized copy. The
shell-level integration test confirms the chrome those pages inherit has not
regressed now that the desktop bar carries Projects and Updates instead of the
three entity links.

## Not covered here
- Static export behaviour (route files, crawler files) — see the end-to-end
  record.
- Browser rendering of the new pages — deferred with C-001.
