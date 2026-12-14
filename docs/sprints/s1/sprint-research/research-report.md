# Sprint 1 Research Report

## Intents Reviewed
- [INT-0006 — Official brand artwork integration](../../../intents/INT-0006-brand-artwork.md) — created; relevance: defines the SVG reconstruction of the four client-supplied marks and their integration into the chrome and entity pages; current state: proposed.
- [INT-0002 — Group identity experience](../../../intents/INT-0002-group-identity-experience.md) — existing, realized; relevance: the entity cards, heroes and about page are the surfaces that must now show real marks, and its pending-facts boundary still applies; current state: realized.
- [INT-0001 — Bilingual platform foundation](../../../intents/INT-0001-bilingual-platform-foundation.md) — existing, realized; relevance: design tokens, base-path handling, metadata and the static-export constraints govern where and how icons may be referenced; current state: realized.

## 1. Sprint Goal
Replace the provisional typographic brand placeholders with a coherent vector
mark system reconstructed from the four client-supplied images, without changing
the approved copy or asserting new corporate facts. The sprint delivers the four
SVG assets, the React mark components, integration in header, footer, entity
cards and entity heroes, favicon/app icons and a manifest, plus brand
documentation for the client's review.

## 2. Existing Code Survey
| File | Relevance | Notes |
|------|-----------|-------|
| `public/logo/akok-group.jpg` (1024×1024) | high | Reference: iridescent 3D triangular A monogram above a serif AKOK / GROUP lockup |
| `public/logo/akok-immobilier-investissement.jpg` (1408×768) | high | Reference: shield frame with ochre segments, upward arrow, roof/key/building elements, navy wordmark |
| `public/logo/akok-securite.jpg` (831×628) | high | Reference: silver circular seal, arched AKOK SÉCURITÉ text, navy shield, officer holding a football |
| `public/logo/akok-fondation.jpg` (640×640) | high | Reference: green-ringed badge, arched LOVE AND JUSTICE FOUNDATION, shackled hands holding a red heart, LJF |
| `src/components/brand/Wordmark.tsx` | high | Current typographic "AK" tile and text; the integration point for the group mark |
| `src/components/brand/EntityMark.tsx` | high | Current initials tile; must become a per-entity vector mark |
| `src/components/layout/Header.tsx`, `Footer.tsx` | high | Consume `Wordmark` in dark and light tone; footer needs a dark-surface-safe mark |
| `src/components/home/EntityGrid.tsx`, `src/components/entity/EntityHero.tsx` | high | Consume `EntityMark` at card and hero scale |
| `src/app/[locale]/layout.tsx` | medium | Metadata currently references `/favicon.svg`; app icons and manifest belong here |
| `src/content/entities.ts` | medium | Provisional accents (`#0b2e59`, `#22303f`, `#14532d`) to be reconciled with sampled palettes |
| `tests/unit/ui.test.tsx`, `tests/unit/entities.test.tsx` | high | Assert the old typographic contract (`no <img>`, initials text); must be rewritten for the SVG contract |
| `scripts/check-export.mjs`, `tests/e2e/static-export.test.ts` | medium | Export integrity checks that must also cover the new assets and icons |

## 3. External Sources
- [W3C — SVG 2](https://www.w3.org/TR/SVG2/) — element, gradient and `role`/`title` semantics used by the hand-authored marks.
- [W3C WAI — SVG Accessibility](https://www.w3.org/WAI/GL/wiki/Using_SVG_with_role_img_and_aria-label) — the `role="img"` plus accessible-name pattern applied to standalone marks.
- [web.dev — Web app manifest](https://web.dev/articles/add-manifest) — manifest fields and icon sizes used for the installable asset set.
- [Next.js — Metadata files: app icons](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons) — `icon.svg`/`apple-icon` conventions and how they behave with static export.
- [MDN — `preserveAspectRatio`](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/preserveAspectRatio) — controlling mark scaling inside fixed header and card slots.

## 4. Risks, Unknowns, Dependencies
- **Risk:** the references are painterly renders with gradients and drop shadows. Mitigation: reconstruct silhouette and composition with flat fills and two-step gradients; simplify the officer and hands to line-and-flat illustration; record the simplification in `docs/BRAND_ASSETS.md`.
- **Risk:** a mark that looks close but not identical may be mistaken for the official master. Mitigation: INT-0006 and the brand document label the files as vector interpretations pending client approval of masters.
- **Risk:** the previous `Wordmark`/`EntityMark` tests encode the placeholder contract. Mitigation: update unit tests to assert the new accessible-name and `aria-hidden` behaviour in the same task that changes the components.
- **Risk:** inlining four detailed SVGs in every page increases HTML weight. Mitigation: the header/footer use the compact group mark; entity pages use the entity mark once; detailed badges (Sécurité, Foundation) are capped at a few kilobytes each and referenced as components, not duplicated as `<img>` data.
- **Unknown:** whether the client owns unrestricted rights to the artwork source. Mitigation: recorded as an open client question; not a launch blocker for a private review build.
- **Dependency:** no new npm packages. SVG authoring, optimisation and PNG icon rendering use the local toolchain (`inkscape`, `Pillow`) at build time only; the committed assets are static.

## 5. Recommended Approach
Author four standalone SVGs and two compact marks under `public/brand/`,
deliberately structured so the geometric marks are hand-built paths and the
illustrative marks are layered flat shapes. Expose them through
`src/components/brand/marks.tsx` with a single `Mark` API (size, decorative,
className) and keep `Wordmark`/`EntityMark` as the public components so no page
imports change. Wire the group mark into the header/footer, entity marks into
cards and heroes, add `icon.svg`, `apple-icon.png`, 192/512 manifest icons and
`manifest.webmanifest`, and update metadata, tokens, tests, export checks and
documentation. Keep all copy untouched; the sprint is visual integration, not an
editorial change.

Alternative considered: keep `<img>` references and put the SVGs in `public/`
only. Rejected because the header needs `currentColor`/tone variants, the
decorative/textual distinction must be controlled per context, and inline
components avoid an extra request for above-the-fold chrome.

## Artifacts
- `research-report.md` (this file) — sprint 1 provenance.
- Reference images under `public/logo/` are retained as provenance and are not
  shipped in the export.

## Budget Override
Not required: the code survey lists 12 files (limit 20) and the source list has
5 entries (limit 5).
