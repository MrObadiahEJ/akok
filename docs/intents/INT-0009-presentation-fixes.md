# INT-0009 — Post-review presentation fixes

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0009
- **State:** realized
- **Work evidence:** [T-021 build plan](../sprints/s3/sprint-plans/build-plan.md#t-021-fix-the-footer-mailbox-layout), [T-022 build plan](../sprints/s3/sprint-plans/build-plan.md#t-022-record-the-browser-review)
- **Completion evidence:** [T-021 completion](../work/completed-tasks.md#t-021-sprint-3), [T-022 completion](../work/completed-tasks.md#t-022-sprint-3)
- **Code evidence:** [Footer](../../src/components/layout/Footer.tsx), [chrome tests](../../tests/unit/chrome.test.tsx)
- **Test evidence:** [Sprint 3 test report](../sprints/s3/sprint-tests/test-report.md)
- **Documentation evidence:** [Quality review](../QUALITY_REVIEW.md)

## Intent
Fix the presentation defects found in the first real browser review of the
exported site, and turn the Sprint 0 accessibility caveat (C-001) into recorded
evidence rather than an open gap.

The review looked at `/en/`, `/en/projects/`, `/en/contact/` and `/fr/news/` at a
1215 px viewport and at 390 px through a phone-width frame, ran Lighthouse on
five routes, and walked the first focusable elements with the keyboard.

Findings:

1. The footer mailbox wraps mid-word ("contact@akokgroup.ex / ample") at desktop
   widths because the contact column is 2 of 12 columns and the link uses
   `break-all`.
2. Everything else passed: no horizontal overflow, a 2 px brass focus ring on
   the skip link and the wordmark, Lighthouse 100/100/100 on all five routes,
   and correct mobile stacking of the hero, project cards and contact form.

## Acceptance criteria
1. The footer mailbox renders on a single line at 1024 px and above, and wraps
   only at spaces when it must wrap, never mid-word.
2. The footer keeps its column rhythm at `lg` and up, and the change does not
   introduce horizontal overflow at 390, 768, 1024 or 1215 px.
3. A written browser-review record exists covering keyboard focus, contrast
   tokens, responsive stacking and the Lighthouse scores, with the viewport and
   routes stated, so C-001 is closed by evidence rather than waived again.
4. The footer contract is enforced by a test, so a future layout edit cannot
   reintroduce `break-all` or a two-column mailbox.

## Rationale
The site is public now, so a wrapping email address is the first thing a visitor
sees at the bottom of every page. The accessibility caveat has been carried for
two sprints and can be closed cheaply with a real browser pass; leaving it open
while calling the release "done" would overstate the evidence.

## Alternatives
- **Leave the wrap and rely on `break-all`:** rejected; it splits the domain
  name, which is exactly the string a visitor might copy.
- **Move the address into the brand column:** rejected; it separates the
  heading "Contact" from the only contact detail in the footer.
- **Adopt a browser test runner (Playwright) for this:** deferred; one layout
  assertion does not justify a new dependency and browser download in CI.

## Consequences
- The footer grid changes from 4/2/2/2/2 to 3/2/2/2/3 columns at `lg`.
- The review record is a documentation artifact, not an automated gate; the
  automated part stays the class contract plus Lighthouse when run manually.

## Transition history
- 2026-12-14: created as `proposed` from the first browser review of the public
  build.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 3 with the build plan above.
- 2026-12-14: `planned` → `active`; implementation started in sprint 3 (T-021).
- 2026-12-14: `active` → `realized`; mailbox fixed and measured, browser review recorded, 157 tests passed at 438789d.
