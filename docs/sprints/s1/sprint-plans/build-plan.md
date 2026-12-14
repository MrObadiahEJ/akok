Finalized - DO NOT EDIT

# Sprint 1 Build Plan

## Intents
- [INT-0006](../../../intents/INT-0006-brand-artwork.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5, 6.
- [INT-0002](../../../intents/INT-0002-group-identity-experience.md) — state: realized; acceptance criteria reinforced: 2, 5 (entity surfaces now carry the real marks; decorative artwork stays out of the accessibility tree).
- [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) — state: realized; acceptance criteria reinforced: 4, 5 (tokens, base-path-aware assets, accessible controls).

## Schema Tree
- Sprint Goal: official mark system reconstructed as vector and integrated
  - Artwork
    - T-010: reconstruct the AKOK GROUP mark as SVG and a React component
    - T-011: reconstruct the three entity marks as SVG and React components
  - Integration
    - T-012: adopt the marks in chrome, entity cards, heroes and the about page
  - Surface polish
    - T-013: favicon, app icon, manifest and metadata wiring
  - Assurance
    - T-014: brand documentation, test reconciliation and export verification

## Execution Sequence

### T-010: Reconstruct the AKOK GROUP mark
- **Intent:** [INT-0006](../../../intents/INT-0006-brand-artwork.md)
- **Touches:** `public/brand/akok-group.svg`, `src/components/brand/GroupMark.tsx`, `src/components/brand/Wordmark.tsx`, `src/app/globals.css`, `tests/unit/ui.test.tsx`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0006 criteria 1 and 3 — a vector group mark exists and is exposed through a component with a correct accessible name.
- **Success criterion (EARS):**
  - **WHEN** `public/brand/akok-group.svg` is parsed, **THEN** it **SHALL** be a standalone SVG with a `viewBox`, no `<image>` element and no external reference.
  - **WHEN** `Wordmark` renders without `decorative`, **THEN** the mark **SHALL** expose exactly one accessible name and **SHALL NOT** duplicate the adjacent text in the accessibility tree.
  - **WHEN** `Wordmark` renders with `tone="light"`, **THEN** the wordmark text and the mark **SHALL** use light-surface tokens that keep at least a 4.5:1 contrast ratio on `ink-950`.
  - **WHEN** the mark is rendered at 40 px, **THEN** its silhouette **SHALL** stay inside the `viewBox` with no clipping and no stroke thinner than 1 unit at that scale.
- **Notes:** The reference is an iridescent triangular ribbon "A". Reconstruct the three ribbon arms and the inner counter as explicit paths so the form is editable; express the finish as two linear gradients sampled from the reference (deep indigo base, violet-to-rose sheen). Keep the serif AKOK / GROUP lockup as typography, not as paths, so it stays crisp and translatable to future entity lockups.

### T-011: Reconstruct the three entity marks
- **Intent:** [INT-0006](../../../intents/INT-0006-brand-artwork.md)
- **Touches:** `public/brand/akok-immobilier.svg`, `public/brand/akok-securite.svg`, `public/brand/love-and-justice.svg`, `src/components/brand/EntityMark.tsx`, `src/content/entities.ts`, `tests/unit/ui.test.tsx`, `tests/unit/entities.test.tsx`
- **Depends on:** T-010
- **Acceptance criterion:** INT-0006 criteria 1, 2 and 5 — one vector mark per entity, sampled palettes, legible at small sizes.
- **Success criterion (EARS):**
  - **WHEN** `EntityMark` receives `id="immobilier"`, `"securite"` or `"foundation"`, **THEN** it **SHALL** render that entity's own mark and no other entity's artwork.
  - **WHEN** `EntityMark` is rendered beside entity text, **THEN** the SVG **SHALL** be `aria-hidden` and the caller **SHALL** supply no duplicate accessible name.
  - **WHEN** the entity accent tokens are inspected, **THEN** each **SHALL** equal the dominant brand colour sampled from that entity's reference file and **SHALL** keep text contrast on paper backgrounds.
  - **WHEN** any entity mark is rasterised at 32 px, **THEN** its primary silhouette **SHALL** remain distinguishable from the other two marks.
- **Notes:** Immobilier is geometric (shield frame with ochre segments, upward arrow, roof, key, building) and is hand-authored. Sécurité is a silver seal with arched lettering, a navy shield and an officer holding a ball: reconstruct the seal, shield and lettering geometrically and the officer as simplified flat vector. Foundation is a green-ring badge with arched lettering, shackled hands and a red heart: keep the ring, lettering, chains, heart and hand silhouettes, and reduce the engraving to a limited set of hatching strokes. Arched text uses `textPath` on a circle so it stays editable and legible.

### T-012: Adopt the marks across the interface
- **Intent:** [INT-0006](../../../intents/INT-0006-brand-artwork.md)
- **Touches:** `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `src/components/home/EntityGrid.tsx`, `src/components/entity/EntityHero.tsx`, `src/components/entity/EntityOverview.tsx`, `src/app/[locale]/about/page.tsx`, `tests/unit/chrome.test.tsx`, `tests/unit/home.test.tsx`
- **Depends on:** T-010, T-011
- **Acceptance criterion:** INT-0006 criterion 2 and INT-0002 criterion 5 — every identity surface shows its own mark, and decorative marks stay out of the accessibility tree.
- **Success criterion (EARS):**
  - **WHEN** the header renders, **THEN** it **SHALL** show the group mark at 40 px next to the AKOK GROUP wordmark and **SHALL** keep a single link wrapping both.
  - **WHEN** the footer renders, **THEN** it **SHALL** show the light-tone group lockup without introducing a second accessible name for the same link.
  - **WHEN** the homepage entity grid renders, **THEN** each of the three cards **SHALL** contain exactly one entity mark matching that card's entity id.
  - **WHEN** an entity page renders, **THEN** its hero **SHALL** show the entity mark at hero scale and **SHALL** keep exactly one `h1`.
  - **WHEN** any mark is purely decorative in context, **THEN** it **SHALL** be hidden from assistive technology and **SHALL NOT** appear as an unnamed graphic in the accessibility tree.
- **Notes:** No copy changes. Card and hero layouts already reserve a 48 px mark slot; the new marks fill it without changing the grid. The about page gains the three marks in its confirmed-facts list so the reader can match name to artwork.

### T-013: Add icons, manifest and metadata
- **Intent:** [INT-0006](../../../intents/INT-0006-brand-artwork.md)
- **Touches:** `public/favicon.svg`, `public/brand/icon-192.png`, `public/brand/icon-512.png`, `public/brand/apple-touch-icon.png`, `public/manifest.webmanifest`, `src/app/[locale]/layout.tsx`, `scripts/check-export.mjs`, `tests/unit/deployment.test.ts`, `tests/e2e/static-export.test.ts`
- **Depends on:** T-010
- **Acceptance criterion:** INT-0006 criterion 4 — favicon, app icons and manifest exist and resolve through the base path.
- **Success criterion (EARS):**
  - **WHEN** a locale page is exported, **THEN** its `<head>` **SHALL** reference a favicon, an apple touch icon and the manifest through `withBasePath`.
  - **WHEN** the manifest is parsed, **THEN** it **SHALL** declare `name`, `short_name`, `start_url`, `display`, `background_color`, `theme_color` and 192/512 icons with `sizes` and `type`.
  - **WHEN** `npm run check:export` runs against a base-path build, **THEN** every icon URL declared in the manifest and document head **SHALL** exist on disk.
  - **WHEN** the export is built with `NEXT_PUBLIC_BASE_PATH=/akok`, **THEN** no icon or manifest URL **SHALL** point at the domain root.
- **Notes:** Icons are rendered from the group mark with a paper background so the mark reads on both light and dark browser chrome. `start_url` points at the base-path-aware home route. The manifest stays static; no service worker is added.

### T-014: Document the brand system and reconcile the tests
- **Intent:** [INT-0006](../../../intents/INT-0006-brand-artwork.md)
- **Touches:** `docs/BRAND_ASSETS.md`, `docs/SUMMARY.md`, `README.md`, `docs/BOOK_OF_INTENT.md`, `tests/unit/ui.test.tsx`, `tests/unit/entities.test.tsx`, `tests/unit/chrome.test.tsx`, `tests/e2e/static-export.test.ts`
- **Depends on:** T-010, T-011, T-012, T-013
- **Acceptance criterion:** INT-0006 criterion 6 — the reconstruction, palette and outstanding confirmations are recorded, and no test still asserts the removed placeholder contract.
- **Success criterion (EARS):**
  - **WHEN** `docs/BRAND_ASSETS.md` is read, **THEN** it **SHALL** list each reference file, the vector file derived from it, the palette sampled from it, and the simplification decisions taken.
  - **WHEN** the test suite is searched for the old placeholder contract, **THEN** no assertion **SHALL** require an initials tile or forbid an inline SVG mark.
  - **WHEN** `npm test` runs, **THEN** every unit, integration and end-to-end test **SHALL** pass, including the export integrity checks for the new assets.
  - **WHEN** `npm run typecheck` runs, **THEN** it **SHALL** exit 0.
- **Notes:** The Book of Intent §3.5 and §3.6 change from "no production logo files" to "vector interpretations supplied, official masters still pending". README gains a one-line asset note. This task is the documentation half of INT-0006 and the last commit of the sprint.

## Test Plan Reference
The matching verification contract is in
[`test-plan.md`](test-plan.md). Every task above lands with the tests named
there; no task is complete on implementation alone.
