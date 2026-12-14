# INT-0004 — Legal and privacy pages

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0004
- **State:** realized
- **Work evidence:** [T-008 build plan](../sprints/s0/sprint-plans/build-plan.md#t-008-add-privacy-and-legal-pages)
- **Completion evidence:** [T-008 completion](../work/completed-tasks.md#t-008-sprint-0)
- **Code evidence:** [legal layout](../../src/components/legal/LegalSection.tsx), [legal version](../../src/content/legal.ts)
- **Test evidence:** [Sprint 0 test report](../sprints/s0/sprint-tests/test-report.md)
- **Documentation evidence:** [Book of Intent](../BOOK_OF_INTENT.md)

## Intent
Provide the privacy and legal-notice pages the vision lists in the site
hierarchy (section 5.2), in both languages, reachable from every page footer.
The pages explain what the site collects through the contact form and how it is
handled, and they clearly mark every corporate or legal detail that still needs
client confirmation rather than inventing it.

## Acceptance criteria
1. `/en/privacy`, `/fr/privacy`, `/en/legal` and `/fr/legal` render with
   locale-appropriate content.
2. Both pages are linked from the footer on every page and from the contact
   form's consent text.
3. Privacy content describes the contact-form data collected, its purpose, the
   absence of analytics by default, and how a person can request removal.
4. Legal content marks unconfirmed company details as pending and makes no
   claim about registration status, capital, or registered office.
5. Pages use the same layout primitives and heading hierarchy as the rest of
   the site.

## Rationale
The vision's acceptance criteria require legal-information placeholders for
client completion and forbid presenting placeholder legal information as fact
(section 13). Privacy disclosure is also required by the site's own consent
control on the contact form.

## Alternatives
- **Omit legal pages until the client supplies details:** rejected; the footer
  and consent flow need a destination now, and the vision expects placeholders.
- **Generic copied policy text:** rejected; it would describe processing the
  site does not perform.

## Consequences
- The pages are deliberately provisional and must be re-reviewed once the
  client confirms legal structure and the form endpoint's data handling.

## Transition history
- 2026-12-13: created as `proposed`.
- 2026-12-13: `proposed` → `planned`; accepted into sprint 0 with the build plan above.
- 2026-12-13: `planned` → `active`; implementation started in sprint 0 (T-008).
- 2026-12-13: `active` → `realized`; acceptance criteria satisfied by Sprint 0 (privacy and legal pages render in both locales with provisional notices and no invented registration facts).
