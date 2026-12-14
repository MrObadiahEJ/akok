# INT-0010 — Hosted delivery verification

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0010
- **State:** realized
- **Work evidence:** [T-023 build plan](../sprints/s3/sprint-plans/build-plan.md#t-023-add-the-deployed-site-checker), [T-024 build plan](../sprints/s3/sprint-plans/build-plan.md#t-024-document-the-real-delivery-state)
- **Completion evidence:** [T-023 completion](../work/completed-tasks.md#t-023-sprint-3), [T-024 completion](../work/completed-tasks.md#t-024-sprint-3)
- **Code evidence:** [Live checker](../../scripts/check-live.mjs), [tests](../../tests/unit/live-check.test.ts)
- **Test evidence:** [Sprint 3 test report](../sprints/s3/sprint-tests/test-report.md)
- **Documentation evidence:** [Deployment](../DEPLOYMENT.md), [Book §7.1](../BOOK_OF_INTENT.md)

## Intent
The repository is now public at `github.com/MrObadiahEJ/akok`, `dev` and `main`
are pushed, and `main` carries the sprint merge. The first Pages run failed at
`actions/configure-pages` because Pages has not been enabled on the repository,
which is a one-time repository setting the workflow cannot perform with the
default `GITHUB_TOKEN` despite `enablement: true`.

This intent turns the remaining deployment work into something verifiable from
outside the repository:

- document the real remote, the project-site URL and the one manual setting;
- add a deployed-site checker that asserts the live site behaves like the
  export (routes, language, canonical, sitemap, robots), so a green deploy is
  never assumed from a green build;
- record the hosted run status honestly, including a red run caused by a
  setting rather than by the code.

## Hard boundary
No domain may be invented. The checker's default target is the known project-site
URL derived from the repository, and it refuses to treat a redirect to a login
page as success. Documentation must not claim a working deployment until the
live checks pass.

## Acceptance criteria
1. `docs/DEPLOYMENT.md` names the real remote, the expected project-site URL,
   the exact setting to enable Pages and how to re-run the workflow.
2. `npm run check:live` fetches a site (default: the documented project-site URL,
   override by argument) and verifies: English and French roots return 200 with
   the right `lang`, the 20 public routes and the 404 file respond, `sitemap.xml`
   parses and lists 20 URLs, `robots.txt` allows crawling and advertises the
   sitemap, and every canonical/hreflang target resolves.
3. The checker reports a clear failure for a non-HTML response, a missing route,
   an unexpected locale or a sitemap/robots mismatch, and its exit code is
   non-zero when any check fails.
4. The checker works against the local preview server, so it is exercised in
   this sprint without depending on the hosted deployment.
5. The Book and the test report record the hosted run as failing at
   `Configure Pages` with the required manual step, not as a code defect.

## Rationale
A static export that builds and passes `check:export` locally can still fail on
Pages for reasons the repository cannot see: wrong base path, Pages disabled,
artifact layout, or a custom-domain redirect. A live checker converts those into
named failures. It also closes the Sprint 0 caveat C-005 in the only honest way
available: by reporting the hosted state accurately instead of implying a green
deployment.

## Alternatives
- **Wait for the client to enable Pages, then verify by hand:** rejected as the
  only method; a repeatable command is worth more than a one-off browser visit.
- **Use a link checker dependency (lychee, broken-link-checker):** rejected for
  now; the checks needed are few and already have a shape in
  `scripts/check-export.mjs`, and the project has kept its dependency surface
  minimal on purpose.
- **Claim deployment is complete from the local build:** rejected; that is the
  evidence drift this intent exists to prevent.

## Consequences
- One more npm script and a small Node script to maintain.
- The default target is a `github.io` project URL; when a custom domain is
  confirmed, `SITE_URL` and the checker argument change, not the site code.
- If Pages stays disabled, the checker fails with a 404/error page, which is the
  correct signal.

## Transition history
- 2026-12-14: created as `proposed` after the first hosted run failed at
  `Configure Pages`.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 3 with the build plan above.
- 2026-12-14: `planned` → `active`; implementation started in sprint 3 (T-023).
- 2026-12-14: `active` → `realized`; checker verified against the local preview and documented; the hosted run remains blocked on the Pages setting, recorded as such.
