# Sprint 0 — Integration Test Results

- **Head SHA:** `3f0bea36433ee6c30940f0395770ebea808c4cbb`
- **Command:** `npm run test:integration`
- **Environment:** Vitest 5.1.2, jsdom, Testing Library; `next/navigation` mocked
- **Result:** 4 passed / 0 failed / 4 total

| Test | Intents | Composition | Result |
| --- | --- | --- | --- |
| `test_locale_layout_wraps_page_with_chrome (en)` | INT-0001 AC2; INT-0002 AC1, AC2 | Homepage rendered inside `SiteShell`; header/footer links checked against the entity routes | pass |
| `test_locale_layout_wraps_page_with_chrome (fr)` | INT-0001 AC2; INT-0002 AC1, AC2 | Same composition with the French dictionary | pass |
| `test_unknown_locale_is_not_found` | INT-0001 AC2 | `[locale]/layout` invoked with `de`; `notFound()` raises `NEXT_NOT_FOUND` before any chrome renders | pass |
| `test_category_selects_recipient_and_submission_route` | INT-0003 AC1, AC4 | Endpoint mode with `security-service` → JSON payload `recipient=securite`; mail mode with `foundation-partnership` → `mailto:foundation@akokgroup.example` | pass |

## What these prove beyond unit tests

- The locale layout and the page compose without losing chrome or duplicating a
  landmark.
- The route guard rejects an unsupported locale instead of falling back to
  English while keeping a foreign `lang` attribute.
- The selected enquiry category, not the form's default, decides the recipient
  and the delivery channel in both delivery modes.

## Deliberately not covered here

- Real navigation and browser focus behaviour: covered structurally by the
  unit tests and by markup assertions in the export suite; a browser-based
  visual pass is planned for the client-review milestone (M5).
- The GitHub Pages deployment itself: the workflow contract is asserted, but
  the first real publish is a host-side action that this environment cannot
  execute.
