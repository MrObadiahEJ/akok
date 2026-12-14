# INT-0011 — Official group contact details

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0011
- **State:** planned
- **Work evidence:** [T-025 build plan](../sprints/s4/sprint-plans/build-plan.md#t-025-publish-the-group-phonewhatsapp-number), [T-026 build plan](../sprints/s4/sprint-plans/build-plan.md#t-026-correct-the-confirmed-and-pending-lists)
- **Completion evidence:** none
- **Code evidence:** none
- **Test evidence:** [test plan](../sprints/s4/sprint-plans/test-plan.md)
- **Documentation evidence:** [Design direction](../DESIGN_DIRECTION.md), [Quality review](../QUALITY_REVIEW.md) (updated in T-029)

## Intent
The client supplied the group's official mobile/WhatsApp number on 2026-12-14:
**+237 696 220 316**. Until now the site said no official telephone existed and
listed contact numbers as pending. That statement is now false, so the site must
publish the number and stop calling it pending.

Publication rules for a confirmed contact detail:

- one source in `src/content/site.ts` (`display`, `dial`, `whatsapp`);
- `tel:` and WhatsApp links built from that source, never hand-typed twice;
- the number appears in the footer, the contact page and the mobile menu;
- the "pending" lists drop telephone and keep email and social accounts;
- the content guard's numeric registry admits this number with its reason, and
  still refuses any other.

## Hard boundary
Only the number the client supplied. No opening hours, no response-time
guarantee, no street address, no second number and no WhatsApp business claim
beyond what a `wa.me` link implies.

## Acceptance criteria
1. `+237 696 220 316` appears on the contact page and in the footer in both
   locales, as a human-readable number and as a `tel:` link to
   `+237696220316`.
2. A WhatsApp link (`https://wa.me/237696220316`) is offered next to the number
   and opens in a new tab with `rel="noreferrer noopener"`.
3. The about page's pending list no longer says telephone numbers are
   unconfirmed, and its confirmed list states that a public number exists.
4. No copy promises response times or availability, and no other phone number
   is introduced.
5. The content guard passes with the number registered and still rejects an
   invented capital or an unregistered number.

## Rationale
A corporate site that omits a confirmed phone number while a WhatsApp number is
the group's most used channel is not credible. The number is also the only
contact channel that does not depend on the `.example` placeholder mailboxes,
so it gives visitors a real way to reach the group today.

## Alternatives
- **Publish the number only on the contact page:** rejected; the footer is where
  visitors look for contact details on every page.
- **Use a WhatsApp link without the readable number:** rejected; institutional
  visitors still copy numbers into their own systems.
- **Keep the pending wording and add the number:** rejected; contradictory.

## Consequences
- The number is permanently public, so it must be one the client is prepared to
  answer (spam and cold outreach included).
- The about page's confirmed/pending split changes; the Book's open questions
  drop "official telephone" and keep email and social accounts.
- The content guard gains a numeric entry that any future number must justify.

## Transition history
- 2026-12-14: created as `proposed` after the client supplied the number.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 4 with the build plan above.
