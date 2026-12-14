# AKOK GROUP — Book of Intent

**Version:** 0.1.0\
**Date:** 2026-12-13\
**Companion documents:** [`PROJECT_VISION.md`](PROJECT_VISION.md) (client brief),
[`DEPLOYMENT.md`](DEPLOYMENT.md), the Project Book under [`intents/`](intents/),
[`work/`](work/) and [`sprints/`](sprints/).

> This document translates the approved vision into implementation intentions,
> architectural decisions, boundaries and milestones. It is not a second source
> of truth for project state: durable intent lives in `docs/intents/`, execution
> state in `docs/work/`, and sprint provenance in `docs/sprints/`. Where this
> document and an intent chapter disagree, the intent chapter wins and this
> document is corrected.

## 1. Purpose

Build one coherent digital home for AKOK GROUP: a credible, bilingual corporate
platform that presents the parent identity and its three entities, routes each
audience to the right organisation, and states only what the client has
confirmed. The platform must be cheap to operate, straightforward to maintain
by a small team, and extensible toward a CMS, fundraising or a client portal
without a redesign.

## 2. Phase 1 scope

### In scope

- One Next.js application, statically exported.
- French and English for every public page, with a visible language switch.
- Group homepage: positioning, entities, featured initiatives, approach,
  updates state, partnership invitation, contact.
- About page with an explicit confirmed/pending split.
- Entity overview pages for AKOK Immobilier & Investissement, AKOK Sécurité and
  the Love and Justice Foundation, including their strategic initiatives.
- Contact page with six routed enquiry categories and a validated form.
- Project portfolio page gathering the group's stated initiatives, each labelled
  as a proposal with its outstanding confirmations.
- Updates page with an honest empty state, ready for the client's first approved
  announcement.
- Privacy notice and legal notice in both languages.
- GitHub Pages deployment with a base-path-aware build.
- Discoverability basics: generated `sitemap.xml`, `robots.txt`, per-page
  canonical URLs and reciprocal `hreflang` alternates.
- Accessibility, performance and SEO fundamentals (semantic landmarks, one
  `h1` per page, keyboard operation, metadata, no tracking scripts).

### Explicitly out of scope in Phase 1

- A CMS or admin interface.
- Online donation or crowdfunding collection.
- Project and news *detail* pages, galleries and individual update permalinks;
  the portfolio and updates index pages are delivered in Sprint 2.
- Recruitment application workflows.
- Analytics or marketing pixels.
- Authentication, client accounts or enquiry tracking.
- Subdomains per entity (the path model is used; see §3.1).
- Legal advice or a binding privacy policy: the pages are provisional.

Deferred items are queued as work only when a later sprint plans them; they are
not implied by this document.

## 3. Architectural decisions

### 3.1 One application, path-based entity sections

`/en` and `/fr` route trees contain `/about`, `/projects`, `/news`,
`/immobilier`, `/securite`, `/foundation`, `/contact`, `/privacy` and `/legal`.
Entity routes keep the
brand name in both languages, because the entities are proper names; only the
surrounding copy is translated. Paths were chosen over subdomains for the first
release: one deployment, one navigation model, one design system, one
certificate. A later subdomain split, if the client insists, is a hosting and
information-architecture decision, not a reason to duplicate the application.

### 3.2 Static export instead of a server

`output: 'export'` produces `out/`. Consequences accepted:

- no API routes, server actions or server-side form handling;
- contact delivery uses a configured endpoint or a pre-filled mail draft;
- content changes require a rebuild (acceptable while publishing cadence is
  low; a CMS is the Phase 4 answer, not a Phase 1 requirement).

Benefits: zero server cost, no runtime patch surface, trivially cacheable, and
hosting on GitHub Pages with no account beyond the repository.

### 3.3 Typed dictionaries instead of an i18n runtime

Interface copy lives in `src/i18n/dictionaries/en.ts`; `fr.ts` is typed against
it. Adding a key without translating it is a compile error, and a parity test
fails on drift. Routes are explicit (`localizedPath`) rather than negotiated by
middleware, because static export has no request-time middleware.

The trade-off is that a new language is a new dictionary plus a route segment,
not a configuration flag. That matches the two-language requirement.

### 3.4 Editorial data separated from presentation

