# INT-0003 — Contact pathways

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0003
- **State:** realized
- **Work evidence:** [T-007 build plan](../sprints/s0/sprint-plans/build-plan.md#t-007-build-the-contact-page-and-validated-form)
- **Completion evidence:** [T-007 completion](../work/completed-tasks.md#t-007-sprint-0)
- **Code evidence:** [ContactForm](../../src/components/forms/ContactForm.tsx), [contact delivery](../../src/lib/contact.ts)
- **Test evidence:** [Sprint 0 test report](../sprints/s0/sprint-tests/test-report.md)
- **Documentation evidence:** [Deployment guide](../DEPLOYMENT.md)

## Intent
Give every audience a clear route to the right entity. A contact page offers the
six enquiry categories named in vision section 9.2 (general group, real estate,
construction/project, security service, foundation partnership, foundation
social support), validates input in the current language, and delivers the
message without a server owned by this project.

Because the site is a static export, delivery uses a configured form endpoint
when one is provided and falls back to a pre-filled mail draft otherwise. The
form must never discard a submitted message silently.

## Acceptance criteria
1. The contact page lists all six enquiry categories and shows which entity
   receives each one, in both locales.
2. The form validates a name, a syntactically valid email address, a message of
   at least 20 characters, and explicit consent before submission.
3. Invalid submissions show an inline, localized error per field, linked with
   `aria-describedby`, and move focus to the first invalid field.
4. When `NEXT_PUBLIC_CONTACT_ENDPOINT` is configured, submission posts the form
   as JSON to that endpoint; when it is absent, submission opens a pre-filled
   mail draft to the selected entity's address.
5. Success and failure outcomes are announced through a live region, and the
   form preserves the user's input after a failed delivery.
6. No credential, private address or secret is committed; `.env.example`
   documents the optional endpoint.

## Rationale
Contact is the site's conversion surface and the vision's primary functional
requirement beyond presentation (sections 9.1, 9.2). A static export cannot run
server-side form handling, so an explicit endpoint-or-mailto contract keeps the
project deployable on GitHub Pages while leaving a clean upgrade path to a form
service.

## Alternatives
- **Server action / API route:** rejected; incompatible with `output: 'export'`.
- **Embedded third-party form widget:** deferred; adds third-party scripts and
  a vendor relationship the client has not approved.
- **Plain `mailto:` link only:** rejected; loses structured routing and
  validation.

## Consequences
- Until an endpoint and official entity mailboxes are confirmed, the fallback
  uses clearly marked placeholder addresses.
- Spam protection cannot be enforced client-side; it becomes a requirement of
  the chosen form endpoint and is documented as such.

## Transition history
- 2026-12-13: created as `proposed`.
- 2026-12-13: `proposed` → `planned`; accepted into sprint 0 with the build plan above.
- 2026-12-13: `planned` → `active`; implementation started in sprint 0 (T-007).
- 2026-12-13: `active` → `realized`; acceptance criteria satisfied by Sprint 0 (six routed categories, localized validation, endpoint-or-mailto delivery and live-region outcomes are implemented and tested).
