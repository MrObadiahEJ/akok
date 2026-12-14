Finalized - DO NOT EDIT

# Sprint 4 Build Plan

## Intents
- [INT-0011](../../../intents/INT-0011-official-contact-details.md) — state: planned; acceptance criteria covered: 1–5.
- [INT-0012](../../../intents/INT-0012-institutional-design.md) — state: planned; acceptance criteria covered: 1–6.
- [INT-0002](../../../intents/INT-0002-group-identity-experience.md) — state: realized; reinforced: 4 (the refresh adds no claim).

## Schema Tree
- Sprint Goal: confirm the contact channel and raise the institutional register
  - Contact
    - T-025: publish the group phone/WhatsApp number from one source
    - T-026: correct the confirmed/pending lists and the Book's open questions
  - Design
    - T-027: raise the type scale and create the utility bar
    - T-028: restyle the entity portfolio and the homepage rhythm
  - Assurance
    - T-029: record the design direction, re-run the browser review and close

## Execution Sequence

### T-025: Publish the group phone/WhatsApp number
- **Intent:** [INT-0011](../../../intents/INT-0011-official-contact-details.md)
- **Touches:** `src/content/site.ts`, `src/components/layout/Footer.tsx`, `src/app/[locale]/contact/page.tsx`, `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/fr.ts`, `src/content/approved-claims.ts`, `tests/unit/contact-form.test.tsx`, `tests/unit/content-guard.test.ts`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0011 criteria 1, 2 and 5.
- **Success criterion (EARS):**
  - **WHEN** the footer or contact page renders, **THEN** it **SHALL** show `+237 696 220 316` as text and a `tel:+237696220316` link.
  - **WHEN** the WhatsApp action renders, **THEN** its href **SHALL** be `https://wa.me/237696220316` with `target="_blank"` and `rel="noreferrer noopener"`.
  - **WHEN** the content guard scans the corpus, **THEN** the number **SHALL** be the only telephone number present and **SHALL** be registered with its reason.
  - **WHEN** any contact copy is read, **THEN** it **SHALL NOT** promise availability, hours or a response time.
- **Notes:** `groupPhone` in `site.ts` is the single source; the display form is derived from the dial form by one formatter so the two cannot drift. The number replaces nothing — the `.example` mailboxes stay provisional until real addresses arrive.

### T-026: Correct the confirmed and pending lists
- **Intent:** [INT-0011](../../../intents/INT-0011-official-contact-details.md)
- **Touches:** `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/fr.ts`, `docs/BOOK_OF_INTENT.md`
- **Depends on:** T-025
- **Acceptance criterion:** INT-0011 criteria 3 and 4.
- **Success criterion (EARS):**
  - **WHEN** the about page renders, **THEN** its confirmed list **SHALL** state that a public WhatsApp/telephone number is published.
  - **WHEN** its pending list renders, **THEN** it **SHALL** no longer mention telephone numbers and **SHALL** still list official email addresses and social accounts.
  - **WHEN** the Book's open questions are read, **THEN** "official telephone" **SHALL** be removed and the email/social gap **SHALL** remain.
- **Notes:** The legal page's publisher section is unchanged: a phone number does not identify a legal entity.

### T-027: Raise the type scale and add the utility bar
- **Intent:** [INT-0012](../../../intents/INT-0012-institutional-design.md)
- **Touches:** `src/app/globals.css`, `src/components/layout/UtilityBar.tsx`, `src/components/layout/SiteShell.tsx`, `src/components/layout/Header.tsx`, `src/components/home/Hero.tsx`, `tests/unit/chrome.test.tsx`
- **Depends on:** T-025
- **Acceptance criterion:** INT-0012 criteria 1, 2, 4 and 5.
- **Success criterion (EARS):**
  - **WHEN** any page renders, **THEN** its headings **SHALL** use the shared scale tokens and no component **SHALL** declare an ad-hoc `text-[…]` heading size.
  - **WHEN** the utility bar renders at `lg` and above, **THEN** it **SHALL** show the group number and a contact link and **SHALL** sit above the sticky header.
  - **WHEN** the viewport is below `lg`, **THEN** the utility bar **SHALL** be hidden and the number **SHALL** remain reachable from the mobile menu and the footer.
  - **WHEN** the homepage renders, **THEN** it **SHALL** still contain exactly one `h1` and the section order **SHALL** be unchanged.
  - **WHEN** the skip link is measured, **THEN** it **SHALL** remain the first focusable element and the focus ring **SHALL** stay `2px solid` at the brass token.
- **Notes:** The bar is deliberately *not* sticky: it scrolls away, the header keeps `sticky top-0`. `#entities` keeps `scroll-mt-24` so anchor landing is unaffected in practice; verify in the browser at 1215 px.

### T-028: Restyle the entity portfolio
- **Intent:** [INT-0012](../../../intents/INT-0012-institutional-design.md)
- **Touches:** `src/components/home/EntityGrid.tsx`, `src/components/entity/EntityHero.tsx`, `src/components/home/Hero.tsx`, `tests/unit/home.test.tsx`, `tests/unit/entities.test.tsx`
- **Depends on:** T-027
- **Acceptance criterion:** INT-0012 criteria 3, 4 and 5.
- **Success criterion (EARS):**
  - **WHEN** the entity grid renders, **THEN** each card **SHALL** show an index (`01`–`03`), the entity name as its dominant text and the tagline as a secondary line.
  - **WHEN** a card is hovered or focused, **THEN** the accent bar and the action **SHALL** change state without moving the layout.
  - **WHEN** the entity hero renders, **THEN** it **SHALL** keep one `h1` and its accent from `entities.ts`.
  - **WHEN** the homepage is measured at 390 and 1215 px, **THEN** there **SHALL** be no horizontal overflow and the cards **SHALL** stack below `md`.
- **Notes:** No new copy, no photographs, no statistics. The numeral is decorative and `aria-hidden`; the card's accessible name remains the entity name.

### T-029: Record the direction, re-measure and close
- **Intent:** [INT-0011](../../../intents/INT-0011-official-contact-details.md), [INT-0012](../../../intents/INT-0012-institutional-design.md)
- **Touches:** `docs/DESIGN_DIRECTION.md`, `docs/QUALITY_REVIEW.md`, `docs/SUMMARY.md`, `README.md`, `docs/sprints/s4/sprint-tests/*`
- **Depends on:** T-025, T-026, T-027, T-028
- **Acceptance criterion:** INT-0012 criteria 5 and 6, and the sprint's verification.
- **Success criterion (EARS):**
  - **WHEN** the design document is read, **THEN** it **SHALL** list the four priority references, the translation table and the type scale.
  - **WHEN** the review is repeated, **THEN** it **SHALL** record Lighthouse scores and the focus measurement after the restyle, and state any regression.
  - **WHEN** `npm test`, `npm run typecheck`, `npm run check:export` and `npm run check:live` run, **THEN** all **SHALL** pass.
- **Notes:** The deployed checks run against GitHub Pages; the Vercel deployment is a separate preview and its URL is recorded, not asserted, until the account is linked.

## Test Plan Reference
The matching verification contract is in [`test-plan.md`](test-plan.md).
