# Client reference images

These four files are the client's brand references, supplied on 2026-12-14:

| File | Entity | Notes |
| --- | --- | --- |
| `akok-group.jpg` | AKOK GROUP | Iridescent triangular "A" over an AKOK / GROUP serif lockup |
| `akok-immobilier-investissement.jpg` | Immobilier & Investissement | Shield frame with ochre segments, upward arrow, roof, key, building |
| `akok-securite.jpg` | Sécurité | Silver seal, arched lettering, navy shield, officer holding a ball |
| `akok-fondation.jpg` | Love and Justice Foundation | Green-ring badge, arched lettering, shackled hands, red heart, LJF |

They are **provenance and design reference**, not site assets:

- They are promotional raster renders, some with a photographic or transparency
  background, and cannot be cropped cleanly for a 40 px header slot.
- `scripts/postbuild.mjs` removes `out/logo/`, and `scripts/check-export.mjs`
  fails if any `logo/*.jpg|png` reaches the export.
- The vector reconstruction was started (INT-0006) and paused at the client's
  request. That intent is `deferred`; it resumes when the client wants the
  artwork work picked up or supplies official vector masters.

Do not reference these files from components. When the marks are rebuilt, the
derived SVGs belong under `public/brand/`, not here.
