# Sprint 4 — Unit Test Record

## Commands
```bash
npm run typecheck
npx vitest run tests/unit
```

## Result
- `tsc --noEmit`: exit 0.
- Unit suite: 17 files, passing (176 tests across all layers).

## Files changed or added

| File | Tests | What it proves |
| --- | --- | --- |
| `tests/unit/contact-details.test.tsx` | 11 (new) | Display form derives from the dial form; `tel:` and `wa.me` links come from one source; contact page and footer publish the number in both locales; the WhatsApp link opens safely; no availability promise appears |
| `tests/unit/chrome.test.tsx` | 11 (+2) | Utility bar exists, is `hidden lg:block`, shows the number, and renders after the skip link; the mobile menu carries the channel |
| `tests/unit/home.test.tsx` | 12 (+1) | Cards render `01`–`03` as `aria-hidden` decoration; each card link still names its entity; the section keeps its accessible name |
| `tests/unit/content-guard.test.ts` | 9 | The number is registered with its reason; no other number passes |
| `tests/unit/deployment.test.ts` | 19 (+3) | The design document names the four priorities, the type scale, the exclusions and the confirmed number |

## Notable assertions

- `test_contact_copy_makes_no_availability_promise` scans rendered contact copy
  for `24/7`, "within N hours", "business hours", "immediately" and their French
  equivalents. The first draft of the copy passed; the guard exists so a future
  edit cannot quietly add a service-level promise.
- `test_phone_display_is_derived_from_dial` locks the formatting rule so the
  readable number and the `tel:` target cannot drift.
- `test_skip_link_precedes_the_utility_bar` protects the keyboard entry point
  after adding a third chrome surface.

## Coverage gaps
- Rendered utility-bar behaviour at exactly 1024 px is not asserted in jsdom;
  the `hidden lg:block` contract plus the browser screenshot at 1215 px and the
  phone check at 390 px are the evidence.
- WhatsApp delivery is a link, not an API call; nothing asserts that WhatsApp
  opens (browser behaviour, out of scope).
