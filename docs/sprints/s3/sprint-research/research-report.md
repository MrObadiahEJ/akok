# Sprint 3 Research Report

## Intents Reviewed
- [INT-0009 — Post-review presentation fixes](../../../intents/INT-0009-presentation-fixes.md) — created; relevance: defines the footer mailbox fix and the browser-review record that closes C-001; current state: proposed.
- [INT-0010 — Hosted delivery verification](../../../intents/INT-0010-hosted-delivery.md) — created; relevance: defines the deployed-site checker and the honest record of the failing Pages run; current state: proposed.
- [INT-0005 — GitHub Pages delivery](../../../intents/INT-0005-github-pages-delivery.md) — existing, realized; relevance: the workflow, base-path handling and export verification this sprint operates; current state: realized.
- [INT-0001 — Bilingual platform foundation](../../../intents/INT-0001-bilingual-platform-foundation.md) — existing, realized; relevance: the accessibility commitments (focus, targets, reduced motion) this sprint measures; current state: realized.
- [INT-0008 — Discoverability and verification hardening](../../../intents/INT-0008-discoverability.md) — existing, realized; relevance: sitemap, robots and canonical/hreflang are the live checks' contract; current state: realized.

## 1. Sprint Goal
Fix the one presentation defect found in the first browser review, record the
accessibility pass as evidence, and make the hosted deployment verifiable from
outside the repository. Pages is not enabled on the GitHub repository yet, so
the hosted run is red for a repository setting; this sprint cannot change that
setting, and says so instead of guessing.

## 2. Existing Code Survey
| File | Relevance | Notes |
|------|-----------|-------|
| `src/components/layout/Footer.tsx` | high | Footer grid is 4/2/2/2/2 at `lg`; the mail link uses `break-all` and wraps mid-word at 1215 px |
| `src/app/globals.css` | medium | Focus ring is `2px solid brass-600` with 3 px offset; `prefers-reduced-motion` already disables transitions, so no change is expected |
| `tests/unit/chrome.test.tsx` | high | Home of the shell assertions; the footer contract test belongs beside them |
| `scripts/check-export.mjs` | high | The export verifier whose checks the live checker mirrors |
| `scripts/serve-export.mjs` | medium | Local preview server at 4173, used to exercise the live checker |
| `.github/workflows/deploy-pages.yml` | high | Now sets `enablement: true` and passes `SITE_URL`; the first run still failed at Configure Pages |
| `docs/DEPLOYMENT.md` | high | Still describes a hypothetical remote; must name `MrObadiahEJ/akok` and the manual Pages step |
| `docs/work/remote-profile.md` | medium | Now `provider: github`; `check-substrate.sh` reports `substrate-complete` |
| `docs/sprints/s2/sprint-tests/critique.md` | medium | Carries C-001 (no browser pass) and C-005 (no hosted run); both are addressed or honestly closed here |
| `package.json` | medium | Needs a `check:live` script |

## 3. External Sources
- [GitHub Docs — Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) — confirms Pages must be configured on the repository and that Actions minutes differ for public repositories.
- [GitHub Docs — Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-a-github-pages-site) — the Source → GitHub Actions setting the workflow depends on.
- [actions/configure-pages](https://github.com/actions/configure-pages) — `enablement` input and its admin-permission requirement, which explains the observed failure.
- [web.dev — `prefers-reduced-motion`](https://web.dev/articles/prefers-reduced-motion) — the reduction contract already implemented in `globals.css`.
- [W3C WAI — Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) — the 2 px + contrast requirement used to judge the measured ring.

## 4. Risks, Unknowns, Dependencies
- **Risk:** the footer grid change squeezes the brand column at exactly 1024 px. Mitigation: verify at 1024 with a phone/tablet-width frame, and keep the tagline's `max-w-sm` so it reflows instead of overflowing.
- **Risk:** a live checker that hits GitHub while Pages is disabled reports a 404, which could be mistaken for a code bug. Mitigation: the checker's failure text names the URL and status and points at the Pages setting.
- **Risk:** the checker becomes a second, divergent copy of `check-export`. Mitigation: it reuses the route list by importing `src/content/indexable.ts` through a small compiled-free read, or duplicates the 10-route list in one place only; the sprint documents which.
- **Unknown:** whether `actions/configure-pages@v5` can enable Pages with the default token. Evidence says no: the run failed at that step, so the documentation treats it as a manual step.
- **Dependency:** no new packages; Node's `fetch` is available on Node 22 in CI and locally.

## 5. Recommended Approach
Primary: change the footer columns to 3/2/2/2/3 and the mail link to
`break-words`, add a class-contract test, and write the browser-review record
into `docs/QUALITY_REVIEW.md` with the measurements taken. Add
`scripts/check-live.mjs` with an exported `checkSite(baseUrl, fetcher)` function
so it can be unit-tested against a fake fetcher and run against
`http://localhost:4173` locally, then document the real remote and the one-time
Pages setting.

Alternative considered: fix the footer and stop there. Rejected because the
deployment is now the only thing between the project and its goal, and a checker
is the difference between "it built" and "it serves".

## Artifacts
- `research-report.md` (this file) — sprint 3 provenance.
- Browser measurements taken before planning: viewport 1215 px, `scrollWidth`
  1215 (no overflow), focus ring `2px solid rgb(127, 96, 42)`, Lighthouse
  100/100/100 on five routes, mailbox box 145 px wide and 2 lines tall.

## Budget Override
Not required: the code survey lists 10 files (limit 20) and the source list has
5 entries (limit 5).
