# Deployment — GitHub Pages

The site is a static export (`out/`) and needs no server. It is published from
**`github.com/MrObadiahEJ/akok`** as a GitHub Pages project site:

```
https://mrobadiahej.github.io/akok/
```

All commands run from the repository root.

## 1. Repository state

| Branch | Role |
| --- | --- |
| `main` | published branch; the Pages workflow runs only here |
| `dev` | work branch; every sprint lands here first |

`main` carries the sprint checkpoint merge. Opening a pull request from `dev` to
`main` and merging it is the publishing action; the protocol's remote profile
(`docs/work/remote-profile.md`) records `provider: github` and
`mergePolicy: human-approve`.

```bash
git switch dev && git push origin dev
# Open dev -> main on GitHub and merge, or locally:
git switch main && git merge --no-ff dev && git push origin main
```

## 2. Enable Pages (one-time, required)

The workflow cannot do this with the default `GITHUB_TOKEN`; the first run
failed at **Configure Pages** for exactly this reason.

1. Repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Re-run the workflow: **Actions → Deploy to GitHub Pages → Re-run all jobs**
   (or push any commit to `main`).

No branch or folder selection is needed: `.github/workflows/deploy-pages.yml`
builds, tests, verifies and publishes the artifact.

## 3. The sub-path, and why it matters here

A project site is served from `/akok/`. `actions/configure-pages` reports that
path and the workflow passes it as `NEXT_PUBLIC_BASE_PATH`; `next.config.ts`
applies it as `basePath`, so every link and asset is prefixed. The value for
this repository is `/akok`.

Local equivalents:

```bash
# Root-relative build (custom domain or user site)
npm run build && npm run preview          # http://localhost:4173/en/

# Exactly what Pages builds
NEXT_PUBLIC_BASE_PATH=/akok npm run build
NEXT_PUBLIC_BASE_PATH=/akok npm run preview
# http://localhost:4173/akok/en/
```

## 4. Verification

Three layers, each answering a different question:

| Command | Question |
| --- | --- |
| `npm test` | does the code behave (unit, integration, export suites)? |
| `npm run check:export` | are the files in `out/` complete and internally consistent? |
| `npm run check:live` | does the **served** site behave like the export? |

`check:export` verifies all 20 routes, the sitemap (one `<loc>` per route, all
resolving), `robots.txt` (no guessed origin), link integrity, the absence of
image-optimizer URLs and that the client reference images were pruned. Use it
with the same environment as the build:

```bash
NEXT_PUBLIC_BASE_PATH=/akok npm run check:export
SITE_URL=https://mrobadiahej.github.io npm run check:export -- --site-url https://mrobadiahej.github.io
```

`check:live` fetches the deployed site (default
`https://mrobadiahej.github.io/akok`, override with an argument) and asserts 20
routes return 200 with the right `<html lang>`, each page has a canonical link,
every sitemap entry resolves, `robots.txt` allows crawling, an unknown path
returns 404, and a GitHub sign-in page is never mistaken for the site:

```bash
npm run check:live                                  # the deployed project site
npm run check:live -- http://localhost:4173          # the local preview
```

If Pages is disabled, this command fails with 404s and prints the setting to
change — that is the correct signal, not a code defect.

### 4.1 Canonical URLs, sitemap and robots

`SITE_URL` is an optional public **origin** (`https://mrobadiahej.github.io`, no
path). It changes three outputs:

| `SITE_URL` | canonical / hreflang | `sitemap.xml` | `robots.txt` |
| --- | --- | --- | --- |
| unset | relative URLs (`/akok/en/projects/`) | relative `<loc>` entries | no `Sitemap:` line |
| set | absolute URLs (`https://mrobadiahej.github.io/akok/en/projects/`) | absolute `<loc>` entries | `Sitemap: …/sitemap.xml` |

Relative output is valid, so the default build is honest while the domain is
unconfirmed. To publish absolute URLs, add a repository variable:

```bash
# Settings → Secrets and variables → Actions → Variables → New repository variable
SITE_URL=https://mrobadiahej.github.io
```

The sitemap comes from `src/content/indexable.ts`; canonical and `hreflang` come
from `src/lib/metadata.ts`. A new route must be added to `src/content/site.ts`
and `src/content/indexable.ts`, and `check:export` then fails if the export or
sitemap lacks it.

## 4.2 Vercel (secondary host)

Vercel runs the same static export with no base path, because a Vercel project
serves from the domain root.

Verified state (2026-12-14):

