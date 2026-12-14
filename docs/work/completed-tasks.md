# Completed Tasks Log (Append-Only)

## T-001 (sprint 0)
- **Description:** Scaffold the Next.js 16 static-export application shell and Vitest harness
- **Intent:** [INT-0001](../intents/INT-0001-bilingual-platform-foundation.md)
- **Completed:** 2026-12-13T22:39:32Z
- **Files modified:** package.json, package-lock.json, next.config.ts, tsconfig.json, postcss.config.mjs, .gitignore, .env.example, public/index.html, public/favicon.svg, src/app/globals.css, src/app/[locale]/layout.tsx, src/app/[locale]/page.tsx, vitest.config.mts, tests/setup.ts, tests/unit/config.test.ts
- **Commit:** `26dea663ea7dc8e5813c862a42cce0bbeb52d121`

## T-002 (sprint 0)
- **Description:** Add the typed FR/EN content and dictionary layer
- **Intent:** [INT-0001](../intents/INT-0001-bilingual-platform-foundation.md)
- **Completed:** 2026-12-13T22:41:42Z
- **Files modified:** src/i18n/config.ts, src/i18n/index.ts, src/i18n/types.ts, src/i18n/dictionaries/en.ts, src/i18n/dictionaries/fr.ts, src/lib/cn.ts, tests/unit/i18n.test.ts
- **Commit:** `8866a2c7e72c0d1fdc491ef6d4ce8a2b8abf1c52`

## T-003 (sprint 0)
- **Description:** Build design tokens and brand/UI primitives
- **Intent:** [INT-0001](../intents/INT-0001-bilingual-platform-foundation.md)
- **Completed:** 2026-12-13T22:41:45Z
- **Files modified:** src/components/ui/Container.tsx, src/components/ui/Button.tsx, src/components/ui/SectionHeading.tsx, src/components/ui/Card.tsx, src/components/ui/Prose.tsx, src/components/brand/Wordmark.tsx, src/components/brand/EntityMark.tsx, tests/unit/ui.test.tsx
- **Commit:** `9eee5c2a8bea631f6a81e771476b63a65cb3283e`

## T-004 (sprint 0)
- **Description:** Assemble global chrome and the locale switcher
- **Intent:** [INT-0001](../intents/INT-0001-bilingual-platform-foundation.md)
- **Completed:** 2026-12-13T22:44:22Z
- **Files modified:** src/content/site.ts, src/components/layout/SkipLink.tsx, LocaleSwitcher.tsx, NavLinks.tsx, MobileMenu.tsx, Header.tsx, Footer.tsx, SiteShell.tsx, src/app/[locale]/layout.tsx, src/i18n/dictionaries/en.ts, src/i18n/dictionaries/fr.ts, tests/unit/chrome.test.tsx
- **Commit:** `f25d04c87e9eede30affb0fa00d1a650780b3ac4`

## T-005 (sprint 0)
- **Description:** Compose the group homepage sections
- **Intent:** [INT-0002](../intents/INT-0002-group-identity-experience.md)
- **Completed:** 2026-12-13T22:46:00Z
- **Files modified:** src/content/entities.ts, src/content/home.ts, src/components/home/Hero.tsx, EntityGrid.tsx, ApproachList.tsx, UpdatesPreview.tsx, PartnershipPanel.tsx, ContactBand.tsx, src/app/[locale]/page.tsx, tests/unit/home.test.tsx, src/components/home/UpdatesPreview.tsx
- **Commit:** `bdb3bac40adb3ef55cb5056ca10dbaeb5dff83ab`

## T-006 (sprint 0)
- **Description:** Add the about page and three entity overview pages
- **Intent:** [INT-0002](../intents/INT-0002-group-identity-experience.md)
- **Completed:** 2026-12-13T22:47:48Z
- **Files modified:** src/content/entity-pages.ts, src/components/entity/EntityHero.tsx, ServiceList.tsx, PendingNotice.tsx, EntityOverview.tsx, src/app/[locale]/about/page.tsx, src/app/[locale]/immobilier/page.tsx, src/app/[locale]/securite/page.tsx, src/app/[locale]/foundation/page.tsx, tests/unit/entities.test.tsx
- **Commit:** `7ce8baf2d7ec41b15639c15180423d63b463eb18`

