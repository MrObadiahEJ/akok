# INT-0007 — Project and updates pages

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0007
- **State:** realized
- **Work evidence:** [T-015 build plan](../sprints/s2/sprint-plans/build-plan.md#t-015-build-the-project-portfolio-page), [T-016 build plan](../sprints/s2/sprint-plans/build-plan.md#t-016-build-the-updates-page-with-an-honest-empty-state), [T-017 build plan](../sprints/s2/sprint-plans/build-plan.md#t-017-wire-the-new-routes-through-navigation-and-locale-switching)
- **Completion evidence:** [T-015 completion](../work/completed-tasks.md#t-015-sprint-2), [T-016 completion](../work/completed-tasks.md#t-016-sprint-2), [T-017 completion](../work/completed-tasks.md#t-017-sprint-2), [T-020 completion](../work/completed-tasks.md#t-020-sprint-2)
- **Code evidence:** [project content](../../src/content/projects.ts), [updates content](../../src/content/updates.ts), [projects page](../../src/app/[locale]/projects/page.tsx), [news page](../../src/app/[locale]/news/page.tsx)
- **Test evidence:** [Sprint 2 test report](../sprints/s2/sprint-tests/test-report.md)
- **Documentation evidence:** [Book of Intent §3.6](../BOOK_OF_INTENT.md), [README](../../README.md)

## Intent
Complete the information architecture the vision describes but Phase 1 deferred:
a project page that gathers the group's stated initiatives in one place, and an
updates page that gives the group a public place to publish news once the client
authorises it.

Both pages must be able to exist truthfully *before* the client supplies
approved project records or news items. That means the pages are built around an
explicit empty state: the project page shows only initiatives the client has
already described (and labels each as a proposal, not an approved programme);
the updates page shows a documented "nothing published yet" state plus what will
appear there and how to be told when it does.

## Hard boundary
No project record may present approval, funding, partners, dates, budgets,
locations beyond what the brief already states, or completed work. No news item
may be fabricated to make the page look populated. The existing pending-fact
policy in INT-0002 applies unchanged.

## Acceptance criteria
1. `/en/projects/` and `/fr/projects/` exist in the static export and are
   reachable from the header, the footer and the homepage.
2. The project page lists every initiative described in the source brief with
   its entity, its stated objective, its status (proposal) and its outstanding
   confirmations, in both languages.
3. `/en/news/` and `/fr/news/` exist, state that no public update has been
   published yet, and describe what the channel will contain; when a first
   update is added to the content module the page renders it without a redesign.
4. Both pages keep one `h1`, one `main` landmark, unique localized metadata and
   a language switch that stays on the same page.
5. The content guard still passes: no invented partner, approval, date, budget,
   address, registration or certification appears on either page.

## Rationale
The vision's information architecture includes projects and news, and the
current site sends visitors to entity pages to discover the two initiatives.
Collecting them gives partners and institutions one reviewable place, and an
updates page with an honest empty state is cheaper than retrofitting a news
section after launch. It also removes the dead end where the homepage says
"updates pending" with nowhere to go.

## Alternatives
- **Wait for approved projects and real news before building the pages:**
  rejected. The structure and empty states are the deliverable; content is
  client input, and building the shell now avoids a later redesign.
- **Put projects on the homepage only:** rejected. The homepage must stay a
  router, not a catalogue (vision section 5.3).
- **Build a CMS-backed news feed:** rejected for Phase 1; static export has no
  server, and a content module plus rebuild is the agreed publishing model.

## Consequences
- Two more routes per locale to maintain and to include in navigation, the
  sitemap and the export checks.
- The updates page is intentionally sparse until the client supplies content;
  the page says so rather than implying inactivity.
- Navigation grows from five to seven items; the mobile menu and the footer
  column need to absorb that without crowding.

## Transition history
- 2026-12-14: created as `proposed` to cover the deferred Phase 1 IA items.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 2 with the build plan above.
- 2026-12-14: `planned` → `active`; implementation started in sprint 2 (T-015).
- 2026-12-14: `active` → `realized`; both routes ship in both locales with proposal labels, an explicit empty state and navigation coverage; 137 tests passed at c5774ec.
