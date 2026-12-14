# Deployment — GitHub Pages

The site is a static export (`out/`) and needs no server. This guide covers a
GitHub Pages project site (`https://<user>.github.io/<repo>/`) and a custom
domain. All commands run from the repository root.

## 1. Publish the repository

The local repository has the project history on the `dev` branch. `main` holds
only the Sprint 0 substrate commit — the site and the Pages workflow live on
`dev` and reach `main` through the sprint checkpoint.

```bash
# Create the empty repository on GitHub first (no README), then:
git remote add origin git@github.com:<owner>/<repo>.git
git push -u origin dev
git push -u origin main

# Open a dev -> main pull request on GitHub and merge it.
# The Pages workflow only exists on dev until that merge, so no deployment
# can run before it. After the merge, main holds the site and the workflow.
```

From then on, merge `dev` into `main` at each sprint boundary. Never push
directly to `main` with unreviewed work.

The Sprint Loops profile currently records provider `local-only`
(`docs/work/remote-profile.md`). Convergence never rewrites an existing
profile. To let future sprints open `dev → main` checkpoints automatically, edit
that file and set `provider: github` once `origin` exists, then run:

```bash
bash scripts/check-substrate.sh   # expects substrate-complete
```

## 2. Enable GitHub Pages

1. Repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

No branch or folder selection is needed: `.github/workflows/deploy-pages.yml`
builds, tests, verifies and publishes the export.

## 3. How the sub-path is handled

A project site is served from `/<repo>/`. The workflow reads the path from
`actions/configure-pages` and passes it to the build as
`NEXT_PUBLIC_BASE_PATH`. `next.config.ts` applies it as `basePath`, so links and
assets are prefixed automatically. Do not hard-code a repository name.

Local equivalents:

```bash
# Root-relative build (custom domain or user site)
npm run build && npm run preview          # http://localhost:4173/en/

# Project-site build
NEXT_PUBLIC_BASE_PATH=/akok-group npm run build
NEXT_PUBLIC_BASE_PATH=/akok-group npm run preview
# http://localhost:4173/akok-group/en/
```

`npm run check:export` verifies that every internal link resolves, that all 20
public routes exist, that `sitemap.xml` lists each one exactly once, that
`robots.txt` does not advertise a guessed origin, that no image-optimizer URL
survived the export and that the client reference images were pruned. Use it
with the same environment variables as the build:

```bash
NEXT_PUBLIC_BASE_PATH=/akok-group npm run check:export
SITE_URL=https://example.org npm run check:export -- --site-url https://example.org
```

### 3.1 Canonical URLs, sitemap and robots

`SITE_URL` is an optional public origin (`https://example.org`, no path). It
changes three outputs:

| `SITE_URL` | canonical / hreflang | `sitemap.xml` | `robots.txt` |
| --- | --- | --- | --- |
| unset | relative URLs (`/en/projects/`) | relative `<loc>` entries | no `Sitemap:` line |
| set | absolute URLs (`https://example.org/en/projects/`) | absolute `<loc>` entries | `Sitemap: https://example.org/sitemap.xml` |

Relative output is valid and is the honest default while the domain is
unconfirmed: the build never invents an origin. Set it in the Pages workflow as
a repository variable once the final address is known:

```bash
# Settings → Secrets and variables → Actions → Variables → New repository variable
SITE_URL=https://akokgroup.example
```

The sitemap is generated from `src/content/indexable.ts`, and each page's
canonical and `hreflang` come from `src/lib/metadata.ts`. Adding a route means
adding it to `src/content/site.ts` and `src/content/indexable.ts`; the export
check then fails if it is missing from `out/` or from the sitemap.

## 4. Custom domain

1. Add the domain in **Settings → Pages → Custom domain** (this writes a
   `CNAME` file into the published artifact; the workflow keeps working).
2. At the DNS provider, point the domain at GitHub Pages using the records the
   provider documents. GitHub's documented values, not guessed ones, must be
   used; typical shapes are:
   - apex/root domain → `A` records to GitHub Pages addresses, or an `ALIAS`/
     `ANAME` record where the provider supports it;
   - `www` → `CNAME` to `<owner>.github.io`.
3. Enable **Enforce HTTPS** once the certificate is issued.

With a custom domain, `configure-pages` reports an empty base path and the site
is built root-relative. Update the protocol's `docs/work/remote-profile.md` and
this document if the canonical address changes.

## 5. Contact form endpoint (optional)

The contact form works without a backend in two modes:

| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Behaviour |
| --- | --- |
| empty / unset | opens the visitor's mail client with a pre-filled message addressed to the selected entity |
| set to an HTTPS URL | `POST` JSON to that endpoint (name, email, phone, category, message, consent, recipient, locale) |

To enable endpoint delivery on Pages:

1. Create the endpoint with a form provider that accepts JSON POST and supports
   spam protection (for example Formspree, Web3Forms or a serverless function).
2. Repository → **Settings → Secrets and variables → Actions → Variables →
   New repository variable**.
3. Name it `NEXT_PUBLIC_CONTACT_ENDPOINT` and set the URL.
4. Re-run the workflow.

The value is a public build-time variable (it appears in client code); it must
not contain a secret. Provider-side spam protection and data processing terms
must be reviewed before launch.

The six enquiry categories and their provisional mailboxes live in
`src/content/contact.ts` and `src/content/site.ts`. Replace the `.example`
addresses with the client's official mailboxes before publication.

## 6. First-deploy checklist

- [ ] Repository exists and `main` is pushed.
- [ ] Pages source is **GitHub Actions**.
- [ ] Workflow run is green (`Actions → Deploy to GitHub Pages`).
- [ ] `/en/` and `/fr/` load under the published address.
- [ ] Language switch keeps the current page.
- [ ] Contact form opens a mail draft with the right recipient (or posts to the
      configured endpoint).
- [ ] `/en/privacy/`, `/fr/privacy/`, `/en/legal/`, `/fr/legal/` load.
- [ ] `/en/projects/`, `/fr/projects/`, `/en/news/`, `/fr/news/` load.
- [ ] `sitemap.xml` and `robots.txt` are published; `SITE_URL` is set when a
      final domain exists.
- [ ] `404.html` renders for an unknown path.
- [ ] Placeholder mailboxes, pending legal text and provisional accents have
      been reviewed with the client.

## 7. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| CSS/JS 404s on a project site | build ran without the base path | re-run with `NEXT_PUBLIC_BASE_PATH=/<repo>` |
| Broken links after renaming the repo | stale build artifact | push a new commit or re-run the workflow |
| `_next/` paths 404 | `.nojekyll` missing | ensure `scripts/postbuild.mjs` ran; check `out/.nojekyll` |
| Pages deployment rejected | Pages source not set to Actions | Settings → Pages → Source → GitHub Actions |
| Contact mail opens with the wrong address | placeholder mailboxes not replaced | edit `src/content/site.ts` |
| Custom domain loops | DNS not propagated or HTTPS not enforced yet | verify records, then enable HTTPS |