## T-008 (sprint 0)
- **Description:** Add privacy and legal pages with pending-fact markers
- **Intent:** [INT-0004](../intents/INT-0004-legal-and-privacy-pages.md)
- **Completed:** 2026-12-13T22:48:46Z
- **Files modified:** src/content/legal.ts, src/components/legal/LegalSection.tsx, src/app/[locale]/privacy/page.tsx, src/app/[locale]/legal/page.tsx, tests/unit/legal.test.tsx
- **Commit:** `d0a93f17352b3df01b3ba08b8e78ea21180b4677`

## T-007 (sprint 0)
- **Description:** Build the contact page, six enquiry categories and validated form
- **Intent:** [INT-0003](../intents/INT-0003-contact-pathways.md)
- **Completed:** 2026-12-13T22:50:55Z
- **Files modified:** src/content/contact.ts, src/lib/contact.ts, src/components/forms/ContactForm.tsx, FieldError.tsx, src/app/[locale]/contact/page.tsx, src/i18n/dictionaries/en.ts, src/i18n/dictionaries/fr.ts, tests/unit/contact-form.test.tsx
- **Commit:** `fba9f963e4a4b10573edada09a916fd96329f40c`

## T-009 (sprint 0)
- **Description:** Add the GitHub Pages workflow, export checks and project documentation
- **Intent:** [INT-0005](../intents/INT-0005-github-pages-delivery.md)
- **Completed:** 2026-12-13T23:01:17Z
- **Files modified:** .github/workflows/deploy-pages.yml, public/.nojekyll, scripts/postbuild.mjs, scripts/check-export.mjs, scripts/serve-export.mjs, tests/e2e/static-export.test.ts, tests/integration/app-shell.test.tsx, README.md, docs/DEPLOYMENT.md, docs/PROJECT_VISION.md, docs/BOOK_OF_INTENT.md, docs/SUMMARY.md, package.json, src/app/[locale]/layout.tsx
- **Commit:** `9cd6347c07479ffd39587f50b30f2dc7e1d6b3f2`

## T-015 (sprint 2)
- **Description:** Build the project portfolio page derived from entity initiatives
- **Intent:** [INT-0007](../intents/INT-0007-projects-and-updates.md)
- **Completed:** 2026-12-13T23:48:36Z
- **Files modified:** src/content/projects.ts, src/components/project/ProjectCard.tsx, src/app/[locale]/projects/page.tsx, src/i18n/dictionaries/en.ts, src/i18n/dictionaries/fr.ts, tests/unit/projects.test.tsx
- **Commit:** `9a9a5e92f4f2740bf941313b049a3862777e5484`

## T-016 (sprint 2)
- **Description:** Build the updates page with an honest empty state
- **Intent:** [INT-0007](../intents/INT-0007-projects-and-updates.md)
- **Completed:** 2026-12-13T23:48:53Z
- **Files modified:** src/content/updates.ts, src/components/updates/UpdateList.tsx, src/app/[locale]/news/page.tsx, src/components/home/UpdatesPreview.tsx, src/app/[locale]/page.tsx, tests/unit/updates.test.tsx
- **Commit:** `73d101276c2fffae5b499f9631f1b37256ef54ea`

## T-017 (sprint 2)
- **Description:** Wire projects and updates through header, mobile menu and footer
- **Intent:** [INT-0007](../intents/INT-0007-projects-and-updates.md)
- **Completed:** 2026-12-13T23:49:04Z
- **Files modified:** src/components/layout/NavLinks.tsx, src/components/layout/Header.tsx, src/components/layout/Footer.tsx, tests/unit/chrome.test.tsx
- **Commit:** `f4ac5b4cc98821f42dd4c089e36c5a643978e0ee`

