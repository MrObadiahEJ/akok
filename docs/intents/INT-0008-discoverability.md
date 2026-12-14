# INT-0008 — Discoverability and verification hardening

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0008
- **State:** realized
- **Work evidence:** [T-018 build plan](../sprints/s2/sprint-plans/build-plan.md#t-018-generate-sitemap-robots-canonical-and-hreflang-metadata), [T-019 build plan](../sprints/s2/sprint-plans/build-plan.md#t-019-isolate-the-base-path-build-and-add-the-approved-claims-registry)
- **Completion evidence:** [T-018 completion](../work/completed-tasks.md#t-018-sprint-2), [T-019 completion](../work/completed-tasks.md#t-019-sprint-2), [T-020 completion](../work/completed-tasks.md#t-020-sprint-2)
- **Code evidence:** [sitemap](../../src/app/sitemap.ts), [robots](../../src/app/robots.ts), [metadata helper](../../src/lib/metadata.ts), [site url](../../src/lib/site-url.ts), [approved claims](../../src/content/approved-claims.ts)
- **Test evidence:** [Sprint 2 test report](../sprints/s2/sprint-tests/test-report.md)
- **Documentation evidence:** [Deployment §3.1](../DEPLOYMENT.md), [Book of Intent §3.7](../BOOK_OF_INTENT.md)

## Intent
Make the exported site discoverable and make its verification trustworthy as the
route count grows:

- publish a base-path-aware `sitemap.xml` and `robots.txt`;
- emit a canonical URL and reciprocal `hreflang` alternates on every page;
- close the Sprint 0 test concerns that were accepted as caveats — the export
  suite mutating `out/` between builds (C-002) and the content guard being a
  denylist with no positive statement of what may be said (C-004).

The site has no server and no analytics, so the sitemap and canonical tags are
the only machine-readable map a crawler gets. As long as no canonical or
`sitemap.xml` exists, search engines must guess which locale and which URL
variant is authoritative.

## Hard boundary
`SITE_URL` is configuration, not a claim. No domain may be invented: when the
variable is unset the build emits a relative sitemap and no absolute canonical,
and the deployment documentation states what to set. Structured data must not
describe an organisation's legal identity, address or registration.

## Acceptance criteria
1. `out/sitemap.xml` lists every public route in both locales, with last
   modification derived from the build, and is valid XML.
2. `out/robots.txt` exists, allows crawling, points at the sitemap when an
   absolute site URL is configured, and never emits an invented domain.
3. Every page carries a canonical link and reciprocal `hreflang` alternates
   (`en`, `fr`, `x-default`) that resolve to routes present in the export.
4. The export test suite no longer leaves `out/` in a non-default state, and the
   suite is safe if files ever run concurrently (C-002 closed).
5. The content guard additionally asserts that every page's factual claims come
   from the approved content modules, so a new page cannot introduce prose that
   bypasses the registry (C-004 mitigated).

## Rationale
Route count is about to double for the two new page types; broken canonical or
sitemap entries at that scale are hard to spot by hand. Both test concerns are
cheap to fix now and expensive to diagnose later, and closing them raises the
value of every subsequent green run.

## Alternatives
- **Hand-written `sitemap.xml`:** rejected; it drifts silently when a route is
  added, which is exactly the failure this sprint is preventing.
- **A crawler-only check in CI against the deployed site:** rejected for now;
  deployment is still blocked on the client's repository and domain.
- **Drop the content guard:** rejected; a weaker guard that is honest about its
  limits (see the sprint 0 critique) is better than none, and the allowlist
  gives it a second, positive direction.

## Consequences
- `SITE_URL` becomes the one deployment variable that changes metadata output;
  unset builds stay correct on GitHub Pages project sites.
- The sitemap must be regenerated on each build; it is derived from the route
  modules, not hand-maintained.
- The content guard gains a registry of approved claims to maintain alongside
  the dictionaries.

## Transition history
- 2026-12-14: created as `proposed`.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 2 with the build plan above.
- 2026-12-14: `planned` → `active`; implementation started in sprint 2 (T-018).
- 2026-12-14: `active` → `realized`; sitemap, robots, canonical/hreflang, export isolation and the claims registry all verified; 137 tests passed at c5774ec.
