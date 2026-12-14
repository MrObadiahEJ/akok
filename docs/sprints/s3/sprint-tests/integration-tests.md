# Sprint 3 — Integration Test Record

## Commands
```bash
npx vitest run tests/integration
```

## Result
`tests/integration/app-shell.test.tsx` passes unchanged. The footer layout
change (3/2/2/2/3) and the mailbox wrapping class are inside the shell, so this
suite confirms the chrome still renders one `main`, the skip link still precedes
the header, and the locale switcher still resolves the current page.

## What is not an integration test here
The deployed-site checker is deliberately not run against the live URL in CI:
the target is the public Pages site, and the sprint cannot assume it is
reachable. It is exercised in-process with a fake fetcher (unit layer) and
manually against `http://localhost:4173` (recorded in the end-to-end record).
