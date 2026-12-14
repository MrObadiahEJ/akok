# Brand assets

**Status:** derivatives shipped in Sprint 5; official vector masters still pending.
**Sources:** client-supplied traced SVGs in `public/logo/`, delivered 2026-12-14.
**Shipped derivatives:** `public/brand/`.

## 1. Sources and decisions

| Source (client) | Trace quality | Shipped derivative | Decision |
| --- | --- | --- | --- |
| `akok-group.svg` (87 kB, 1024²) | Good emblem and lockup; includes a full-canvas white background | `akok-group-mark-128.webp` | Remove the background path, crop to the emblem `90 20 850 700`, render 128 px. The lockup text is replaced by the typographic wordmark so the header stays crisp and translatable. |
| `akok-immobilier-investissement.svg` (10.5 kB) | Clean emblem and wordmark, but the trace carries the office photograph | `akok-immobilier-192.webp` | Crop to `350 100 360 340`; the building is excluded and the plate is nearly white, so it reads as an official mark. |
| `akok-fondation.svg` (2.49 MB, 15 717 elements) | Faithful badge; black corners from the reference background | `akok-fondation-192.webp` | Optimise with svgo, render 192 px, display in a circular plate so the corners are clipped. 2.49 MB is not shippable. |
| `akok-securite.svg` (122 kB) | Transparent badge; the officer reads clearly, the arched "AKOK SÉCURITÉ" lettering is faint at small sizes | `akok-securite-192.webp` | Trim to the badge and centre it on a square canvas. The client asked for the supplied badge to be used in the interface. |

## 2. Why the interface ships WebP, not the SVGs

The client asked for vector artwork. The traces are vector, but:

- the foundation badge is **2.49 MB** of paths — on a mobile-first site in
  Cameroon, where data cost matters, that is not a defensible download for a
  48 px mark;
- two of the four traces include the reference render's background (white panel,
  office photograph, black corners), which has to be cropped or masked anyway;
- at the sizes used (44–48 px, 2× = 88–96 px) a 192 px WebP is pixel-crisp, and
  the total for all four derivatives is **~39 kB** instead of **~2.7 MB**.

The SVG masters stay in the repository and remain the source of truth. Swapping
a derivative for a vector file when official masters arrive is a one-line change
in `src/content/brand.ts`.

## 3. Files

| File | Intrinsic size | Weight | Used by |
| --- | --- | --- | --- |
| `public/brand/akok-group-mark-128.webp` | 128 × 106 | ~1.2 kB | Reference derivative, reserved for editorial use |
| `public/brand/akok-immobilier-192.webp` | 192 × 182 | ~3.8 kB | Entity card and hero |
| `public/brand/akok-securite-192.webp` | 192 × 192 | ~11.6 kB | Entity card and hero |
| `public/brand/akok-fondation-192.webp` | 192 × 192 | ~22 kB | Entity card and hero (circular) |
| `public/logo/*.svg` | — | 10 kB – 2.5 MB | Masters only; **pruned from the export** |

## 4. Rebuilding

```bash
bash scripts/build-brand-assets.sh
```

Requires Inkscape and ImageMagick; it is a maintainer tool and is not part of
`npm run build`. The script is idempotent (same input, same bytes) and records
the exact crops in comments.

`scripts/postbuild.mjs` removes `out/logo/`, and `scripts/check-export.mjs` fails
if any source file reaches the export or if a declared derivative is missing.

## 5. Accessibility

- Every mark is `aria-hidden="true"` because adjacent text always names the
  entity or the group; the home link keeps a single accessible name.
- Intrinsic `width`/`height` prevent layout shift; `loading="lazy"` keeps marks
  below the fold out of the critical path.
- The header and footer use the interface-reference monogram (`Monogram`) rather
  than a raster crop, so the gold letterform and its dark outline stay crisp at
  every density. The traced group emblem remains available for editorial use.
- Entity marks sit on a fixed light plate (`--brand-plate`) in both themes,
  because the supplied traces were drawn for a white or black canvas.

## 6. What the client must supply

1. Official vector masters (AI, EPS, PDF or a clean SVG) for the four marks.
2. Confirmation that the traces may be used publicly until then.
3. A cleaner sécurité master if available: the supplied trace is in use, but its
   arched lettering is faint at 48 px.
4. Usage rules: clear space, minimum size, single-colour variants, and whether a
   monochrome version exists for print and embroidery.
