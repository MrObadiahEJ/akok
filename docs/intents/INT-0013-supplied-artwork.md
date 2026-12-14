# INT-0013 — Supplied artwork integration

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0013
- **State:** realized
- **Work evidence:** [T-030 build plan](../sprints/s5/sprint-plans/build-plan.md#t-030-build-the-brand-derivative-pipeline), [T-031 build plan](../sprints/s5/sprint-plans/build-plan.md#t-031-integrate-the-marks)
- **Completion evidence:** [T-030 completion](../work/completed-tasks.md#t-030-sprint-5), [T-031 completion](../work/completed-tasks.md#t-031-sprint-5), [T-033 completion](../work/completed-tasks.md#t-033-sprint-5)
- **Code evidence:** [brand derivatives](../../public/brand), [artwork map](../../src/content/brand.ts), [ArtworkMark](../../src/components/brand/ArtworkMark.tsx)
- **Test evidence:** [Sprint 5 test report](../sprints/s5/sprint-tests/test-report.md)
- **Documentation evidence:** [Brand assets](../BRAND_ASSETS.md)

## Intent
The client supplied four traced SVG files in `public/logo/` on 2026-12-14. This
intent resumes the paused artwork work (INT-0006) for the marks that are usable
in a corporate interface, and records honestly which are not.

Assessment of the supplied files:

| File | Trace quality | Usable as a mark? |
| --- | --- | --- |
| `akok-group.svg` | Good emblem and lockup, but includes a full-canvas white background | **Yes** after removing the background path and cropping to the emblem |
| `akok-immobilier-investissement.svg` | Emblem and wordmark clean; the trace also carries the office-building photograph | **Yes** after cropping to the emblem and wordmark |
| `akok-fondation.svg` | Faithful badge, but 2.49 MB of paths and black corners from the reference background | **Yes** as a circular plate, after optimisation |
| `akok-securite.svg` | Loses the silver badge ring; the arched "AKOK SÉCURITÉ" lettering is illegible | **No**: the card keeps its clean typographic mark until a vector master exists |

## Hard boundary
The artwork is client-supplied. Publishing it does not confirm a corporate fact
and does not make the file an official master. The supplied traces stay the
source; the interface ships optimised derivatives because the fondation trace
alone is 2.49 MB and the audience is mobile-first in Cameroon, where page weight
is a real cost.

## Acceptance criteria
1. The header and footer show the group emblem from the client's artwork, with a
   transparent background and a legible silhouette at 44 px.
2. Entity cards show the immobilier and foundation marks from the client's
   artwork, cropped to the mark, and the sécurité card states in code (not in
   copy) why it keeps the typographic mark.
3. Every shipped derivative is under 40 kB, and the four source SVGs remain in
   the repository as masters, excluded from the export.
4. Each image has an explicit width and height, no layout shift, and either an
   accessible name or `aria-hidden` when adjacent text already names the entity.
5. `docs/BRAND_ASSETS.md` records each source file, the derivative, the crop and
   the optimisation, plus the sécurité limitation and what the client must
   supply.

## Rationale
The client asked for their artwork to be used. Three of the four traces are good
enough to publish after cropping and optimisation; the fourth is not, and saying
so is more useful than shipping a broken badge. Derivatives keep the site fast
without discarding the vector masters.

## Alternatives
- **Ship all four SVGs at full size:** rejected: 2.49 MB for one badge on a
  mobile-first site, plus backgrounds that only look right on white.
- **Keep ignoring the artwork:** rejected; the client supplied it and expects it
  in the interface.
- **Re-trace everything myself:** rejected for the sécurité file, where the
  source JPEG's arched lettering is already too degraded for a flat trace to
  recover; it needs a vector master from the client.

## Consequences
- The repository now carries both raster references and vector traces in
  `public/logo/`, plus optimised derivatives in `public/brand/`.
- The build must prune `public/logo/` but keep `public/brand/`; the export check
  asserts the distinction.
- INT-0006 stays deferred; this intent closes only the "use what is usable"
  slice of it.

## Transition history
- 2026-12-14: created as `proposed` after the client added the traced SVGs.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 5.
- 2026-12-14: `planned` → `active`; started in sprint 5 (T-030).
- 2026-12-14: `active` → `realized`; three derivatives ship (27 kB), sécurité fallback documented, 205 tests passed at a20636c.
