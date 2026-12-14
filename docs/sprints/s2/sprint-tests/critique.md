# Test Critique — Sprint 2

## Concerns

### C-206: Header no longer links the three entities
- **Where:** `tests/unit/chrome.test.tsx` `test_header_exposes_projects_and_updates`
- **Quote:** "// The entity links stay in the mobile menu and footer, not the top bar."
- **Failure mode:** intent-coverage
- **Why it matters:** the test locks in a navigation change that a client reviewer might reject; the previous header exposed all three entities directly, and a partner looking for Sécurité now needs one more click.
- **Suggested response:** proceed-with-caveats — the entities remain reachable from the mobile menu, footer, homepage grid and about page. The plan critique (C-201) recorded the trade-off before the build, and the Book documents it. If the client objects, restoring entity items is a one-line change to `navItems`.

### C-207: Sitemap `lastModified` is the build clock
- **Where:** `src/content/indexable.ts`, `test_every_sitemap_entry_has_lastmod_and_priority`
- **Quote:** "`lastModified: buildDate`"
- **Failure mode:** weak-assertion
- **Why it matters:** every rebuild claims every page changed, which teaches crawlers to distrust the date; the test only checks the field is a `Date`.
- **Suggested response:** proceed-with-caveats — there is no per-page modification source in a static export without a content database. The date is honest about *this* build; when a CMS supplies `updatedAt`, the mapper changes in one place.

### C-208: Content guard still cannot see rendering
- **Where:** `tests/unit/content-guard.test.ts`
- **Quote:** "collect every publishable leaf string from a content tree"
- **Failure mode:** weak-assertion
- **Why it matters:** a claim interpolated at render time from a computed value (a year, a count) would bypass the corpus entirely.
- **Suggested response:** proceed-with-caveats — no component currently computes copy; the export-level link checks and the manual review catch what the corpus cannot. The registry is a second direction, not a proof, and every document says so.

### C-209: Empty updates page may read as unfinished to a visitor
- **Where:** `tests/unit/updates.test.tsx` empty-state assertions
- **Quote:** "test_updates_page_empty_state_is_explicit"
- **Failure mode:** intent-coverage
- **Why it matters:** the page is linked from the primary navigation, so a visitor can land on a page that says nothing happened; tests confirm the copy is honest but not that it is useful.
- **Suggested response:** proceed-with-caveats — the page explains the approval process and routes to projects and contact. The alternative, inventing a first post, violates the brief. The plan critique (C-205) recorded this before the build.

### C-210: `SITE_URL` is untested against a real deployment
- **Where:** `tests/unit/seo.test.tsx`, `tests/e2e/base-path-export.test.ts`
- **Quote:** "process.env.SITE_URL = \"https://example.org\""
- **Failure mode:** evidence-drift
- **Why it matters:** the tests prove the composition of origin + base path, but not GitHub Pages' actual header handling or the client's DNS; a wrong `SITE_URL` ships silently.
- **Suggested response:** proceed-with-caveats — `check-export` prints whether an origin was used, so the deploy log shows it. The first hosted run belongs to the deployment milestone, which is still blocked on the client's repository and domain.

## Confidence
proceed-with-caveats
