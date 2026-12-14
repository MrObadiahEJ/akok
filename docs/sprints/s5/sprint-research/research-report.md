# Sprint 5 Research Report

## Intents Reviewed
- [INT-0013 — Supplied artwork integration](../../../intents/INT-0013-supplied-artwork.md) — created; relevance: defines which of the four traced SVGs ship, how they are cropped and how weight is controlled; current state: proposed.
- [INT-0014 — Restrained motion layer](../../../intents/INT-0014-motion.md) — created; relevance: defines the three motion behaviours, the no-JS fallback and the reduced-motion contract; current state: proposed.
- [INT-0012 — Institutional design direction](../../../intents/INT-0012-institutional-design.md) — existing, realized; relevance: the register the motion must match (Tata/Emaar/Securitas/Televerde restraint); current state: realized.
- [INT-0006 — Official brand artwork integration](../../../intents/INT-0006-brand-artwork.md) — existing, **deferred**; relevance: the original reconstruction intent; INT-0013 delivers the usable slice of it without reopening the full reconstruction.
- [INT-0001 — Bilingual platform foundation](../../../intents/INT-0001-bilingual-platform-foundation.md) — existing, realized; relevance: base-path handling for every new asset and the accessibility commitments the motion must respect.

## 1. Sprint Goal
Put the client's own artwork into the interface where the trace is good, state
plainly where it is not, and add a small, dependency-free motion layer that
respects reduced motion and keeps the site readable without JavaScript.

## 2. Existing Code Survey
| File | Relevance | Notes |
|------|-----------|-------|
| `public/logo/akok-group.svg` | high | 87 kB trace, 1024², first path is a full-canvas background; emblem crops cleanly to `90 20 850 700` |
| `public/logo/akok-immobilier-investissement.svg` | high | 10.5 kB; emblem + AKOK wordmark crop cleanly to `350 100 360 340`; the rest is the office photograph |
| `public/logo/akok-fondation.svg` | high | 2.49 MB, 15 717 elements; badge is faithful but the reference corners are black |
| `public/logo/akok-securite.svg` | high | 122 kB; badge ring lost and the arched lettering is illegible |
| `public/logo/*.jpg` | medium | The original references; already excluded from the export by `postbuild` |
| `scripts/postbuild.mjs` | high | Prunes `out/logo/`; must keep `out/brand/` |
| `scripts/check-export.mjs` | high | Asserts reference images never ship; will assert derivatives do |
| `src/components/brand/Wordmark.tsx`, `EntityMark.tsx` | high | The components to change; currently typographic |
| `src/components/home/EntityGrid.tsx`, `entity/EntityHero.tsx` | high | Mark slots at 48 px and hero scale |
| `src/app/globals.css` | high | Home of the motion CSS and the reduced-motion media query |
| `src/app/[locale]/layout.tsx` | medium | Could preload the header mark; decided against for now |

## 3. External Sources
- [MDN — IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver) — the observer used for one-time reveal.
- [web.dev — `prefers-reduced-motion`](https://web.dev/articles/prefers-reduced-motion) — the reduction contract and the "don't hide content behind JS" warning.
- [MDN — CSS `translate` property](https://developer.mozilla.org/en-US/docs/Web/CSS/translate) — animating a compositor-friendly property without touching layout.
- [web.dev — Optimize images / WebP](https://web.dev/articles/uses-webp-images) — why derivatives are WebP at 2× display size.
- [ImageMagick — WebP](https://imagemagick.org/script/webp.php) — the local conversion path used to produce the derivatives.

## 4. Risks, Unknowns, Dependencies
- **Risk:** hiding sections until observation can strand content if the observer never fires (tall sections, print, bots). Mitigation: hidden state applied by JS only after mount, a 1.2 s failsafe timer that reveals everything, and a print media rule that forces visibility.
- **Risk:** the group emblem is dark navy and may vanish on the dark footer. Mitigation: the footer keeps the light-tone typographic wordmark and uses the emblem on a paper-coloured plate, or the emblem is omitted there; decided by measurement, not assumption.
- **Risk:** cropped derivatives look like unofficial marks. Mitigation: the brand document states they are derivatives of client traces, and the entity name is always adjacent as text.
- **Unknown:** whether the client considers the sécurité trace acceptable. Mitigation: the sprint keeps it out of the UI and names exactly what is wrong, so the client can supply a better file.
- **Dependency:** Inkscape and ImageMagick are used offline to produce the derivatives; the committed assets are static and the build needs neither.

## 5. Recommended Approach
Produce `public/brand/` derivatives: the group emblem at 128 px, immobilier and
foundation plates at 192 px, all WebP, each under 40 kB. Keep the four source
SVGs in `public/logo/` as masters and keep pruning them from the export. Add an
`ArtworkMark` component that renders the derivative with explicit dimensions and
either an accessible name or `aria-hidden`. Replace the header/footer tile with
the group emblem, the immobilier and foundation cards with their marks, and leave
the sécurité card typographic. Then add `Reveal` plus a hero entrance in
`globals.css`, both gated on `prefers-reduced-motion`.

## Artifacts
- `research-report.md` (this file) — sprint 5 provenance.
- Measured before planning: emblem legible at 48 px on light and dark; immo crop
  `350 100 360 340` clean; sécurité arch text illegible in every crop that keeps
  the officer's head.

## Budget Override
Not required: the code survey lists 11 files (limit 20) and the source list has
5 entries (limit 5).
