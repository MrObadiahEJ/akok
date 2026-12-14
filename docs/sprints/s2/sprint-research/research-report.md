# Sprint 2 Research Report

## Intents Reviewed
- [INT-0007 — Project and updates pages](../../../intents/INT-0007-projects-and-updates.md) — created; relevance: defines the two deferred IA pages, their empty-state policy and their navigation entry points; current state: proposed.
- [INT-0008 — Discoverability and verification hardening](../../../intents/INT-0008-discoverability.md) — created; relevance: defines sitemap, robots, canonical/hreflang and the two Sprint 0 test concerns this sprint closes; current state: proposed.
- [INT-0002 — Group identity experience](../../../intents/INT-0002-group-identity-experience.md) — existing, realized; relevance: supplies the entity and initiative content the project page aggregates, and its pending-fact boundary still governs every sentence; current state: realized.
- [INT-0001 — Bilingual platform foundation](../../../intents/INT-0001-bilingual-platform-foundation.md) — existing, realized; relevance: the typed dictionaries, route modules, metadata template and static export that the new routes and metadata extend; current state: realized.
- [INT-0005 — GitHub Pages delivery](../../../intents/INT-0005-github-pages-delivery.md) — existing, realized; relevance: base-path handling and export verification that sitemap, robots and canonical URLs must respect; current state: realized.

## 1. Sprint Goal
Add the project and updates routes in both languages, wire them into navigation
and the sitemap, and close the two accepted test concerns (C-002, C-004) while
emitting canonical, `hreflang` and crawler files that stay correct with and
without a base path. No new corporate fact may enter the site: the project page
only reorganises initiatives the brief already describes and keeps every
"proposal" label.

## 2. Existing Code Survey
| File | Relevance | Notes |
|------|-----------|-------|
| `src/app/[locale]/page.tsx`, `src/components/home/UpdatesPreview.tsx` | high | The homepage promises updates; the preview currently has nowhere to link |
| `src/content/entity-pages.ts` | high | Holds the two initiatives (housing, prison agriculture) and their proposal points; the project page should derive from it, not duplicate it |
| `src/content/site.ts` | high | Route table and `entityIds`; new `/projects/` and `/news/` routes belong here |
| `src/components/layout/NavLinks.tsx`, `MobileMenu.tsx`, `Footer.tsx` | high | Navigation and footer columns must accept two new items without crowding |
| `src/i18n/dictionaries/en.ts`, `fr.ts` | high | All copy for the new pages; parity is a typecheck error and a test failure |
| `src/app/[locale]/layout.tsx` | high | Metadata template and current `alternates.languages`; canonical and `x-default` are added here and per page |
| `src/app/[locale]/*/page.tsx` | medium | Each page's `generateMetadata` needs canonical and alternates for its own route |
| `next.config.ts` | medium | `output: 'export'`, `trailingSlash`, base-path wiring that metadata routes must copy |
| `tests/unit/home.test.tsx`, `tests/unit/entities.test.tsx` | high | Assert navigation counts and initiative copy; new routes and links shift those expectations |
| `tests/e2e/static-export.test.ts` | high | Dual-build suite; the base-path block currently rebuilds inside the same file (C-002) |
| `tests/unit/legal.test.tsx` | medium | Holds the current content-guard denylist assertions (C-004) |
| `scripts/check-export.mjs` | high | Export verifier; must accept and check `sitemap.xml`, `robots.txt` and the new routes |
| `docs/DEPLOYMENT.md`, `README.md` | medium | Must document `SITE_URL` and the new routes |

## 3. External Sources
- [Next.js — `sitemap.xml` metadata file](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) — `sitemap.ts` route generation and how it behaves under static export with `output: 'export'`.
- [Next.js — `robots.txt` metadata file](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots) — `robots.ts` output and base-path behaviour.
- [Google Search Central — Localized versions of your pages](https://developers.google.com/search/docs/specialty/international/localized-versions) — reciprocal `hreflang` requirements including `x-default`.
- [Google Search Central — Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) — absolute vs relative canonicals and same-URL consistency.
- [Schema.org — WebSite](https://schema.org/WebSite) — the only structured-data type used (no organisation identity claims).

## 4. Risks, Unknowns, Dependencies
- **Risk:** canonical URLs need an origin, and no domain is confirmed. Mitigation: `SITE_URL` is optional; when unset, pages emit no absolute canonical and the sitemap stays relative, which is valid XML and honest.
- **Risk:** a sitemap that is hand-maintained will drift. Mitigation: generate it from the same route modules that drive navigation, and assert in tests that every exported HTML route appears exactly once.
- **Risk:** new copy can accidentally assert a fact. Mitigation: derive project entries from `entity-pages.ts` initiatives rather than writing new claims, and extend the content guard with a positive registry check.
- **Risk:** closing C-002 by changing test structure could hide a real base-path regression. Mitigation: keep both builds and both link-integrity assertions; only isolate the mutation and restore deterministically.
- **Unknown:** whether the client wants an RSS/Atom feed. Mitigation: out of scope; recorded as an open question in the Book.
- **Dependency:** no new packages. Everything uses Next.js metadata routes and Node's filesystem in tests.

## 5. Recommended Approach
Primary: extend `src/content/site.ts` with `projects` and `news` routes; add
`src/content/projects.ts` that derives entries from `entityPages` initiatives and
adds only structural metadata (entity, status key, outstanding items); add
`src/content/updates.ts` with an empty array and a typed `Update` shape so a
first item renders through the same component. Add the two pages, dictionary
entries, nav and footer items, homepage links. Then add `src/app/sitemap.ts` and
`src/app/robots.ts` driven by the route modules and `SITE_URL`, per-page
canonical/alternate metadata, and a `WebSite` JSON-LD block without
organisation claims. Finally, split the base-path build into its own test file
with deterministic restore, and add the approved-claims registry test.

Alternative considered: a single `/projects` page that also lists updates.
Rejected: the vision treats projects (what the group is building) and news (what
changed) as different reader intents, and merging them would force proposal
labels and dated posts into one list.

## Artifacts
- `research-report.md` (this file) — sprint 2 provenance.

## Budget Override
Not required: the code survey lists 13 files (limit 20) and the source list has
5 entries (limit 5).
