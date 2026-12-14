# Sprint 2 — End-to-End Test Record

## Scope
Two export suites, serialised by a cross-process lock, plus the export verifier
script.

| Suite | Build it asserts against | Routes |
| --- | --- | --- |
| `tests/e2e/static-export.test.ts` | default (`SITE_URL` unset) | 20 routes + 404 |
| `tests/e2e/base-path-export.test.ts` | `NEXT_PUBLIC_BASE_PATH=/akok` | same tree, prefixed |

## Commands
```bash
npx vitest run tests/e2e
npm run build && npm run check:export
SITE_URL=https://example.org npm run build && \
  npm run check:export -- --site-url https://example.org
```

## Result

### Default export suite — 16 tests, pass
- Both locale trees exist; entity, legal, project and updates pages exist.
- `.nojekyll`, `404.html`, `sitemap.xml` and `robots.txt` exist.
- Sitemap lists every exported route exactly once.
- `robots.txt` allows crawling and contains no absolute `Sitemap:` line while
  `SITE_URL` is unset.
- Canonical and `hreflang` (`en`, `fr`, `x-default`) are present on sampled
  pages and every alternate target resolves on disk.
- No image-optimizer URLs survived.
- Every internal `href`/`src` resolves to a file in `out/`.
- All 20 routes serve over HTTP with the right `lang` and exactly one `h1`.
- Language switch round-trips between `/en/securite/` and `/fr/securite/`.

### Base-path export suite — 4 tests, pass
- Every internal link starts with `/akok/`.
- Every link resolves on disk after stripping the prefix.
- Sitemap `<loc>` entries carry the prefix, and the sampled canonical is
  `/akok/en/projects/`.
- Every sitemap entry resolves on disk.

### Export verifier
```
check-export: OK — 24 HTML files, 20 routes, root-relative, no origin
              (sitemap: 20 URLs; robots: no origin)
check-export: OK — 24 HTML files, 20 routes, root-relative,
              origin https://example.org (sitemap: 20 URLs; robots: sitemap advertised)
```

## C-002 closure evidence
The Sprint 0 critique recorded that the base-path block rebuilt `out/` inside
the default-build file and depended on file ordering. That is now structural:

1. The base-path assertions live in their own file.
2. Both suites take a cross-process lock (`tests/e2e/export-lock.ts`) before
   building; the base-path suite restores a default build before releasing it.
3. The lock carries the owner PID and is reclaimed only when that process is
   gone, so an interrupted run cannot wedge later ones.
4. A full parallel `npx vitest run` (17 files, 137 tests) passes with both
   export suites running concurrently, which was the failure mode the caveat
   described.

The first attempt at this sprint did fail exactly that way: the lock unit test
released the shared lock while a build was running, producing `Another next
build process is already running`. The unit test now uses a private lock
directory (`AKOK_EXPORT_LOCK_DIR`), and the failure is recorded here because it
is the evidence that the guard is real.

## Reference-image exclusion
`public/logo/` holds the client's reference images. `scripts/postbuild.mjs`
prunes `out/logo/`, and `check-export` fails if any `logo/*.jpg|png` ships. The
default build reports no such files.
