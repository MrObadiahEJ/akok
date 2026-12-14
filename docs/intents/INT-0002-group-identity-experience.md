# INT-0002 — Group identity experience

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0002
- **State:** realized
- **Work evidence:** [T-005 build plan](../sprints/s0/sprint-plans/build-plan.md#t-005-compose-the-group-homepage), [T-006 build plan](../sprints/s0/sprint-plans/build-plan.md#t-006-add-the-about-and-entity-overview-pages)
- **Completion evidence:** [T-005 completion](../work/completed-tasks.md#t-005-sprint-0), [T-006 completion](../work/completed-tasks.md#t-006-sprint-0)
- **Code evidence:** [entity content](../../src/content/entities.ts), [entity page content](../../src/content/entity-pages.ts), [homepage hero](../../src/components/home/Hero.tsx)
- **Test evidence:** [Sprint 0 test report](../sprints/s0/sprint-tests/test-report.md)
- **Documentation evidence:** [Book of Intent](../BOOK_OF_INTENT.md)

## Intent
Present AKOK GROUP as the parent identity and give each of the three entities a
distinct, reachable overview: AKOK Immobilier & Investissement, AKOK Sécurité,
and the Love and Justice Foundation. The homepage introduces the group and
routes visitors to the right entity; the about and entity overview pages carry
the first layer of approved-level detail.

Hard boundary (vision section 11): no headquarters, registration numbers,
leadership names, certifications, partners, client references or project
approvals may be stated as fact. Where the client has not confirmed a detail,
the page says so or omits it.

## Acceptance criteria
1. `/en/` and `/fr/` present the group positioning statement, the three entity
   cards, the group approach, a partnership invitation and a contact call to
   action.
2. Each entity card links to its own overview route, and that route exists in
   both locales with entity-specific content and accent colour.
3. The about page distinguishes confirmed group facts from details still
   pending client confirmation.
4. No page asserts a legal registration, headquarters address, named director,
   licence, partner or completed project that the source brief does not
   support.
5. The homepage exposes exactly one `h1`, uses landmark elements (`header`,
   `nav`, `main`, `footer`), and every image or decorative SVG is either
   labelled or hidden from assistive technology.

## Rationale
The group website's first job is orientation: a visitor must understand within
one screen that AKOK GROUP spans real estate, security and social impact, then
choose an entity. The vision calls for exactly this homepage role (section 5.3)
and for credibility before complexity (section 17).

## Alternatives
- **Single long homepage covering every activity:** rejected by vision section
  5.3, which warns against turning the homepage into a catalogue.
- **Separate entity microsites now:** deferred; paths are recommended for the
  initial release (section 6.3), and subdomains can be added later.

## Consequences
- Entity pages inherit the group chrome; entity-specific identity is limited to
  accent colour, emblem placeholder and copy until final logo artwork arrives.
- Unconfirmed corporate facts remain visibly pending, which is intentional but
  means the site is not yet publication-complete for the client.

## Transition history
- 2026-12-13: created as `proposed`.
- 2026-12-13: `proposed` → `planned`; accepted into sprint 0 with the build plan above.
- 2026-12-13: `planned` → `active`; implementation started in sprint 0 (T-005).
- 2026-12-13: `active` → `realized`; acceptance criteria satisfied by Sprint 0 (homepage, about page and three entity overviews render in both locales with pending facts labelled).
