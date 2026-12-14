# Sprint 4 — Integration Test Record

## Commands
```bash
npx vitest run tests/integration
```

## Result
`tests/integration/app-shell.test.tsx` passes (6 tests). The suite renders the
whole shell, so it is the place where the new utility bar is checked against the
landmarks rather than in isolation:

| Check | Result |
| --- | --- |
| Skip link precedes the header and the utility bar | pass |
| One `main` with `id="main"` | pass |
| Header renders the wordmark link | pass |
| Locale switcher resolves the current page | pass |
| Footer renders entities, group, legal and contact columns | pass |
| Footer contact column shows the confirmed number | pass |

## Why the utility bar is not a separate integration suite
It has no client behaviour: it renders two links and a paragraph. The
interaction risk is DOM order and layout, which the shell test and the browser
measurement cover. Adding a second integration file for three static elements
would add runtime without adding evidence.
