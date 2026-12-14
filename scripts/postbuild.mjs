/**
 * Post-export step. Next.js writes the site into `out/`; this script adds the
 * two things GitHub Pages needs and Next cannot know about:
 *
 * - `.nojekyll`, so `_next/` asset folders are served instead of being hidden
 *   by Jekyll's underscore rule;
 * - a bilingual `404.html`, because the export has no root layout that could
 *   render one with the site's chrome, and GitHub Pages serves `404.html`
 *   for unknown paths.
 *
 * Links are prefixed with NEXT_PUBLIC_BASE_PATH so the page works on a project
 * site (`/repo/`) and on a custom domain alike.
 *
 * It also removes `out/logo/`: `public/logo/` holds the client's reference
 * images for the brand artwork, which are provenance for the design work, not
 * site assets. Next copies everything under `public/` verbatim, so the export
 * is pruned here and `check-export` fails if the folder ever ships again.
 */
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.join(process.cwd(), "out");
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const url = (pathname) => `${base}${pathname}`;

const notFound = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Page not found — AKOK GROUP</title>
    <meta name="robots" content="noindex" />
    <style>
      :root { color-scheme: light; }
      body {
        margin: 0; min-height: 100vh; display: grid; place-items: center;
        background: #fcfaf6; color: #0d1522;
        font-family: ui-sans-serif, system-ui, "Segoe UI", Roboto, Arial, sans-serif;
      }
      main { max-width: 34rem; padding: 3rem 1.5rem; }
      p.eyebrow {
        margin: 0 0 1rem; font-size: .75rem; font-weight: 600;
        letter-spacing: .18em; text-transform: uppercase; color: #a07c37;
      }
      h1 { margin: 0; font-size: clamp(2rem, 6vw, 3rem); line-height: 1.05; }
      p.body { margin: 1rem 0 2rem; color: #3a4a5c; line-height: 1.6; }
      a { color: #0d1522; font-weight: 600; }
      ul { display: flex; gap: 1.5rem; padding: 0; list-style: none; }
    </style>
  </head>
  <body>
    <main>
      <p class="eyebrow">404 · AKOK GROUP</p>
      <h1>This page does not exist</h1>
      <p class="body">The address may be incorrect, or the page may not be published yet.</p>
      <p class="body" lang="fr">Cette page n’existe pas. L’adresse est peut-être incorrecte, ou la page n’est pas encore publiée.</p>
      <ul>
        <li><a href="${url("/en/")}" lang="en" hreflang="en">English homepage</a></li>
        <li><a href="${url("/fr/")}" lang="fr" hreflang="fr">Accueil en français</a></li>
      </ul>
    </main>
  </body>
</html>
`;

await mkdir(out, { recursive: true });
await writeFile(path.join(out, ".nojekyll"), "");
await writeFile(path.join(out, "404.html"), notFound);
await rm(path.join(out, "logo"), { recursive: true, force: true });
console.log("postbuild: wrote out/.nojekyll and out/404.html; pruned reference images");
