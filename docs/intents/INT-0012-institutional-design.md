# INT-0012 — Institutional design direction

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0012
- **State:** realized
- **Work evidence:** [T-027 build plan](../sprints/s4/sprint-plans/build-plan.md#t-027-raise-the-type-scale-and-add-the-utility-bar), [T-028 build plan](../sprints/s4/sprint-plans/build-plan.md#t-028-restyle-the-entity-portfolio), [T-029 build plan](../sprints/s4/sprint-plans/build-plan.md#t-029-record-the-direction-re-measure-and-close)
- **Completion evidence:** [T-027 completion](../work/completed-tasks.md#t-027-sprint-4), [T-028 completion](../work/completed-tasks.md#t-028-sprint-4), [T-029 completion](../work/completed-tasks.md#t-029-sprint-4)
- **Code evidence:** [utility bar](../../src/components/layout/UtilityBar.tsx), [entity grid](../../src/components/home/EntityGrid.tsx), [tokens](../../src/app/globals.css)
- **Test evidence:** [Sprint 4 test report](../sprints/s4/sprint-tests/test-report.md)
- **Documentation evidence:** [Design direction](../DESIGN_DIRECTION.md), [Quality review §6](../QUALITY_REVIEW.md)

## Intent
The client supplied a set of international references and named four priorities:
**Tata Group** for the parent identity, **Emaar Properties** for real estate,
**Securitas** for security and the **Televerde Foundation** for social impact.
The site should read as an institutional group of that class rather than a
small-business template.

The references are a direction, not a template. Nothing is copied: no logo
layout, no copy, no imagery, no colour scheme lifted wholesale. What is adopted
is the *register* — calm confidence, generous spacing, restrained palette, large
typographic hierarchy, clear entity separation and a visible human channel.

## Design translation

| Reference | What is adopted | What is not |
| --- | --- | --- |
| Tata Group | A quiet institutional parent: thin rules, wide margins, a single accent, entity names treated as a portfolio | Their layout, their blue, their navigation structure |
| Emaar Properties | Editorial scale in headlines and a deep navy + warm metallic accent for the property entity | Photography we do not have, search widgets, project grids |
| Securitas | High-contrast, unambiguous service blocks and direct calls to action for the security entity | Their red, their iconography, their sector claims |
| Televerde Foundation | Warm, human tone in the foundation's copy and a softer surface for social impact | Testimonials and beneficiary stories we cannot publish |

## Acceptance criteria
1. A single documented type scale is used for hero, section and card headings,
   with no page inventing its own size.
2. A slim utility bar above the header exposes the group's confirmed phone
   number, and it disappears below `lg` in favour of the mobile menu entry.
3. Entity cards read as a numbered portfolio (01–03) with the entity name as the
   dominant element, the tagline as a secondary line and a single action.
4. The homepage keeps exactly one `h1`, the section order from the vision, and
   no new claim: the refresh is typographic and spatial, not editorial.
5. Contrast, focus visibility and the 44 px target rule hold after the change;
   Lighthouse accessibility stays at 100 on the homepage and one entity page.
6. `docs/DESIGN_DIRECTION.md` records the references, the translation table, the
   type scale and the deliberate exclusions.

## Rationale
The current release is structurally sound but visually closer to a startup
landing page: uniform type sizes, equal visual weight for every section, and
entity cards that read as three similar boxes. Institutional credibility comes
from hierarchy and restraint, not from more components.

## Alternatives
- **Full rebrand with photography:** rejected for now; there are no authorised
  photographs, and a photo-led design would force invented imagery.
- **Adopt a reference's design system wholesale:** rejected; it would be
  derivative and would fight the existing accessibility work.
- **Leave the design and only add the phone number:** rejected; the client
  explicitly named the references as priorities for the identity.

## Consequences
- Typoscale and spacing tokens change globally, so every page shifts slightly;
  the export and screenshot review must be repeated.
- The utility bar adds a second row at the top on desktop only; the sticky
  header behaviour must be checked so anchor links still land correctly.
- The design document becomes the reference for future entity-level art
  direction when photographs and logos arrive.

## Transition history
- 2026-12-14: created as `proposed` with the client's reference list and four
  named priorities.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 4 with the build plan above.
- 2026-12-14: `planned` → `active`; implementation started in sprint 4 (T-027).
- 2026-12-14: `active` → `realized`; utility bar, section rules and numbered portfolio shipped, Lighthouse back to 100; 176 tests passed at 7295118.
