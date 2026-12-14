# INT-0006 — Official brand artwork integration

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0006
- **State:** deferred
- **Work evidence:** [T-010 build plan](../sprints/s1/sprint-plans/build-plan.md#t-010-reconstruct-the-akok-group-mark), [T-011 build plan](../sprints/s1/sprint-plans/build-plan.md#t-011-reconstruct-the-three-entity-marks), [T-012 build plan](../sprints/s1/sprint-plans/build-plan.md#t-012-adopt-the-marks-across-the-interface), [T-013 build plan](../sprints/s1/sprint-plans/build-plan.md#t-013-add-icons-manifest-and-metadata), [T-014 build plan](../sprints/s1/sprint-plans/build-plan.md#t-014-document-the-brand-system-and-reconcile-the-tests)
- **Completion evidence:** none
- **Code evidence:** none
- **Test evidence:** [test plan](../sprints/s1/sprint-plans/test-plan.md)
- **Documentation evidence:** [Brand assets](../BRAND_ASSETS.md) (created in T-014)

## Intent
Replace the provisional typographic placeholders with production-ready vector
interpretations of the four brand marks the client supplied on 2026-12-14:
AKOK GROUP, AKOK Immobilier & Investissement, AKOK Sécurité and the Love and
Justice Foundation. The client asked for the same objects and elements as the
reference images, regenerated as SVG "for clarity and precision in the app".

The references are raster promotional renders. The deliverable is a clean,
hand-built vector system derived from them — not a bitmap trace and not a new
brand direction. Where a reference depends on painterly rendering (the security
officer portrait, the engraved hands), the vector keeps the recognisable object
and composition while simplifying shading to flat colour and line work that
survives 24 px rendering.

## Hard boundary
The artwork is client-supplied. Vectorising it does not confirm a corporate
fact: the reconstructed text is exactly the text in the reference files. No new
service, licence, partner, address or claim may be introduced by the artwork,
and the pending-confirmation policy of INT-0002 still governs page copy.

## Acceptance criteria
1. A vector asset exists for the group mark and for each of the three entity
   marks, authored as SVG under `public/brand/`, with no raster fallback used by
   the interface.
2. The group header and footer render the group emblem and wordmark, and every
   entity card and entity hero renders that entity's own emblem.
3. Artwork is delivered through React components with correct intrinsic
   dimensions, an accessible name where the mark conveys identity, and
   `aria-hidden` where the adjacent text already names the entity.
4. A favicon, an app icon and a web manifest exist, resolve through
   `withBasePath`, and the static export contains them.
5. The marks remain legible at 24–48 px and do not regress WCAG contrast in the
   surrounding chrome; the two-tone iridescent gradients keep a dark base so
   white-on-mark or mark-on-paper use stays distinguishable.
6. `docs/BRAND_ASSETS.md` records the reference files, the reconstruction
   decisions, the extracted palette and the outstanding client confirmation
   (ownership, official vector files, usage rules).

## Rationale
The client now has artwork, which was the blocker recorded in Book of Intent §3.5
and milestone M5. A vector system scales for retina displays, prints, favicons
and future sub-brands, and it removes the placeholder letter boxes that made the
first release look unfinished. Building the marks as components rather than
`<img>` tags lets each context choose the right level of detail and lets the
mark inherit `currentColor` where appropriate.

## Alternatives
- **Use the supplied JPEGs directly:** rejected. They are rectangular
  promotional compositions on white or photographic backgrounds, they carry
  visible compression and drop shadows, and the entity references embed a
  background scene (office facade, checkered transparency) that cannot be
  cropped cleanly for a 40 px header slot.
- **Automatic bitmap trace (potrace/Inkscape):** rejected as the primary method.
  The gradient renders produce thousands of nodes and muddy edges, and the
  result is neither editable nor small. A trace may still guide silhouette
  proportions during authoring.
- **Keep typographic placeholders and wait for official vector files:**
  rejected because the client explicitly asked for the reconstruction now and
  accepts it as an improvement over letter boxes.

## Consequences
- The marks are interpretations, not the official master artwork. When the
  client supplies vector masters, replace the files under `public/brand/` and
  keep the component API unchanged.
- The Foundation and Sécurité marks simplify illustration into flat vector; the
  client should confirm the simplification is acceptable for print and signage.
- Entity accent tokens move from provisional generic colours to palette values
  sampled from the references (navy/ochre, navy/yellow/silver, green/red).

## Transition history
- 2026-12-14: created as `proposed` after the client supplied four reference
  images under `public/logo/` and asked for SVG reconstruction.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 1 with the build plan above.
- 2026-12-14: `planned` → `deferred`; the client paused the vector reconstruction during sprint 1 and asked the team to return to it when the official artwork is revisited.
