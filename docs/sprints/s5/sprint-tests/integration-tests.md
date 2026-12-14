# Sprint 5 — Integration Test Record

## Commands
```bash
npx vitest run tests/integration
```

## Result
`tests/integration/app-shell.test.tsx` passes (6 tests). The header now contains
an image inside the home link; the shell test confirms the link still exposes a
single accessible name (`AKOK GROUP`), the skip link is still first, and the
footer columns are unchanged.

## Not covered here
The reveal wrapper is exercised in the unit layer with a fake observer. An
integration test cannot observe real intersection without a browser, and the
browser pass records the pending → visible transition on the homepage.
