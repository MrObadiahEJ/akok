# INT-0005 — GitHub Pages delivery

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0005
- **State:** realized
- **Work evidence:** [T-009 build plan](../sprints/s0/sprint-plans/build-plan.md#t-009-add-github-pages-delivery-and-project-documentation)
- **Completion evidence:** [T-009 completion](../work/completed-tasks.md#t-009-sprint-0)
- **Code evidence:** [Pages workflow](../../.github/workflows/deploy-pages.yml), [export checker](../../scripts/check-export.mjs)
- **Test evidence:** [Sprint 0 test report](../sprints/s0/sprint-tests/test-report.md)
- **Documentation evidence:** [Deployment guide](../DEPLOYMENT.md)

## Intent
Make the repository deploy-ready for GitHub Pages with no manual build step on
the developer's machine. A workflow builds the static export and publishes it,
the application supports an optional repository sub-path, and the deployment
procedure is documented for both a project site and a custom domain.

## Acceptance criteria
1. A build with `NEXT_PUBLIC_BASE_PATH=/<repo>` produces HTML whose internal
   links resolve under that prefix, and a build with the variable unset produces
   root-relative links.
2. `.github/workflows/deploy-pages.yml` builds on pushes to `main` and publishes
   the export through the official Pages actions, with the required
   `pages`/`id-token` permissions and a concurrency guard.
3. The export includes `.nojekyll` so that Next.js asset folders are served
   as-is.
4. `docs/DEPLOYMENT.md` documents repository creation, the Pages source setting,
   `NEXT_PUBLIC_BASE_PATH`, custom-domain setup, and the fact that the Sprint
   Loops remote profile is currently `local-only`.
5. The build and deployment require no repository secrets beyond the automatic
   `GITHUB_TOKEN`.

## Rationale
The client asked for a build that is ready to publish on GitHub Pages. The
vision's hosting section (10.1) treats deployment as part of the initial
release, and Pages keeps operating cost at zero while the group's domain and
hosting ownership are still being confirmed (section 6.6).

## Alternatives
- **Vercel deployment:** deferred; it remains a suitable target once the client
  owns the account, but Pages is the requested first destination.
- **Committing prebuilt HTML:** rejected; it makes the published site drift from
  the source and defeats review.

## Consequences
- Relative-path handling must be exercised, or assets break on project pages.
- A custom domain later requires only a `CNAME` record and DNS work; the
  workflow does not change.

## Transition history
- 2026-12-13: created as `proposed`.
- 2026-12-13: `proposed` → `planned`; accepted into sprint 0 with the build plan above.
- 2026-12-13: `planned` → `active`; implementation started in sprint 0 (T-009).
- 2026-12-13: `active` → `realized`; acceptance criteria satisfied by Sprint 0 (base-path-aware static export, Pages workflow, postbuild 404/.nojekyll and deployment documentation are in place; first hosted run remains for the client).
