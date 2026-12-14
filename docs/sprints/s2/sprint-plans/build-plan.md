Finalized - DO NOT EDIT

# Sprint 2 Build Plan

## Intents
- [INT-0007](../../../intents/INT-0007-projects-and-updates.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.
- [INT-0008](../../../intents/INT-0008-discoverability.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.
- [INT-0002](../../../intents/INT-0002-group-identity-experience.md) — state: realized; reinforced: 3, 4 (the project page must not promote a proposal to a fact).
- [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) — state: realized; reinforced: 2, 4 (sitemap, robots and canonicals stay base-path aware).

## Schema Tree
- Sprint Goal: complete the IA and make the export discoverable and provably consistent
  - Content
    - T-015: project portfolio page and content module
    - T-016: updates page, update shape and homepage link
  - Navigation
    - T-017: routes, nav, footer and locale-switch coverage for the new pages
  - Discoverability
    - T-018: sitemap, robots, canonical and hreflang metadata
  - Verification
    - T-019: isolate the base-path build and add the approved-claims registry
  - Closure
    - T-020: documentation, export checks and full-suite verification

## Execution Sequence

### T-015: Build the project portfolio page
- **Intent:** [INT-0007](../../../intents/INT-0007-projects-and-updates.md)
- **Touches:** `src/content/projects.ts`, `src/app/[locale]/projects/page.tsx`, `src/components/project/ProjectCard.tsx`, `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/fr.ts`, `tests/unit/projects.test.tsx`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0007 criteria 2, 4 and 5 — every initiative appears with its entity, objective and proposal status in both languages.
- **Success criterion (EARS):**
  - **WHEN** `/en/projects/` or `/fr/projects/` renders, **THEN** it **SHALL** contain exactly one `h1`, one `main` landmark and one card per initiative defined in the content modules.
  - **WHEN** a card renders, **THEN** it **SHALL** show the initiative title, its entity name, its objective and at least one explicit "proposal, not an approved programme" statement.
  - **WHEN** the page lists outstanding confirmations, **THEN** every item **SHALL** come from that entity's `pending` list and **SHALL NOT** be newly authored prose.
  - **WHEN** the page copy is scanned, **THEN** it **SHALL NOT** contain a budget figure, a delivery date, a partner name, an approval verb in the past tense, or a certification claim.
- **Notes:** `src/content/projects.ts` derives entries from `entityPages[id].initiative` so the project page cannot drift from the entity page. Structural metadata only: entity id, a status key (all `proposal` today), and the pending-confirmation source. A future approved project adds a record with a `status` other than `proposal` and an approval reference.

### T-016: Build the updates page with an honest empty state
- **Intent:** [INT-0007](../../../intents/INT-0007-projects-and-updates.md)
- **Touches:** `src/content/updates.ts`, `src/app/[locale]/news/page.tsx`, `src/components/updates/UpdateList.tsx`, `src/components/home/UpdatesPreview.tsx`, `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/fr.ts`, `tests/unit/updates.test.tsx`, `tests/unit/home.test.tsx`
- **Depends on:** T-015
- **Acceptance criterion:** INT-0007 criteria 3 and 4 — the page is truthful while empty and renders a first item without redesign.
- **Success criterion (EARS):**
  - **WHEN** `updates` is empty, **THEN** the page **SHALL** state that nothing has been published yet, describe what the channel will carry, and offer the contact route — with no dated placeholder entry.
  - **WHEN** an update record exists, **THEN** the page **SHALL** render its date, title, summary and optional entity tag in the active locale.
  - **WHEN** the homepage updates preview renders, **THEN** it **SHALL** link to the current locale's updates page using the same copy key that labels the section.
  - **WHEN** either locale's updates page is exported, **THEN** its metadata title and description **SHALL** be unique to that page.
- **Notes:** `Update` is a typed record (`id`, `date`, `title`/`summary` as `Localized`, optional `entity`). Date formatting uses `Intl.DateTimeFormat` with the locale, so no new dependency. The empty state is the shipping state; it must read as deliberate, not broken.

### T-017: Wire the new routes through navigation and locale switching
- **Intent:** [INT-0007](../../../intents/INT-0007-projects-and-updates.md)
- **Touches:** `src/content/site.ts`, `src/components/layout/NavLinks.tsx`, `src/components/layout/MobileMenu.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/LocaleSwitcher.tsx`, `tests/unit/chrome.test.tsx`
- **Depends on:** T-015, T-016
- **Acceptance criterion:** INT-0007 criterion 1 — both pages are reachable from header, footer and homepage in both locales.
- **Success criterion (EARS):**
  - **WHEN** the header renders at `lg` and above, **THEN** it **SHALL** expose links to Projects and Updates in the active locale without overflowing the container.
  - **WHEN** the mobile menu is opened, **THEN** it **SHALL** include both new routes and keep the 44 px minimum target.
  - **WHEN** the locale switcher renders on `/fr/projects/`, **THEN** its English target **SHALL** be `/en/projects/`.
  - **WHEN** the footer renders, **THEN** the group column **SHALL** list Projects and Updates alongside About and Contact.
- **Notes:** Navigation order: About, Projects, Updates, entities… kept secondary. Desktop header shows About / Projects / Updates / Contact and moves the three entities into the footer and the homepage grid, so the bar does not exceed seven items at 1024 px. This changes the header contract from sprint 0 and the test expectations with it.

### T-018: Generate sitemap, robots, canonical and hreflang metadata
- **Intent:** [INT-0008](../../../intents/INT-0008-discoverability.md)
- **Touches:** `src/lib/site-url.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/[locale]/layout.tsx`, `src/app/[locale]/*/page.tsx`, `src/components/seo/WebsiteJsonLd.tsx`, `src/app/[locale]/page.tsx`, `.env.example`, `tests/unit/seo.test.ts`, `tests/unit/deployment.test.ts`
- **Depends on:** T-017
- **Acceptance criterion:** INT-0008 criteria 1, 2 and 3 — crawler files and per-page canonical/alternates exist, resolve, and never invent a domain.
- **Success criterion (EARS):**
  - **WHEN** `npm run build` runs with `SITE_URL` unset, **THEN** `out/sitemap.xml` **SHALL** exist, parse as XML, contain every public route exactly once, and contain no `http` origin.
  - **WHEN** `SITE_URL` is set to `https://example.org`, **THEN** every sitemap `<loc>`, every canonical and the robots `Sitemap:` line **SHALL** use that origin with the configured base path.
  - **WHEN** any page renders, **THEN** its `<head>` **SHALL** contain a canonical link and `hreflang` alternates for `en`, `fr` and `x-default`, all pointing at routes present in the export.
  - **WHEN** the JSON-LD block is parsed, **THEN** it **SHALL** be a `WebSite` node with `name`, `url` and `inLanguage`, and **SHALL NOT** contain `address`, `legalName`, `taxID` or `identifier`.
  - **WHEN** `NEXT_PUBLIC_BASE_PATH=/akok` is set, **THEN** no sitemap, robots or canonical URL **SHALL** omit the prefix.
- **Notes:** `sitemap.ts` and `robots.ts` are static metadata routes supported by `output: 'export'`. Route lists come from `src/content/site.ts` so a new page cannot be forgotten. Alternates are built once in a helper rather than repeated in seven `generateMetadata` functions.

### T-019: Isolate the base-path build and add the approved-claims registry
- **Intent:** [INT-0008](../../../intents/INT-0008-discoverability.md)
- **Touches:** `tests/e2e/static-export.test.ts`, `tests/e2e/base-path-export.test.ts`, `src/content/approved-claims.ts`, `tests/unit/content-guard.test.ts`, `vitest.config.mts`, `tests/unit/legal.test.tsx`
- **Depends on:** T-015, T-016, T-018
- **Acceptance criterion:** INT-0008 criteria 4 and 5 — C-002 and C-004 are closed with evidence.
- **Success criterion (EARS):**
  - **WHEN** the export suites run in any file order, **THEN** each suite **SHALL** build into the export it asserts against and **SHALL** restore a default export when it finishes.
  - **WHEN** the two export suites run concurrently, **THEN** they **SHALL NOT** both write `out/` at the same time (a lock file or serialised vitest project guards this).
  - **WHEN** the approved-claims registry is compared with the exported copy, **THEN** every factual claim token (entity names, initiative titles, support areas) **SHALL** be present in the registry.
  - **WHEN** a test page contains a sentence fragment absent from the registry's allowlist, **THEN** the guard test **SHALL** fail with the offending fragment.
- **Notes:** C-002 was accepted as a caveat in Sprint 0; isolating the base-path build into its own file with an explicit mutex is the fix. C-004 cannot become a proof of truth, so the registry test is framed as a second direction (positive coverage), not as a truth oracle — the sprint report says so explicitly.

### T-020: Document, verify and close the sprint
- **Intent:** [INT-0007](../../../intents/INT-0007-projects-and-updates.md), [INT-0008](../../../intents/INT-0008-discoverability.md)
- **Touches:** `docs/BOOK_OF_INTENT.md`, `docs/DEPLOYMENT.md`, `README.md`, `docs/SUMMARY.md`, `scripts/check-export.mjs`, `tests/e2e/static-export.test.ts`
- **Depends on:** T-015, T-016, T-017, T-018, T-019
- **Acceptance criterion:** both intents' documentation criteria and the sprint's export verification.
- **Success criterion (EARS):**
  - **WHEN** `npm run check:export` runs, **THEN** it **SHALL** report the 24 exported HTML files plus `sitemap.xml`, `robots.txt` and the 404 page, and exit 0.
  - **WHEN** `docs/DEPLOYMENT.md` is read, **THEN** it **SHALL** state exactly what `SITE_URL` changes and what happens when it is unset.
  - **WHEN** the Book of Intent is read, **THEN** the Phase 1 scope **SHALL** list projects and updates as delivered and the open questions **SHALL** record that project records, dates and news items remain client input.
  - **WHEN** `npm test` and `npm run typecheck` run, **THEN** both **SHALL** exit 0.
- **Notes:** The export verifier grows from counting HTML files to checking the crawler files and the new routes; a green `check:export` is the sprint's delivery evidence.

## Test Plan Reference
The matching verification contract is in [`test-plan.md`](test-plan.md).
