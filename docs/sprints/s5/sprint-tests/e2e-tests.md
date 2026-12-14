# Sprint 5 — End-to-End Test Record

## Export
```
check-export: OK — 24 HTML files, 20 routes, root-relative, no origin
              (sitemap: 20 URLs; robots: no origin; brand: 3 derivatives)
```
`out/brand/` holds the three derivatives (36 kB total); `out/logo/` is absent.

## Base path
The `/akok` build passes: every asset URL, including the new brand files, is
prefixed. The derivatives are referenced through `withBasePath`, so this is the
regression that the suite exists to catch.

## Live
```
check-live: OK — https://mrobadiahej.github.io/akok (43 requests; sitemap: 20 URLs)
```
This runs against the sprint-4 build until the sprint-5 merge publishes; the
post-merge run is the one that serves the logo and the motion layer.

## Browser checks (recorded in QUALITY_REVIEW §7)
- Header emblem loaded (naturalWidth 128), `aria-hidden`, no lazy.
- Entity marks: immobilier + foundation images; sécurité typographic.
- Four reveal sections: `pending` → `visible` on scroll, no re-animation.
- 0 horizontal overflow at 1215 px on `/en/` and `/fr/foundation/`.
- Lighthouse 100 / 100 / 100 on `/en/`.
