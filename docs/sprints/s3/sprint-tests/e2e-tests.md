# Sprint 3 — End-to-End Test Record

## Export suites
`npx vitest run tests/e2e` — 20 tests, pass. Unchanged from Sprint 2: the
default and `/akok` builds still resolve every link, crawler file and canonical.

## Export verifier
```
check-export: OK — 24 HTML files, 20 routes, root-relative, no origin
              (sitemap: 20 URLs; robots: no origin)
```

## Live checker against the local preview
```
npm run check:live -- http://localhost:4173
check-live: OK — http://localhost:4173 (43 requests; sitemap: 20 URLs; robots: no sitemap line)
```
43 requests = 20 page fetches + sitemap + 20 sitemap targets + robots + the 404
probe. The 404 probe confirms the static host answers unknown paths with 404
rather than a catch-all page.

## Live checker against the deployed site
```
npm run check:live
```
Result at the time of writing: **fails**, 20 routes and both crawler files return
404, and the command prints the Pages hint. That is the correct signal for a
repository whose Pages source is not enabled yet; it is recorded here so the
failure is not mistaken for a code defect later.

## Hosted workflow
| Item | Value |
| --- | --- |
| Run | [#49185386193](https://github.com/MrObadiahEJ/akok/actions/runs/49185386193) |
| Branch / commit | `main` / `92d6a38` |
| Result | `completed / failure` |
| Failing step | **Configure Pages** (`actions/configure-pages@v5`) |
| Everything after | skipped (install, typecheck, test, build, verify, upload) |
| Deploy job | skipped |

Cause: Pages is not enabled on the repository. `enablement: true` is already set
in the workflow, but the action needs admin rights the default `GITHUB_TOKEN`
does not carry. The fix is a repository setting, not a code change:

> Settings → Pages → Build and deployment → Source: **GitHub Actions**, then
> re-run the workflow.

## Browser checks
Recorded in [`docs/QUALITY_REVIEW.md`](../../QUALITY_REVIEW.md): five Lighthouse
runs at 100/100/100, focus-ring measurement, 390 px stacking, no horizontal
overflow at 1215 px, and the mailbox defect before and after the fix.
