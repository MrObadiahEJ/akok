Finalized - DO NOT EDIT

# Sprint 0 Build Plan

## Intents
- [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.
- [INT-0002](../../../intents/INT-0002-group-identity-experience.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.
- [INT-0003](../../../intents/INT-0003-contact-pathways.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5, 6.
- [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.
- [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) — state: planned; acceptance criteria covered: 1, 2, 3, 4, 5.

## Schema Tree
- Sprint Goal: a deployable, bilingual AKOK GROUP first release
  - Application foundation
    - T-001: scaffold Next.js static export and the test harness
    - T-002: typed FR/EN content layer
    - T-003: design tokens and brand primitives
  - Presentation
    - T-004: global chrome and locale switcher
    - T-005: group homepage
    - T-006: about and entity overview pages
  - Engagement and compliance
    - T-008: privacy and legal pages (built first: the consent link needs a target)
    - T-007: contact page and validated form
  - Delivery
    - T-009: GitHub Pages workflow, export verification and documentation

## Execution Sequence

### T-001: Scaffold the Next.js application shell
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- **Touches:** `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `vitest.config.ts`, `tests/setup.ts`
- **Depends on:** (none)
- **Acceptance criterion:** INT-0001 criterion 1 — `npm run build` produces a complete static export in `out/`.
- **Success criterion (EARS):**
  - **WHEN** `npm run build` runs with no environment variables set, **THEN** the command **SHALL** exit 0 and `out/en/index.html` **SHALL** exist.
  - **WHEN** `npm run typecheck` runs, **THEN** it **SHALL** exit 0 with no TypeScript diagnostics.
  - **WHEN** the exported `out/index.html` is inspected, **THEN** it **SHALL NOT** require a Node runtime and **SHALL** reference no `/_next/image` optimizer URL.
- **Notes:** Next.js 16 App Router, TypeScript, Tailwind v4 via `@tailwindcss/postcss`, `output: 'export'`, `images.unoptimized`, `trailingSlash: true`, `basePath` and `assetPrefix` from `NEXT_PUBLIC_BASE_PATH`. Vitest 5 + jsdom + Testing Library configured here so every later task lands with its tests.

### T-002: Add the typed bilingual content layer
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- **Touches:** `src/i18n/config.ts`, `src/i18n/types.ts`, `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/fr.ts`, `src/i18n/index.ts`, `src/lib/cn.ts`, `tests/unit/i18n.test.ts`
- **Depends on:** T-001
- **Acceptance criterion:** INT-0001 criteria 2 and 3 — both locales resolve and no key exists in only one language.
- **Success criterion (EARS):**
  - **WHEN** the English and French dictionary modules are compared recursively, **THEN** the test **SHALL** report zero missing keys in either direction.
  - **WHEN** `isLocale` receives `fr`, `en`, `de` or `undefined`, **THEN** it **SHALL** return `true`, `true`, `false` and `false` respectively.
  - **WHEN** `localizedPath('fr', '/securite')` is called, **THEN** it **SHALL** return `/fr/securite`; **WHEN** called with the default locale `en`, **THEN** it **SHALL** return `/en/securite`.
  - **WHEN** the configured base path is `/akok`, **THEN** `withBasePath('/en/')` **SHALL** return `/akok/en/`.
- **Notes:** Dictionaries are plain nested objects typed from the English module (`Dictionary`), so a missing French key is a compile error and a runtime test failure. No i18n runtime dependency.

### T-003: Build the design system and brand primitives
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- **Touches:** `src/app/globals.css`, `src/components/ui/Container.tsx`, `src/components/ui/Button.tsx`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/Card.tsx`, `src/components/ui/Prose.tsx`, `src/components/brand/Wordmark.tsx`, `src/components/brand/EntityMark.tsx`, `tests/unit/ui.test.tsx`
- **Depends on:** T-001
- **Acceptance criterion:** INT-0001 criteria 4 and 5 — single-source design tokens and accessible controls.
- **Success criterion (EARS):**
  - **WHEN** `Button` is rendered with an `href`, **THEN** it **SHALL** emit an `<a>` element carrying the shared button class contract, and **WHEN** rendered without `href`, **THEN** it **SHALL** emit a `<button>` with an explicit `type`.
  - **WHEN** `SectionHeading` receives `level={2}`, **THEN** the output **SHALL** contain exactly one `<h2>` and no `<h1>`.
  - **WHEN** `Wordmark` renders for any entity, **THEN** it **SHALL** contain no `<img>` element and **SHALL** expose the entity name as text, because no production logo artwork is available.
  - **WHEN** the focus-visible style is inspected, **THEN** every interactive primitive **SHALL** inherit a token-defined outline of at least 2px.
- **Notes:** Entity accents are exposed as CSS custom properties (`--entity-accent`) so a page can scope its colour without duplicating components. Fonts use a self-contained system stack; no build-time font download.

### T-004: Assemble the global chrome and locale switcher
- **Intent:** [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md)
- **Touches:** `src/app/[locale]/layout.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/LocaleSwitcher.tsx`, `src/components/layout/SkipLink.tsx`, `tests/unit/chrome.test.tsx`
- **Depends on:** T-002, T-003
- **Acceptance criterion:** INT-0001 criterion 2 — locale routes and a switcher that preserves the current page.
- **Success criterion (EARS):**
  - **WHEN** the switcher renders on `/fr/securite`, **THEN** its English target **SHALL** be `/en/securite` and its French target **SHALL** be `/fr/securite`.
  - **WHEN** the mobile menu button is collapsed, **THEN** it **SHALL** expose `aria-expanded="false"` and the panel **SHALL** be absent from the accessibility tree.
  - **WHEN** a keyboard user presses Escape while the mobile menu is open, **THEN** the menu **SHALL** close and focus **SHALL** return to the toggle.
  - **WHEN** any locale layout renders, **THEN** the document **SHALL** contain a skip link targeting `#main` before the header in DOM order.
- **Notes:** `generateStaticParams` returns both locales; an unknown locale calls `notFound()`. The header highlights the active route with `aria-current="page"`.

### T-005: Compose the group homepage
- **Intent:** [INT-0002](../../../intents/INT-0002-group-identity-experience.md)
- **Touches:** `src/app/[locale]/page.tsx`, `src/content/entities.ts`, `src/content/site.ts`, `src/content/home.ts`, `src/components/home/Hero.tsx`, `src/components/home/EntityGrid.tsx`, `src/components/home/ApproachList.tsx`, `src/components/home/UpdatesPreview.tsx`, `src/components/home/PartnershipPanel.tsx`, `src/components/home/ContactBand.tsx`, `tests/unit/home.test.tsx`
- **Depends on:** T-004
- **Acceptance criterion:** INT-0002 criteria 1, 2, 4 and 5 — the homepage presents the group, links all three entities, invents nothing, and is semantic.
- **Success criterion (EARS):**
  - **WHEN** the homepage renders in either locale, **THEN** it **SHALL** contain exactly one `<h1>` and exactly one `<main>` landmark.
  - **WHEN** the entity grid renders, **THEN** it **SHALL** contain three links, one each to `/immobilier`, `/securite` and `/foundation`, prefixed by the current locale.
  - **WHEN** the rendered copy is scanned for the position statement, **THEN** it **SHALL** appear verbatim in both locales.
  - **WHEN** the homepage has no confirmed news entries, **THEN** the updates section **SHALL** render the localized "updates pending" state instead of fabricated items.
  - **WHEN** the project-status notice renders, **THEN** it **SHALL** state that the housing target and the prison agricultural initiative are proposals, not approved programmes.
- **Notes:** Section order follows vision section 5.3. The homepage stays a router, not a catalogue: no service detail lists beyond a one-line summary per entity.

### T-006: Add the about and entity overview pages
- **Intent:** [INT-0002](../../../intents/INT-0002-group-identity-experience.md)
- **Touches:** `src/app/[locale]/about/page.tsx`, `src/app/[locale]/immobilier/page.tsx`, `src/app/[locale]/securite/page.tsx`, `src/app/[locale]/foundation/page.tsx`, `src/components/entity/EntityHero.tsx`, `src/components/entity/ServiceList.tsx`, `src/components/entity/PendingNotice.tsx`, `src/content/entity-pages.ts`, `tests/unit/entities.test.tsx`
- **Depends on:** T-005
- **Acceptance criterion:** INT-0002 criteria 2, 3 and 4 — each entity has a real overview route, pending facts are labelled, nothing is invented.
- **Success criterion (EARS):**
  - **WHEN** any entity route renders, **THEN** the page **SHALL** set its accent from `src/content/entities.ts` and **SHALL** render the entity name as the only `<h1>`.
  - **WHEN** any entity page lists services, **THEN** every listed service **SHALL** come from the entity's content module and **SHALL** have both French and English text.
  - **WHEN** a fact is unconfirmed, **THEN** the page **SHALL** render `PendingNotice` with localized "to be confirmed" wording instead of a value.
  - **WHEN** the rendered about page is scanned, **THEN** it **SHALL NOT** contain a registration number, street address, director name or certification claim.
- **Notes:** The housing initiative and the prison agriculture project appear as clearly labelled proposals with the client-confirmation list summarized, following vision sections 3.1 and 3.3.

### T-008: Add privacy and legal pages
- **Intent:** [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md)
- **Touches:** `src/app/[locale]/privacy/page.tsx`, `src/app/[locale]/legal/page.tsx`, `src/content/legal.ts`, `src/components/legal/LegalSection.tsx`, `tests/unit/legal.test.tsx`
- **Depends on:** T-004
- **Acceptance criterion:** INT-0004 criteria 1 to 5 — bilingual pages, footer-linked, accurate about collected data, no invented registration facts.
- **Success criterion (EARS):**
  - **WHEN** `/en/privacy`, `/fr/privacy`, `/en/legal` or `/fr/legal` is built, **THEN** the export **SHALL** contain a corresponding HTML file.
  - **WHEN** the footer renders on any page, **THEN** it **SHALL** link to the current locale's privacy and legal routes.
  - **WHEN** the privacy copy is scanned, **THEN** it **SHALL** name the contact-form fields collected, state that no analytics script is installed by default, and describe how to request deletion.
  - **WHEN** the legal copy is scanned, **THEN** it **SHALL** contain the localized pending-confirmation marker and **SHALL NOT** contain an RCCM, NIU, capital or registered-office value.
- **Notes:** Runs before T-007 because the contact form's consent sentence links here; an unresolved consent target inside one sprint would be a broken link at every intermediate commit.

### T-007: Build the contact page and validated form
- **Intent:** [INT-0003](../../../intents/INT-0003-contact-pathways.md)
- **Touches:** `src/app/[locale]/contact/page.tsx`, `src/components/forms/ContactForm.tsx`, `src/components/forms/FieldError.tsx`, `src/content/contact.ts`, `src/lib/contact.ts`, `.env.example`, `tests/unit/contact-form.test.tsx`
- **Depends on:** T-002, T-003, T-008
- **Acceptance criterion:** INT-0003 criteria 1 to 6 — six routed categories, localized validation, endpoint-or-mailto delivery, live-region outcomes, no committed secrets.
- **Success criterion (EARS):**
  - **WHEN** the contact page renders, **THEN** it **SHALL** list six enquiry categories, each mapped to one of the three entities plus the group.
  - **WHEN** the form is submitted empty, **THEN** it **SHALL** show four localized inline errors (name, email, message, consent), **SHALL** not call the delivery function, and **SHALL** move focus to the name field.
  - **WHEN** the email field contains `not-an-email`, **THEN** the email error **SHALL** be announced and submission **SHALL** be blocked.
  - **WHEN** the form is valid and `NEXT_PUBLIC_CONTACT_ENDPOINT` is unset, **THEN** `buildMailtoUrl` **SHALL** return a `mailto:` URL addressed to the entity mailbox with the message, category and sender encoded.
  - **WHEN** the form is valid and the endpoint is set but responds with HTTP 500, **THEN** the form **SHALL** show the localized failure message, **SHALL** retain every field value, and **SHALL** announce the failure in a live region.
  - **WHEN** delivery succeeds, **THEN** the form **SHALL** show the localized confirmation and **SHALL** reset the message field.
- **Notes:** `fetch` is injected as a prop for deterministic tests. Endpoint failures never fall back silently to mailto; the user chooses. Consent text links to the privacy page.

### T-009: Add GitHub Pages delivery and project documentation
- **Intent:** [INT-0005](../../../intents/INT-0005-github-pages-delivery.md)
- **Touches:** `.github/workflows/deploy-pages.yml`, `public/.nojekyll`, `scripts/check-export.mjs`, `tests/e2e/static-export.test.ts`, `README.md`, `docs/DEPLOYMENT.md`, `docs/PROJECT_VISION.md`, `docs/BOOK_OF_INTENT.md`, `package.json`
- **Depends on:** T-005, T-006, T-007, T-008
- **Acceptance criterion:** INT-0005 criteria 1 to 5 — base-path-aware export, Pages workflow, `.nojekyll`, documented procedure, no secrets.
- **Success criterion (EARS):**
  - **WHEN** the export is built with `NEXT_PUBLIC_BASE_PATH=/akok`, **THEN** every internal `href` in the generated HTML **SHALL** start with `/akok/`.
  - **WHEN** the export is built without a base path, **THEN** internal links **SHALL** start with `/en/` or `/fr/` and **SHALL NOT** contain a duplicated prefix.
  - **WHEN** the workflow YAML is parsed, **THEN** it **SHALL** declare `pages: write` and `id-token: write` permissions, **SHALL** have a `concurrency` group, and **SHALL** publish with `actions/deploy-pages`.
  - **WHEN** the export directory is listed after a build, **THEN** `out/.nojekyll` **SHALL** exist.
  - **WHEN** every generated HTML file is crawled, **THEN** each internal link **SHALL** resolve to an existing file in `out/`.
- **Notes:** `docs/PROJECT_VISION.md` is a verbatim copy of the supplied brief. `docs/BOOK_OF_INTENT.md` records the implementation boundaries, decisions and open client questions that this sprint assumes.
