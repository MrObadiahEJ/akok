# Sprint 0 — End-to-End Test Results

- **Head SHA:** `3f0bea36433ee6c30940f0395770ebea808c4cbb`
- **Command:** `npm run test:e2e`
- **Environment:** Vitest 5.1.2 (node environment), real `npm run build` exports, local static HTTP server
- **Result:** 13 passed / 0 failed / 13 total
- **Exports exercised:** default (root-relative) and `NEXT_PUBLIC_BASE_PATH=/akok`

| Test | Intent | Observable | Result |
| --- | --- | --- | --- |
| `test_build_produces_static_export` | INT-0001 AC1 | `npm run build` exits 0; `out/en/index.html` is a non-trivial document | pass |
| `test_export_contains_both_locale_trees` | INT-0005 AC1 | `out/en/index.html` and `out/fr/index.html` exist | pass |
| `test_export_contains_entity_pages` | INT-0002 AC2 | six entity HTML files exist | pass |
| `test_export_contains_legal_pages` | INT-0004 AC1 | four privacy/legal HTML files exist | pass |
| `test_export_contains_nojekyll` | INT-0005 AC3 | `out/.nojekyll` exists after postbuild | pass |
| `test_export_has_no_image_optimizer_urls` | INT-0001 AC1 | no generated HTML references `/_next/image` | pass |
| `test_default_build_has_no_duplicated_prefix` | INT-0005 AC1 | home links use `/en/`, never `/en/en` or `//en` | pass |
| `test_export_internal_links_resolve` | INT-0005 AC1 | every internal `href`/`src` in 20 HTML files resolves inside `out/` | pass |
| `test_static_site_serves_all_routes` | INT-0001 AC1, AC2 | 16 localized routes return 200, correct `lang`, exactly one `h1` | pass |
| `test_pages_render_localized_navigation` | INT-0001 AC2 | EN page shows "Home/About"; FR page shows "Accueil/À propos" | pass |
| `test_language_switch_round_trip` | INT-0001 AC2 | `/en/securite/` → `/fr/securite/` → `/en/securite/` | pass |
| `test_base_path_build_prefixes_internal_links` | INT-0005 AC1 | every internal URL starts with `/akok/`; no bare `/en/` remains | pass |
| `test_base_path_export_internal_links_resolve` | INT-0005 AC1 | all `/akok/`-prefixed internal links resolve inside `out/` | pass |

## Method

1. `beforeAll` runs a real production build, then starts a Node HTTP server that
   serves `out/` with directory-index handling and a `404.html` fallback.
2. Static assertions read the generated files; behavioural assertions fetch
   routes over HTTP and parse the served HTML.
3. The base-path block runs a second build with `NEXT_PUBLIC_BASE_PATH=/akok`
   and restores a default build afterwards.

## Observations

- The export emits 20 HTML documents: 16 public routes, the root redirect stub,
  the custom 404 and Next's internal not-found artifact.
- The metadata `alternate` links initially bypassed `basePath`; the export test
  caught it and `withBasePath` was applied in the locale layout metadata.
- `next/link` normalizes trailing slashes differently in jsdom (no config) and
  in the export (trailing slash), which is why the unit assertion and the HTTP
  assertion expect different href spellings. Both were verified against real
  output rather than assumed.