Entity names, services, pending items, initiatives and contact routes are
structured modules under `src/content/`. Components never embed corporate
facts. This keeps the "confirmed vs pending" policy auditable and makes a later
CMS migration a matter of replacing the content loader.

### 3.5 Design tokens, no invented brand assets

Colour, type and spacing are defined once in `src/app/globals.css`. The
client supplied logo references but no production files are in the repository,
so the site uses typographic wordmarks and letter marks. Redrawing or
approximating a supplied logo is prohibited by the brief; the placeholders are
labelled as provisional in this Book and in the README.

### 3.6 Proposals, not projects

The project portfolio is generated from the initiatives already described in
`src/content/entity-pages.ts`; it adds no prose of its own beyond structural
labels. A record leaves `proposal` status only when the client confirms it in
writing and an approval reference is recorded. The updates page is shipped with
an empty module (`src/content/updates.ts`) and says plainly that nothing has been
approved, rather than inventing a first post.

### 3.7 Relative metadata until the domain is confirmed

`SITE_URL` is an optional build variable holding an origin only. When it is
unset, canonical URLs, `hreflang` targets and sitemap entries stay relative and
`robots.txt` omits a `Sitemap:` line. This is valid, and it avoids publishing a
guessed domain as if it were the client's. Structured data is a `WebSite` node
only: no legal name, address, registration or contact detail is expressed there.

### 3.8 Provisional accents

Entity accent colours (navy/brass for Immobilier, charcoal for Sécurité, green
for the Foundation) communicate distinction without claiming to reproduce the
final identities. They are one token per entity and can be replaced in
`src/content/entities.ts`.

## 4. Information boundaries

The client is the source of truth. The site states the following as confirmed,
because the brief states them:

- the group presents three entities in real estate, security and social impact;
- each entity's high-level field of activity;
- the foundation's four support areas (legal, medical, psychological, material);
- the existence of the housing objective and the prison agricultural initiative
  **as client-described projects**.

The site must not state, and the `content guard` test rejects:

- a legal name, legal form, registration number, capital or registered office;
- a founding year, director or authorised representative;
- an official telephone number, real email address or social account;
- a licence, certification, accreditation or operational guarantee;
- a partner, client reference or completed project;
- approval, funding or a delivery date for either strategic initiative;
- identifiable beneficiary information.

Since Sprint 2 the guard also works in the opposite direction: every published
number and entity name must exist in `src/content/approved-claims.ts`. That
proves the copy derives from the approved corpus; it does not prove the corpus is
correct, which stays a human approval (see §6).

Provisional mailboxes use the reserved `.example` domain and are visibly labelled
as provisional. Project descriptions carry a proposal notice. Legal pages carry
a provisional-notice banner.

## 5. Milestones

| Milestone | Content | State |
| --- | --- | --- |
| M0 — Substrate | Project Book, branches, CI from Sprint 0, GitHub Pages workflow | delivered in Sprint 0 |
| M1 — Platform foundation | static export, bilingual routes, design system, chrome | delivered in Sprint 0 |
| M2 — Group presentation | homepage, about, three entity overviews | delivered in Sprint 0 |
| M3 — Engagement | contact form, privacy and legal pages | delivered in Sprint 0 |
| M4 — Delivery | Pages workflow, export verification, deployment docs | delivered in Sprint 0 |
| M4b — Information architecture | project portfolio, updates index, sitemap, robots, canonical and hreflang | delivered in Sprint 2 |
| M4c — Hosted delivery | repository published publicly, live-site checker, deployment guide | delivered in Sprint 3; Pages enabled and green in Sprint 4 |
| M4d — Contact and identity | confirmed phone/WhatsApp number, institutional design pass | delivered in Sprint 4 |
| M5 — Client review | replace placeholders with approved facts, logos, photographs and mailboxes | **blocked on client input** |
| M6 — Publishing depth | news, project portfolio, galleries, impact reporting | future sprint, not planned |
| M7 — Fundraising | donation flow only after legal, payment-provider and accountability approval | future, gated |

## 6. Content ownership and approval

- Every entity designates one person authorised to approve its public content.
- The development team may propose structure and neutral wording; it may not
  promote a proposal to a fact.
