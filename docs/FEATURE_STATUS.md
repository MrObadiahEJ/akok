# Feature status — what is implemented, and how much

**Date:** 2026-12-14 · **Build:** sprint 5 · **Repository:** `github.com/MrObadiahEJ/akok`

This is the honest answer to "how much of the frontend is done". The percentage
depends entirely on the denominator, so four are given. Every number is derived
from the table below; nothing is asserted without a row.

## 1. How to read this

- **delivered** — works in production, has tests and appears in the export.
- **partial** — partially shipped; the gap is named.
- **missing** — expected for a corporate site, not built yet.
- **blocked** — needs a client input or account action.
- **out of scope** — deliberately excluded from Phase 1 in the Book of Intent.
- **future** — a later phase, gated on legal/organisational readiness.

## 2. The table

| # | Feature | Phase | Status | Evidence |
|---|---------|-------|--------|----------|
| 1 | Static Next.js export, no server | 1 | delivered | `output: 'export'`, `out/` verified by `check:export` |
| 2 | French/English routes and switcher on every page | 1 | delivered | 20 routes, locale round-trip test |
| 3 | Typed dictionaries with parity enforcement | 1 | delivered | `fr.ts` typed against `en.ts`, parity test |
| 4 | Design tokens (colour, type, radius, focus) | 1 | delivered | `src/app/globals.css` |
| 5 | Global chrome: header, mobile menu, footer, skip link | 1 | delivered | shell tests, keyboard test |
| 6 | Homepage: hero, intro, entities, initiatives, approach, updates, partnership, contact | 1 | delivered | `src/app/[locale]/page.tsx` |
| 7 | About page with confirmed/pending split | 1 | delivered | `about` tests |
| 8 | Three entity overviews with services and initiatives | 1 | delivered | entity tests |
| 9 | Project portfolio with proposal labels | 1 | delivered | `projects` tests |
| 10 | Updates index with honest empty state | 1 | delivered | `updates` tests |
| 11 | Contact page, six categories, validated form, mailto/endpoint fallback | 1 | delivered | `contact-form` tests |
| 12 | Privacy notice and legal notice | 1 | delivered | `legal` tests |
| 13 | Bilingual 404 | 1 | delivered | `postbuild.mjs`, export check |
| 14 | SEO: canonical, hreflang, sitemap, robots | 1 | delivered | `seo` tests, live check |
| 15 | Accessibility fundamentals: landmarks, focus, 44 px targets, reduced motion | 1 | delivered | `QUALITY_REVIEW.md`, Lighthouse 100 |
| 16 | Motion layer: hero entrance, one-time section reveal | 1 | delivered | `motion` tests |
| 17 | Client artwork in the interface | 1 | partial | 3 of 4 marks ship; sécurité trace unusable, masters pending |
| 18 | Social preview image (Open Graph / Twitter) | 1 | missing | no `og:image`; needs an authorised artwork frame |
| 19 | Analytics | 1 | out of scope | privacy decision: none installed |
| 20 | CMS or admin interface | 1 | out of scope | rebuild-on-change model |
| 21 | Site search | 1 | out of scope | small IA; static export |
| 22 | Galleries / photo pages | 1 | out of scope | no authorised photography |
| 23 | Online donations | future | future | gated on legal status, provider, accountability |
| 24 | Client portal or accounts | future | out of scope | no requirement yet |
| 25 | Recruitment workflow | future | out of scope | no requirement yet |
| 26 | Project detail pages | future | out of scope | portfolio index only |
| 27 | News permalinks, RSS/Atom | future | out of scope | index only |
| 28 | Custom domain | — | blocked | DNS ownership and domain choice |
| 29 | Official entity mailboxes | — | blocked | `.example` placeholders in use |
| 30 | Legal identity, registration, address | — | blocked | prohibited until confirmed |
| 31 | Authorised photography | — | blocked | none supplied |
| 32 | Approved project records and news items | — | blocked | nothing approved for publication |
| 33 | Automatic Vercel deploys | — | blocked | Vercel GitHub App not installed |
| 34 | Group phone / WhatsApp number | 1 | delivered | `+237 696 220 316`, tests |

Total rows: **34**.

## 3. Derived counts

| Status | Rows |
|--------|------|
| delivered | 17 |
| partial | 1 |
| missing | 1 |
| blocked | 6 |
| out of scope | 8 |
| future | 1 |

Counting `partial` as half a feature:

### Lens A — Phase 1 interface scope (rows 1–17)

16 delivered + 0.5 partial = **16.5 / 17 = 97%**

### Lens B — Interface plus production web essentials (rows 1–18)

16.5 / 18 = **92%** (the social preview image is the only interface item missing)

### Lens C — Full vision, including later phases (all 34 rows)

17 delivered + 0.5 partial = **17.5 / 34 = 51%**

The other 49% is not unfinished interface: 8 rows are deliberately out of scope,
1 is a gated future phase, and 6 are blocked on client input or accounts.

### Lens D — Client-dependent items (rows 17, 28–34)

1 delivered (phone) + 0.5 partial (artwork) = **1.5 / 8 = 19%**

## 4. What the 3% of Lens A actually is

| Gap | Consequence | Resolution |
|-----|-------------|------------|
| Sécurité artwork | Entity card uses a typographic mark | Supply a vector master or a clean trace |
| Social preview image | Shared links show no image | Approve a frame built from the group emblem |
| Logo masters | Shipped marks are derivatives of traces | Supply official vector files |

## 5. What "done" cannot mean yet

- 6 rows are blocked on the client: domain, mailboxes, legal identity,
  photography, approved content, Vercel account link.
- Publishing is live on GitHub Pages; Vercel serves the same build but deploys
  manually until the GitHub App is installed.
- No analytics is a decision, not a gap. The privacy notice says so.

## 6. Recompute

Count rows in §2 by status (`grep -c '| delivered |' docs/FEATURE_STATUS.md`),
apply the same half-credit rule for `partial`, and divide by the row count for the
lens you want. The test `feature-status` asserts the counts above still match the
table.
