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
| Type | Playfair Display + Inter, self-hosted variable fonts via `next/font/local` |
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
npm run check:export # verify routes, links, sitemap, robots and 404 in out/
npm run check:live   # verify the deployed site behaves like the export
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
    motion/              # one-time reveal wrapper
    project/             # project portfolio cards
    seo/                 # structured data
    updates/             # updates list and empty state
    ui/                  # design-system primitives
  content/               # structured, bilingual editorial data
  fonts/                 # self-hosted variable fonts and their OFL licences
  i18n/                  # locale config and en/fr dictionaries
  lib/                   # small utilities (class names, contact delivery, fonts)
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
- **Contact routes, the confirmed phone/WhatsApp number and mailboxes** live in
  `src/content/contact.ts` and `src/content/site.ts`. `groupPhone` is the single
  source for the `tel:` and `wa.me` links. The current mailboxes use the
  reserved `.example` domain: they are placeholders, not real addresses.
- **Projects** are derived from the initiatives in `src/content/entity-pages.ts`
  by `src/content/projects.ts`, so the portfolio cannot claim more than the
  entity page. Publishing an approved project means adding a record with a
  status other than `proposal` and an approval reference.
- **Updates** live in `src/content/updates.ts` and ship empty: no announcement
  has been approved. Adding an entry renders it on `/en/news/` and `/fr/news/`
  with no layout change.
- **Public routes** are listed in `src/content/indexable.ts`; the sitemap and
  the export checks read that list, so a new page must be added there too.

Never add a corporate fact that the client has not confirmed. The `content
guard` runs in two directions: a denylist rejects registration numbers, founding
years, street addresses and certification claims, and the approved-claims
registry (`src/content/approved-claims.ts`) rejects any unregistered number or
entity name. It proves derivation from the approved corpus, not truth — editorial
approval remains a human control.

## Deployment

The site publishes to <https://mrobadiahej.github.io/akok/> from
[`github.com/MrObadiahEJ/akok`](https://github.com/MrObadiahEJ/akok). See
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the one-time Pages enablement
step, the workflow, the `NEXT_PUBLIC_BASE_PATH` and `SITE_URL` variables, custom
domains and the optional contact endpoint.

`npm run check:live` fetches the published site and asserts every route,
locale, canonical, sitemap entry and the robots rules — a green build is not
evidence that the site serves. The browser and accessibility measurements are
recorded in [`docs/QUALITY_REVIEW.md`](docs/QUALITY_REVIEW.md), the visual
direction in [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md) and the
feature-by-feature status in [`docs/FEATURE_STATUS.md`](docs/FEATURE_STATUS.md).
Brand derivatives and the artwork pipeline are documented in
[`docs/BRAND_ASSETS.md`](docs/BRAND_ASSETS.md).

`SITE_URL` (origin only) turns relative canonical URLs and sitemap entries into
absolute ones; unset, the build emits relative values rather than guessing a
domain.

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