- A change from "pending" to "confirmed" requires the client's written
  confirmation, recorded in the relevant intent's Transition history and in the
  content module.
- Logos, photographs and testimonials require authorisation, and beneficiary
  material additionally requires informed consent.

## 7. Accessibility and performance commitments

- Landmarks (`header`, `nav`, `main`, `footer`), a skip link and one `h1` per
  page.
- Visible focus, keyboard-operable menu, `aria-expanded` state, Escape to close
  and focus return.
- 44 × 44 CSS pixel minimum targets for controls.
- Localized `lang` attributes on the document and on language links.
- No animation beyond short colour/transform transitions; reduced-motion is
  honoured.
- No web font download, no analytics script, no third-party embed: the page is
  text, CSS and the Next.js runtime needed for the menu and form.
- Images, when supplied, must be optimized and given meaningful alternative
  text; decorative graphics stay `aria-hidden`.

### 7.1 Delivery state

The repository is public at `github.com/MrObadiahEJ/akok`; `dev` is unstable,
`main` is stable, and `main` carries the sprint checkpoint. GitHub Pages is
enabled (Source: GitHub Actions) and the workflow is green; the site serves at
`https://mrobadiahej.github.io/akok/` and `npm run check:live` passes against it.
A Vercel project (`ej-816d/akok`) serves the same build at
`https://akok-nine.vercel.app` and passes the same live checks. Its repository
connection is pending installation of the Vercel GitHub App, so the
`main`-production / `dev`-preview policy is documented but not yet enforced
there; production is currently deployed manually with `vercel deploy --prod`.

## 8. Security and privacy decisions

- No secret is committed; `.env.example` documents only public build-time
  variables.
- The Pages workflow uses the automatic `GITHUB_TOKEN` and OIDC; no repository
  secret is required.
- The contact form collects the minimum needed to answer an enquiry and requires
  explicit consent.
- Without an endpoint, no data leaves the visitor's machine until they send the
  mail themselves.
- With an endpoint, its provider becomes a data processor; its terms, retention
  and spam handling must be reviewed before launch.
- No analytics is installed by default, and the privacy notice says so.

## 9. Open questions for the client

Group: official legal name and form; registration details; registered office;
establishment date; directors and representatives; official email addresses and
social accounts (the telephone/WhatsApp number is confirmed); legal relationship
between the parent and each entity; preferred default language; domain ownership
and DNS access.

Immobilier: official description; confirmed service catalogue; official name and
status of the housing initiative; status of the five units in Soa; authorised
plans, visuals, budgets and schedule; completed/ongoing references; enquiry
address.

Sécurité: official description; confirmed service catalogue; licences and
authorisations; authorised photographs; quotation contact; recruitment needs.

Foundation: official description and legal status; confirmed intervention areas
and capacity; authorised photographs and materials; partners and institutional
authorisations; official name and status of the agricultural initiative; funding
model and accountability; approved donation and partnership contacts.

Projects and updates: an approved project record for each initiative, including
its official name, status, authorisations, partners, funding model and schedule;
which entity may publish first; an approved first announcement, if any; the
publishing cadence and who signs off each update; whether a feed is wanted.

Delivery: who administers the GitHub repository and its Pages setting; whether a
custom domain is planned and who controls its DNS; whether an approved first
release should be announced.

Brand and delivery: production logo files (vector or transparent raster); domain
and extension; hosting ownership; official mailboxes; final accent colours;
whether a form provider is authorised and which one. The client supplied
reference images on 2026-12-14; the vector reconstruction was paused at the
client's request and remains deferred (INT-0006).

Discoverability: the final public origin for `SITE_URL`; whether the client wants
search-console verification, an Open Graph image set or an RSS/Atom feed.

## 10. Definition of done for Phase 1

Phase 1 is ready for client review when:

- all pages render in both languages and every internal link resolves;
- the sitemap lists every public route once and `robots.txt` names no guessed
  domain;
- the static export builds from a clean checkout with no secrets;
- the Pages workflow publishes successfully;
- no unconfirmed corporate or legal detail is presented as fact;
- the client can review wording, structure and placeholders and request changes
  through the repository.

Phase 1 is **not** publication-complete until the client supplies the items in
§9, approves the wording and authorises the visual assets.