| Item | Value |
| --- | --- |
| Project | `ej-816d/akok`, linked with `vercel link` |
| Production URL | `https://akok-nine.vercel.app` |
| Deployment | `main` at sprint 4, `vercel deploy --prod` |
| Live check | `check-live: OK — 43 requests; sitemap: 20 URLs` |
| Git connection | **not connected**: the Vercel GitHub App is not installed on the account |

One manual step unlocks automatic deployments: install the Vercel GitHub App at
<https://github.com/apps/vercel> for the `MrObadiahEJ/akok` repository, then run
`vercel git connect` once. Until then, deploys are manual (`vercel deploy --prod`)
and the branch policy below is documented but not enforced by Vercel.

Intended policy, matching the repository:

| Branch | Vercel environment |
| --- | --- |
| `main` | Production |
| `dev` | Preview (every push gets a preview URL) |

Linking steps once authenticated:

```bash
vercel login                 # browser or email, interactive
cd <repo>
vercel link                  # create/select the "akok" project
vercel git connect           # connect github.com/MrObadiahEJ/akok
vercel env add SITE_URL production   # https://<the-chosen-domain>, origin only
```

Then in the dashboard set **Settings → Git → Production Branch** to `main`.
Vercel builds `npm run build` and serves `out/`; `NEXT_PUBLIC_BASE_PATH` must be
left unset for Vercel.

Plan note: the Vercel **Hobby** plan is limited to personal, non-commercial use
and allows model training on project content. A commercial client site belongs
on **Pro**, or stays on GitHub Pages. This is a contractual decision for the
client, not a technical one.

## 5. Custom domain

1. Add the domain in **Settings → Pages → Custom domain** (this writes a
   `CNAME` into the artifact).
2. At the DNS provider, use GitHub's documented records, not guessed ones:
   - apex/root → `A` records to GitHub Pages addresses, or `ALIAS`/`ANAME`
     where supported;
   - `www` → `CNAME` to `mrobadiahej.github.io`.
3. Enable **Enforce HTTPS** once the certificate is issued.

With a custom domain, `configure-pages` reports an empty base path, the site is
built root-relative, and `SITE_URL` becomes the domain origin. Update
`docs/work/remote-profile.md` and this document when the address changes.

## 6. Contact form endpoint (optional)

| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Behaviour |
| --- | --- |
| empty / unset | opens the visitor's mail client with a pre-filled message addressed to the selected entity |
| set to an HTTPS URL | `POST` JSON to that endpoint (name, email, phone, category, message, consent, recipient, locale) |

The value is a public build-time variable and appears in client code; it must
not contain a secret. Provider-side spam protection and data-processing terms
must be reviewed before launch. The six enquiry categories and the provisional
`.example` mailboxes live in `src/content/contact.ts` and `src/content/site.ts`.

## 7. First-deploy checklist

- [x] Repository is public and `main` is pushed.
- [ ] **Pages source is `GitHub Actions`** — the one manual step.
- [ ] Workflow run is green (`Actions → Deploy to GitHub Pages`).
- [ ] `https://mrobadiahej.github.io/akok/en/` and `/fr/` load.
- [ ] `npm run check:live` exits 0.
- [ ] Language switch keeps the current page.
- [ ] Contact form opens a mail draft with the right recipient (or posts to the
      configured endpoint).
- [ ] `/en/privacy/`, `/fr/privacy/`, `/en/legal/`, `/fr/legal/` load.
- [ ] `/en/projects/`, `/fr/projects/`, `/en/news/`, `/fr/news/` load.
- [ ] `sitemap.xml` and `robots.txt` are published.
- [ ] `404.html` renders for an unknown path.
- [ ] Placeholder mailboxes, pending legal text and provisional accents have
      been reviewed with the client.

## 8. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Run fails at **Configure Pages** | Pages not enabled on the repository | Settings → Pages → Source → GitHub Actions, then re-run |
| `check:live` returns 404 everywhere | Pages disabled, or the deploy never succeeded | fix the run first; the checker targets the live site |
| CSS/JS 404s on the project site | build ran without the base path | build with `NEXT_PUBLIC_BASE_PATH=/akok` |
| Broken links after renaming the repo | stale build artifact | re-run the workflow |
| `_next/` paths 404 | `.nojekyll` missing | ensure `scripts/postbuild.mjs` ran; check `out/.nojekyll` |
| Sitemap lists paths without `/akok` | `SITE_URL` includes a path, or the base path is unset | `SITE_URL` is an origin only; set `NEXT_PUBLIC_BASE_PATH=/akok` |
| Contact mail opens with the wrong address | placeholder mailboxes not replaced | edit `src/content/site.ts` |
| Custom domain loops | DNS not propagated or HTTPS not enforced yet | verify records, then enable HTTPS |
