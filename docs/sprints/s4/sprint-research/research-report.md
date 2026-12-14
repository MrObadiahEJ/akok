# Sprint 4 Research Report

## Intents Reviewed
- [INT-0011 — Official group contact details](../../../intents/INT-0011-official-contact-details.md) — created; relevance: publishes the confirmed +237 696 220 316 number and corrects the pending-fact lists; current state: proposed.
- [INT-0012 — Institutional design direction](../../../intents/INT-0012-institutional-design.md) — created; relevance: defines the typographic and spatial refresh informed by the client's four priority references; current state: proposed.
- [INT-0002 — Group identity experience](../../../intents/INT-0002-group-identity-experience.md) — existing, realized; relevance: entity cards and homepage sections are the surfaces the refresh touches; its "no invented fact" rule still governs; current state: realized.
- [INT-0009 — Post-review presentation fixes](../../../intents/INT-0009-presentation-fixes.md) — existing, realized; relevance: the measured focus ring, contrast tokens and responsive checks must survive the restyle; current state: realized.
- [INT-0010 — Hosted delivery verification](../../../intents/INT-0010-hosted-delivery.md) — existing, realized; relevance: `check:live` now runs against the deployed GitHub Pages project site; current state: realized.

## 1. Sprint Goal
Publish the group's confirmed phone/WhatsApp number everywhere it belongs,
remove the now-false "telephone pending" statements, and raise the visual
register to the institutional level the client's references describe — without
inventing a fact, a photograph or a claim.

Infrastructure confirmed before planning:

- GitHub Pages is enabled and the workflow ran green on `main` (`e6a19cb`);
  `npm run check:live` passes against `https://mrobadiahej.github.io/akok`.
- A Vercel deployment of the same commit builds and passes `check:live` at
  `https://akok-nine.vercel.app`; the account link is still pending login.
- Repository branch policy: `dev` unstable, `main` stable.

## 2. Existing Code Survey
| File | Relevance | Notes |
|------|-----------|-------|
| `src/content/site.ts` | high | Holds routes and mailboxes; the phone belongs beside them as one source |
| `src/i18n/dictionaries/en.ts`, `fr.ts` | high | Contact, footer and about copy; the pending/confirmed split lives here |
| `src/components/layout/Header.tsx` | high | Sticky header; the utility bar sits above it and must not break the skip link order |
| `src/components/layout/Footer.tsx` | high | Contact column already shows the mailbox; the number joins it |
| `src/app/[locale]/contact/page.tsx` | high | Aside lists entity mailboxes; the group channel is more direct |
| `src/components/home/EntityGrid.tsx` | high | Three equal cards; the refresh numbers them and strengthens the name |
| `src/components/home/Hero.tsx` | medium | Headline scale and status note placement |
| `src/app/globals.css` | high | Type, spacing, colour and radius tokens; most of the refresh lives here |
| `src/content/approved-claims.ts` | high | The number must be registered or the guard blocks the build |
| `tests/unit/chrome.test.tsx`, `home.test.tsx`, `entities.test.tsx` | high | Assert navigation, headings and card structure; the refresh changes some expectations |
| `docs/QUALITY_REVIEW.md` | medium | Baseline measurements to repeat after the restyle |

## 3. External Sources
- [Tata Group](https://www.tata.com/) — institutional parent register: restrained palette, thin rules, portfolio of named companies.
- [Emaar Properties](https://www.damacproperties.com/) and [Emaar](https://www.emaar.com/) — editorial headline scale and navy/metallic accent for property.
- [Securitas](https://www.securitas.com/) — high-contrast service blocks and direct calls to action.
- [Televerde Foundation](https://www.televerdefoundation.org/) — warm, human tone for social impact.
- [WCAG 2.2 — Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) — the focus and target rules the restyle must preserve.

## 4. Risks, Unknowns, Dependencies
- **Risk:** a global type-scale change alters line lengths and may hurt readability. Mitigation: cap measure with existing `max-w-*` utilities and re-measure at 390 and 1215 px.
- **Risk:** the utility bar shifts the sticky header and breaks `#entities` anchor landing. Mitigation: keep `scroll-mt-24` on the section and verify the anchor in the browser.
- **Risk:** the phone number is now permanently public and may attract spam. Mitigation: state the consequence in the intent; the client supplied it knowingly.
- **Unknown:** whether the number is also the WhatsApp *Business* number. Mitigation: the `wa.me` link works for any WhatsApp account; the copy does not claim a business profile.
- **Dependency:** no new packages. Fonts stay on the system stack; the display face remains the existing serif token.

## 5. Recommended Approach
Put the number in `src/content/site.ts` as `{ display, dial, whatsapp }`, add
dictionary keys for the label and note, then render it in the footer, the contact
aside and a new desktop utility bar. Correct the about page's confirmed and
pending lists. For the design: raise the display scale in `globals.css`, number
the entity cards, tighten section rhythm, and add a thin rule system — driven by
tokens so a future rebrand is one file. Record the reference translation in
`docs/DESIGN_DIRECTION.md`, then re-run the browser measurements.

Alternative considered: restyle page by page. Rejected because three pages would
diverge before the tokens settle.

## Artifacts
- `research-report.md` (this file) — sprint 4 provenance.
- Verified infrastructure state: Pages green at `mrobadiahej.github.io/akok`,
  Vercel deployment green at `akok-nine.vercel.app`.

## Budget Override
Not required: the code survey lists 11 files (limit 20) and the source list has
5 entries (limit 5).