## T-018 (sprint 2)
- **Description:** Generate sitemap, robots, canonical and hreflang metadata
- **Intent:** [INT-0008](../intents/INT-0008-discoverability.md)
- **Completed:** 2026-12-14T00:03:48Z
- **Files modified:** src/lib/site-url.ts, src/lib/metadata.ts, src/content/indexable.ts, src/app/sitemap.ts, src/app/robots.ts, src/components/seo/WebsiteJsonLd.tsx, src/app/[locale]/layout.tsx, src/app/[locale]/*/page.tsx, tests/unit/seo.test.tsx
- **Commit:** `70e9a12f24662e70303b7769e75525b8505c4499`

## T-019 (sprint 2)
- **Description:** Isolate the base-path export suite and add the approved-claims registry
- **Intent:** [INT-0008](../intents/INT-0008-discoverability.md)
- **Completed:** 2026-12-14T00:03:59Z
- **Files modified:** tests/e2e/export-lock.ts, tests/e2e/base-path-export.test.ts, tests/e2e/static-export.test.ts, tests/unit/export-lock.test.ts, src/content/approved-claims.ts, tests/unit/content-guard.test.ts
- **Commit:** `3f7be4d1306f09ee928215feb2bc64f3665c9ee2`

## T-020 (sprint 2)
- **Description:** Document the new routes and metadata, and verify the export
- **Intent:** [INT-0007](../intents/INT-0007-projects-and-updates.md), [INT-0008](../intents/INT-0008-discoverability.md)
- **Completed:** 2026-12-14T00:13:23Z
- **Files modified:** docs/BOOK_OF_INTENT.md, docs/DEPLOYMENT.md, README.md, .env.example, scripts/check-export.mjs, scripts/postbuild.mjs, tests/unit/deployment.test.ts, tests/unit/contact-form.test.tsx, tests/unit/export-lock.test.ts
- **Commit:** `e0b63419ee98a27ea42b1999624a1a5db200f4ac`

## T-021 (sprint 3)
- **Description:** Fix the footer mailbox layout and lock the contract
- **Intent:** [INT-0009](../intents/INT-0009-presentation-fixes.md)
- **Completed:** 2026-12-14T00:44:35Z
- **Files modified:** src/components/layout/Footer.tsx, tests/unit/chrome.test.tsx
- **Commit:** `9323b9a86c028d9c1b9f0d3fb3b13eaee817bcb3`

## T-022 (sprint 3)
- **Description:** Record the browser accessibility and responsive review
- **Intent:** [INT-0009](../intents/INT-0009-presentation-fixes.md)
- **Completed:** 2026-12-14T00:44:36Z
- **Files modified:** docs/QUALITY_REVIEW.md, docs/SUMMARY.md, README.md, tests/unit/deployment.test.ts
- **Commit:** `0221479ffb79277b7cd1a9ca4fab20c8b2505b50`

## T-023 (sprint 3)
- **Description:** Add the deployed-site checker and its unit tests
- **Intent:** [INT-0010](../intents/INT-0010-hosted-delivery.md)
- **Completed:** 2026-12-14T00:45:39Z
- **Files modified:** scripts/check-live.mjs, scripts/check-live.d.mts, package.json, tests/unit/live-check.test.ts
- **Commit:** `27377dc42bf1c05af4faa5d1e59bfcadcab96995`

## T-024 (sprint 3)
- **Description:** Document the real remote, the Pages setting and the live check
- **Intent:** [INT-0010](../intents/INT-0010-hosted-delivery.md)
- **Completed:** 2026-12-14T00:45:39Z
- **Files modified:** docs/DEPLOYMENT.md, README.md, docs/BOOK_OF_INTENT.md, docs/SUMMARY.md
- **Commit:** `1b097d676559366d70d3e235fb273d4606d3436a`

## T-025 (sprint 4)
- **Description:** Publish the group phone and WhatsApp number from one source
- **Intent:** [INT-0011](../intents/INT-0011-official-contact-details.md)
- **Completed:** 2026-12-14T01:32:35Z
- **Files modified:** src/content/site.ts, src/components/layout/Footer.tsx, src/components/layout/MobileMenu.tsx, src/app/[locale]/contact/page.tsx, src/i18n/dictionaries/*.ts, src/content/approved-claims.ts, tests/unit/contact-details.test.tsx
- **Commit:** `b4495903d57cb509d8824b3d9150383296e67d62`

## T-026 (sprint 4)
- **Description:** Correct the confirmed and pending lists for the phone number
- **Intent:** [INT-0011](../intents/INT-0011-official-contact-details.md)
- **Completed:** 2026-12-14T01:32:55Z
- **Files modified:** src/i18n/dictionaries/en.ts, src/i18n/dictionaries/fr.ts, docs/BOOK_OF_INTENT.md
- **Commit:** `c72a515a8a2bed770c72715f2b9e813368bdab2b`

## T-027 (sprint 4)
- **Description:** Add the institutional utility bar and section rules
- **Intent:** [INT-0012](../intents/INT-0012-institutional-design.md)
- **Completed:** 2026-12-14T01:32:56Z
- **Files modified:** src/components/layout/UtilityBar.tsx, src/components/layout/SiteShell.tsx, src/components/layout/Header.tsx, src/components/ui/SectionHeading.tsx, src/components/home/Hero.tsx, tests/unit/chrome.test.tsx
- **Commit:** `3bdc2af4ec09653ee52546253f9c685129e9ce64`

## T-028 (sprint 4)
- **Description:** Restyle the entity portfolio as a numbered institutional set
- **Intent:** [INT-0012](../intents/INT-0012-institutional-design.md)
- **Completed:** 2026-12-14T01:33:10Z
- **Files modified:** src/components/home/EntityGrid.tsx, tests/unit/home.test.tsx
- **Commit:** `f9e54f60fa5fc1d14de5764d97c724735d6f9600`

## T-029 (sprint 4)
- **Description:** Record the design direction, re-measure the browser review and verify
- **Intent:** [INT-0012](../intents/INT-0012-institutional-design.md)
- **Completed:** 2026-12-14T01:33:11Z
- **Files modified:** docs/DESIGN_DIRECTION.md, docs/QUALITY_REVIEW.md, docs/SUMMARY.md, README.md, tests/unit/deployment.test.ts
- **Commit:** `cdd5dfed3c3870cf1199674ab3d522c664e3e93e`

## T-030 (sprint 5)
- **Description:** Build the brand derivative pipeline and shipped assets
- **Intent:** [INT-0013](../intents/INT-0013-supplied-artwork.md)
- **Completed:** 2026-12-14T02:16:11Z
- **Files modified:** public/brand/*, scripts/build-brand-assets.sh, src/content/brand.ts, scripts/check-export.mjs, tests/unit/brand-assets.test.ts
- **Commit:** `c12ea12a76c95a15ceb58ddbc3c1d834588e2ff3`

## T-031 (sprint 5)
- **Description:** Integrate the supplied marks with the securite fallback
- **Intent:** [INT-0013](../intents/INT-0013-supplied-artwork.md)
- **Completed:** 2026-12-14T02:16:11Z
- **Files modified:** src/components/brand/ArtworkMark.tsx, Wordmark.tsx, EntityMark.tsx, src/components/home/EntityGrid.tsx, src/components/entity/EntityHero.tsx, tests/unit/ui.test.tsx
- **Commit:** `74f5d71549393605782681ebbce5a6f4be2f7cd7`

## T-032 (sprint 5)
- **Description:** Add the reveal system and the hero entrance
- **Intent:** [INT-0014](../intents/INT-0014-motion.md)
- **Completed:** 2026-12-14T02:16:29Z
- **Files modified:** src/components/motion/Reveal.tsx, src/app/globals.css, src/components/home/Hero.tsx, src/components/home/ApproachList.tsx, src/app/[locale]/projects/page.tsx, tests/unit/motion.test.tsx
- **Commit:** `be9b8647e3e5d9edbe5d0dfd2f80137a8b69849d`

## T-033 (sprint 5)
- **Description:** Publish the feature-status audit and brand documentation
- **Intent:** [INT-0013](../intents/INT-0013-supplied-artwork.md), [INT-0014](../intents/INT-0014-motion.md)
- **Completed:** 2026-12-14T02:16:29Z
- **Files modified:** docs/FEATURE_STATUS.md, docs/BRAND_ASSETS.md, docs/SUMMARY.md, README.md, tests/unit/feature-status.test.ts, tests/unit/deployment.test.ts
- **Commit:** `95efbb76a86df5a4c2796bad35e4b8fc6b69e963`
