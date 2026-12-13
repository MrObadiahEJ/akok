# AKOK GROUP — corporate platform

Bilingual (French / English) corporate website for **AKOK GROUP**: the group
identity plus its three entities, **AKOK Immobilier & Investissement**, **AKOK
Sécurité** and the **Love and Justice Foundation**.

The site is a Next.js App Router application with `output: 'export'`: the build
produces plain static files in `out/`, publishable on GitHub Pages with no
server, database or paid service.

> **Status: first public release (Phase 1).** Corporate details the client has
> not confirmed — legal name, registration, headquarters, leadership, official
> mailboxes, certifications, partners and project approvals — are deliberately
> absent or labelled as pending. See [`docs/BOOK_OF_INTENT.md`](docs/BOOK_OF_INTENT.md)
> for the boundary rules.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with tokens in `src/app/globals.css` |
| i18n | Locale route segment (`/en`, `/fr`) + typed dictionaries, no runtime library |
| Tests | Vitest + Testing Library (unit, integration) and a static-HTTP end-to-end suite |
| Hosting | GitHub Pages via `.github/workflows/deploy-pages.yml` |

## Quick start

```bash
npm ci
npm run dev          # http://localhost:3000/en/
```

Other commands:

```bash
npm run typecheck    # strict TypeScript, no emit
npm test             # unit + integration + end-to-end (builds the export itself)
npm run test:unit    # fast feedback loop
npm run build        # static export into out/
npm run preview      # serve out/ at http://localhost:4173
npm run check:export # verify links, .nojekyll and 404.html in out/
```

`npm run build` runs `scripts/postbuild.mjs`, which writes `out/.nojekyll` and a
bilingual `out/404.html`.

## Project layout

```text
src/
  app/[locale]/          # one route tree per language
  components/
    brand/               # typographic wordmark and entity marks
    entity/              # entity page composition
    forms/               # contact form and field errors
    home/                # homepage sections
    layout/              # header, mobile menu, locale switcher, footer
    legal/               # shared legal document layout
    ui/                  # design-system primitives
  content/               # structured, bilingual editorial data
  i18n/                  # locale config and en/fr dictionaries
  lib/                   # small utilities (class names, contact delivery)
docs/                    # Project Book, deployment guide, vision, book of intent
public/                  # files copied verbatim into the export
scripts/                 # postbuild, export checker, local preview
tests/                   # unit, integration, end-to-end
```

## Editing content

- **Interface copy and page prose** live in `src/i18n/dictionaries/en.ts` and
  `fr.ts`. The French file is typed against the English one, so a missing key
  fails `npm run typecheck` and the dictionary-parity test.
- **Entity facts** (names, taglines, services, pending items, initiatives) live
  in `src/content/entities.ts` and `src/content/entity-pages.ts`.
- **Contact routes and mailboxes** live in `src/content/contact.ts` and
  `src/content/site.ts`. Current mailboxes use the reserved `.example` domain:
  they are placeholders, not real addresses.

Never add a corporate fact that the client has not confirmed. The `content
guard` test fails if the corpus starts asserting registration numbers, a
founding year, a street address or an ISO certification.

## Deployment

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for repository setup, the GitHub
Pages workflow, the `NEXT_PUBLIC_BASE_PATH` variable, custom domains and the
optional contact endpoint.

## Project governance

This repository follows the Sprint Loops protocol. Durable state lives in the
Project Book under `docs/` (`intents/`, `work/`, `sprints/`), and the current
phase is derived from that evidence with `bash scripts/current-phase.sh`.

```bash
bash scripts/current-phase.sh   # research | plan | build | test | loop | ready-for-next-sprint
bash scripts/check-book.sh      # structural validation of the Book
```

The sprint history is in [`docs/sprints/`](docs/sprints/).

## License

Proprietary client project. No license is granted for reuse without written
permission from AKOK GROUP.
