Finalized - DO NOT EDIT

# Sprint 5 Build Plan

## Intents
- [INT-0013](../../../intents/INT-0013-supplied-artwork.md) — state: planned; acceptance criteria covered: 1–5.
- [INT-0014](../../../intents/INT-0014-motion.md) — state: planned; acceptance criteria covered: 1–5.
- [INT-0012](../../../intents/INT-0012-institutional-design.md) — state: realized; reinforced: the motion stays in the same restrained register.

## Schema Tree
- Sprint Goal: use the supplied artwork where it is good, and add quiet motion
  - Artwork
    - T-030: build the brand derivative pipeline and assets
    - T-031: integrate the marks and keep the sécurité fallback explicit
  - Motion
    - T-032: add the reveal system and the hero entrance
  - Knowledge
    - T-033: publish the feature-status audit and close the sprint

## Execution Sequence

### T-030: Build the brand derivative pipeline
- **Intent:** [INT-0013](../../../intents/INT-0013-supplied-artwork.md)
- **Touches:** `public/brand/*`, `scripts/build-brand-assets.sh`, `scripts/postbuild.mjs`, `scripts/check-export.mjs`, `src/content/brand.ts`, `tests/unit/brand-assets.test.ts`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0013 criteria 3 and 5 (asset budget, sources kept).
- **Success criterion (EARS):**
  - **WHEN** the derivative files are listed, **THEN** each **SHALL** be under 40 kB and named with its intrinsic size.
  - **WHEN** `npm run build` finishes, **THEN** `out/brand/` **SHALL** exist and `out/logo/` **SHALL NOT**.
  - **WHEN** `check:export` runs, **THEN** it **SHALL** fail if a source JPEG/SVG ships, and **SHALL** verify each declared derivative exists.
  - **WHEN** the pipeline script runs twice, **THEN** it **SHALL** produce byte-identical output.
- **Notes:** The script uses Inkscape for rasterisation and ImageMagick for WebP; it is a maintainer tool, not part of `npm run build`. Crops: group emblem `90 20 850 700` (background path removed), immobilier `350 100 360 340`, foundation full canvas displayed in a circle.

### T-031: Integrate the marks
- **Intent:** [INT-0013](../../../intents/INT-0013-supplied-artwork.md)
- **Touches:** `src/components/brand/ArtworkMark.tsx`, `src/components/brand/Wordmark.tsx`, `src/components/brand/EntityMark.tsx`, `src/components/home/EntityGrid.tsx`, `src/components/entity/EntityHero.tsx`, `src/app/[locale]/about/page.tsx`, `tests/unit/ui.test.tsx`, `tests/unit/home.test.tsx`, `tests/unit/entities.test.tsx`
- **Depends on:** T-030
- **Acceptance criterion:** INT-0013 criteria 1, 2 and 4.
- **Success criterion (EARS):**
  - **WHEN** the header renders, **THEN** it **SHALL** show the group emblem at 44 px with the wordmark text beside it, and one accessible name for the home link.
  - **WHEN** an entity card renders for `immobilier` or `foundation`, **THEN** it **SHALL** show that entity's derivative with `width`/`height` and `loading="lazy"`, and **SHALL** hide it from assistive technology because the card names the entity.
  - **WHEN** the `securite` card renders, **THEN** it **SHALL** keep the typographic mark and the code **SHALL** carry the reason.
  - **WHEN** the atelier image fails to load, **THEN** the adjacent text **SHALL** still identify the entity.
- **Notes:** `ArtworkMark` takes `src`, `width`, `height`, `alt?` and `decorative?`; it prefixes with `withBasePath` and sets `decoding="async"`.

### T-032: Add the reveal system and the hero entrance
- **Intent:** [INT-0014](../../../intents/INT-0014-motion.md)
- **Touches:** `src/components/motion/Reveal.tsx`, `src/app/globals.css`, `src/components/home/Hero.tsx`, `src/app/[locale]/page.tsx`, `src/components/home/EntityGrid.tsx`, `src/app/[locale]/projects/page.tsx`, `tests/unit/motion.test.tsx`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0014 criteria 1–5.
- **Success criterion (EARS):**
  - **WHEN** the page is rendered without JavaScript, **THEN** `Reveal` **SHALL** render children with no hidden attribute or inline opacity.
  - **WHEN** `Reveal` mounts with an `IntersectionObserver`, **THEN** it **SHALL** mark itself pending, reveal on first intersection and stop observing.
  - **WHEN** the observer is unavailable, **THEN** it **SHALL** reveal immediately.
  - **WHEN** `prefers-reduced-motion: reduce` matches, **THEN** CSS **SHALL** remove the transform and transition, and the hero entrance **SHALL** be disabled.
  - **WHEN** the hero renders, **THEN** its four elements **SHALL** use staggered animation delays totalling at most 400 ms.
- **Notes:** A 1.2 s failsafe reveals everything if no observer callback arrives. Print media forces visibility. The reveal observes with `rootMargin: "0px 0px -12% 0px"` and `threshold: 0.15`.

### T-033: Publish the feature-status audit and close
- **Intent:** [INT-0013](../../../intents/INT-0013-supplied-artwork.md), [INT-0014](../../../intents/INT-0014-motion.md)
- **Touches:** `docs/FEATURE_STATUS.md`, `docs/BRAND_ASSETS.md`, `docs/SUMMARY.md`, `README.md`, `docs/sprints/s5/sprint-tests/*`
- **Depends on:** T-030, T-031, T-032
- **Acceptance criterion:** the sprint's verification and the client's question about scope.
- **Success criterion (EARS):**
  - **WHEN** the audit is read, **THEN** it **SHALL** list every vision feature with a status (delivered, partial, blocked, out of scope) and **SHALL** compute the percentages from that table rather than asserting a number.
  - **WHEN** the brand document is read, **THEN** it **SHALL** list the four sources, their derivatives, crops and the sécurité limitation.
  - **WHEN** `npm test`, `typecheck`, `check:export`, `check:live` run, **THEN** all **SHALL** pass.
- **Notes:** The audit is the honest answer to "how much is implemented"; the percentage is derived by counting rows, and the denominator is stated explicitly so the client can challenge it.

## Test Plan Reference
The matching verification contract is in [`test-plan.md`](test-plan.md).
