# Sprint 0 Research Report

## Intents Reviewed
- [INT-0001](../../../intents/INT-0001-bilingual-platform-foundation.md) — created; relevance: defines the static Next.js, bilingual and design-token foundation this sprint must stand up; current state: proposed.
- [INT-0002](../../../intents/INT-0002-group-identity-experience.md) — created; relevance: defines the homepage, about page and three entity overviews that give the foundation its first real content; current state: proposed.
- [INT-0003](../../../intents/INT-0003-contact-pathways.md) — created; relevance: defines the contact page, the six enquiry categories and the static-hosting-safe delivery contract; current state: proposed.
- [INT-0004](../../../intents/INT-0004-legal-and-privacy-pages.md) — created; relevance: defines the privacy and legal pages the footer and consent text link to; current state: proposed.
- [INT-0005](../../../intents/INT-0005-github-pages-delivery.md) — created; relevance: defines the Pages workflow, base-path handling and deployment documentation the client requested; current state: proposed.

## 1. Sprint Goal
Deliver the first working, deployable slice of the AKOK GROUP platform: a static
Next.js application with French and English routes, a shared design system and
global chrome, a homepage that presents the group and its three entities, an
about page, entity overview pages, a validated contact pathway, privacy and
legal pages, and a GitHub Pages build that runs without secrets. The sprint is
bounded by INT-0001 to INT-0005; project and news detail pages, galleries and
CMS work are out of scope for this sprint.

## 2. Existing Code Survey
| File | Relevance | Notes |
|------|-----------|-------|
| `docs/intents/INT-0001-bilingual-platform-foundation.md` | high | Semantic authority for the export, i18n and design-token contract |
| `docs/intents/INT-0002-group-identity-experience.md` | high | Semantic authority for homepage, about and entity overview content |
| `docs/intents/INT-0003-contact-pathways.md` | high | Semantic authority for enquiry categories, validation and delivery fallback |
| `docs/intents/INT-0004-legal-and-privacy-pages.md` | high | Semantic authority for privacy/legal placeholder policy |
| `docs/intents/INT-0005-github-pages-delivery.md` | high | Semantic authority for base path, workflow and deployment documentation |
| `scripts/current-phase.sh` | medium | Routing helper; phase exits are derived from Book artifacts, not edited by hand |
| `scripts/commit-task.sh` | medium | Commits each task on the `dev` work branch and records its hash in the completion ledger |
| `docs/work/remote-profile.md` | medium | Records provider `local-only`, base `main`, work `dev`, merge policy `human-approve` |
| `/home/mr-ej/Downloads/AKOK_GROUP_PROJECT_VISION.md` | high | Client source brief; sections 3, 5, 7, 8, 9, 10 and 13 drive this sprint. To be copied into `docs/PROJECT_VISION.md` as a tracked artifact |
| repository root | high | Greenfield: no application source, `package.json` or `.github/workflows/` exists yet |

## 3. External Sources
- [Next.js — Static Exports](https://nextjs.org/docs/app/guides/static-exports) — confirms `output: 'export'`, the `out/` directory, and the unsupported server features that force the contact-form fallback.
- [Next.js — Deploying to GitHub Pages](https://nextjs.org/docs/app/guides/github-pages) — documents `basePath`, `assetPrefix`, `.nojekyll` and the Pages workflow shape used by INT-0005.
- [Tailwind CSS — Install with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) — current Tailwind v4 installation through `@tailwindcss/postcss` and a single `@import "tailwindcss"` entry.
- [Next.js — generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — required to pre-render every `[locale]` route at export time.
- [GitHub Docs — Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) — confirms `actions/configure-pages`, `upload-pages-artifact`, `deploy-pages` and the `pages`/`id-token` permissions.

## 4. Risks, Unknowns, Dependencies
- **Risk:** no official logo files or photographs are available. Mitigation: typographic wordmarks and abstract CSS/SVG accents only; no redrawn or fabricated logos, documented as pending in the site and README.
- **Risk:** every corporate fact beyond the brief is unconfirmed. Mitigation: INT-0002 and INT-0004 forbid inventing registration, headquarters, leadership or certification details; pending items are labelled.
- **Risk:** GitHub Pages serves project sites from a sub-path. Mitigation: all internal navigation uses `next/link` (base-path aware) and the export test runs against a non-empty `NEXT_PUBLIC_BASE_PATH`.
- **Unknown:** the final repository name and domain. Mitigation: `NEXT_PUBLIC_BASE_PATH` is configuration, not a constant; DEPLOYMENT.md covers both project-site and custom-domain cases.
- **Unknown:** the official entity email addresses and form endpoint. Mitigation: placeholder addresses are marked as pending and `NEXT_PUBLIC_CONTACT_ENDPOINT` is optional.
- **Dependency:** Node 20+ and npm registry access for the first install; the committed lockfile plus npm cache keep later builds deterministic.
- **Dependency:** Sprint Loops gates require the Book to be committed before plan finalization and sprint close; the `dev` branch is the only legal place to commit sprint state.

## 5. Recommended Approach
Primary: build a single Next.js 16 App Router application with `output: 'export'`, a `[locale]` segment pre-rendered for `en` and `fr` via `generateStaticParams`, typed dictionary modules per locale, structured content modules for entities and contacts, Tailwind v4 design tokens in `globals.css`, and Vitest/Testing Library tests plus a static-export HTTP end-to-end test.

Alternative considered: Vite + React with a hash-free multi-page bundle. Rejected because the vision names Next.js as a possible default, App Router metadata gives SEO for free, and a later Vercel or CMS move is cheaper from Next.js than from a hand-rolled SPA.

Rationale: the approach satisfies all five sprint intents with one deployable artifact, no paid services, no secrets, and a test seam (static HTTP assertions) that works in CI without downloading a browser.

## Artifacts
- `research-report.md` (this file) — sprint 0 provenance.
- Client brief: `/home/mr-ej/Downloads/AKOK_GROUP_PROJECT_VISION.md`, to be copied to `docs/PROJECT_VISION.md` in T-009.

## Budget Override
Not required: the code survey contains 10 file rows (limit 20) and the external
source list contains 5 entries (limit 5).
