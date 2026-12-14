# Sprint 4 — Integration and End-to-End Test Record

## Integration
`npx vitest run tests/integration` — 6 tests, pass.

The shell gained a utility bar above the header. The integration suite confirms
the invariants still hold: the skip link precedes every other focusable element,
`main` keeps `id="main"` and `tabIndex={-1}`, the header stays sticky below the
bar, and the footer still renders the five columns with the corrected widths from
sprint 3.

## End-to-end

### Export
```
check-export: OK — 24 HTML files, 20 routes, root-relative, no origin
              (sitemap: 20 URLs; robots: no origin)
```

### Base path
The dual-build suite caught a real regression during this sprint: the utility
bar's contact link was a plain `<a>`, so `next/link`'s base-path prefixing was
bypassed and every page emitted `href="/en/contact/"` instead of
`/akok/en/contact/` under `NEXT_PUBLIC_BASE_PATH=/akok`. The link became a
`next/link`; the suite passes again (4 tests). This is the second time the
base-path suite has paid for itself.

### Live
```
check-live: OK — https://mrobadiahej.github.io/akok (43 requests; sitemap: 20 URLs)
```
The deployed Pages site still serves the pre-sprint-4 export at the time of
writing; the post-merge run is the one that publishes the phone number and the
new layout.

### Vercel
The same commit built and served at `https://akok-nine.vercel.app` and passed
`check:live` before this sprint's changes. The project is not linked to the
account yet, so no automatic `dev`-preview / `main`-production pipeline exists
there; that is the next infrastructure step, not a code issue.

## Browser review
Sprint 4 re-measurement is recorded in `docs/QUALITY_REVIEW.md` §6:

| Check | Result |
| --- | --- |
| Lighthouse `/en/` | 100 / 100 / 100 |
| Lighthouse `/en/contact/` | 100 / 100 / 100 |
| Overflow at 1215 px | 0 |
| Utility bar at 1215 px | visible, `hidden lg:block` |
| Phone rendering | `+237 696 220 316`, `tel:+237696220316` |
| WhatsApp rendering | `wa.me/237696220316`, `noreferrer noopener` |

A transient accessibility drop to 96 (entity numerals at 3.1:1, plus an
`aria-label` that did not match the visible card text) was found and fixed in
the same pass.
