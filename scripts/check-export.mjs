#!/usr/bin/env node
/**
 * Verify the static export before it is published:
 *   - home, both locale trees, `.nojekyll`, `404.html` exist;
 *   - every public route from the route map is exported;
 *   - `sitemap.xml` is well-formed, lists every route once and resolves;
 *   - `robots.txt` exists and does not advertise a guessed origin;
 *   - no image-optimizer URLs (impossible under `output: 'export'`);
 *   - every internal link, canonical and hreflang target resolves;
 *   - client reference images under `public/logo/` were not shipped.
 *
 * Usage: node scripts/check-export.mjs [--base-path /repo] [--site-url https://example.org]
 * Exit code 0 when the export is publishable, 1 with a report otherwise.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);

function flagValue(name) {
  const index = args.indexOf(name);
  return index >= 0 ? (args[index + 1] ?? "") : undefined;
}

const base = (
  flagValue("--base-path") ?? process.env.NEXT_PUBLIC_BASE_PATH ?? ""
).replace(/\/+$/, "");
const siteUrl = (flagValue("--site-url") ?? process.env.SITE_URL ?? "").replace(
  /\/+$/,
  "",
);

const out = path.join(process.cwd(), "out");
const problems = [];
const notes = [];

const locales = ["en", "fr"];
const routes = [
  "",
  "about",
  "projects",
  "news",
  "immobilier",
  "securite",
  "foundation",
  "contact",
  "privacy",
  "legal",
];

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function htmlFiles() {
  return walk(out).filter((file) => file.endsWith(".html"));
}

function hrefs(html) {
  return [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(
    (match) => match[1],
  );
}

function stripBase(link) {
  const clean = link.split("#")[0].split("?")[0];
  const withoutOrigin =
    siteUrl && clean.startsWith(siteUrl) ? clean.slice(siteUrl.length) : clean;
  return withoutOrigin
    .replace(/^\//, "")
    .replace(new RegExp(`^${base.replace(/^\//, "")}/`), "");
}

function resolveInternal(link) {
  const rel = stripBase(link);
  const candidates = [
    path.join(out, rel),
    path.join(out, rel, "index.html"),
    path.join(out, `${rel}.html`),
  ];
  return candidates.some((candidate) => existsSync(candidate));
}

function isInternal(link) {
  if (link.startsWith("/") && !link.startsWith("//")) return true;
  if (siteUrl && link.startsWith(`${siteUrl}/`)) return true;
  return false;
}

if (!existsSync(out)) {
  console.error("check-export: out/ does not exist; run `npm run build` first");
  process.exit(1);
}

for (const required of [
  "index.html",
  "en/index.html",
  "fr/index.html",
  ".nojekyll",
  "404.html",
  "sitemap.xml",
  "robots.txt",
]) {
  if (!existsSync(path.join(out, required))) {
    problems.push(`missing out/${required}`);
  }
}

for (const locale of locales) {
  for (const route of routes) {
    const file = path.join(out, locale, route, "index.html");
    if (!existsSync(file)) {
      problems.push(`missing route /${locale}/${route ? `${route}/` : ""}`);
    }
  }
}

if (existsSync(path.join(out, "sitemap.xml"))) {
  const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );

  if (!sitemap.includes("<urlset")) problems.push("sitemap.xml has no <urlset>");
  if (locs.length === 0) problems.push("sitemap.xml has no <loc> entries");
  if (new Set(locs).size !== locs.length) {
    problems.push("sitemap.xml contains duplicate <loc> entries");
  }
  for (const loc of locs) {
    if (!resolveInternal(loc)) {
      problems.push(`sitemap.xml: <loc> does not resolve: ${loc}`);
    }
  }
  const expected = locales.length * routes.length;
  if (locs.length !== expected) {
    problems.push(
      `sitemap.xml lists ${locs.length} URLs, expected ${expected}`,
    );
  }
  if (!siteUrl && locs.some((loc) => /^https?:/.test(loc))) {
    problems.push("sitemap.xml contains an absolute URL but SITE_URL is unset");
  }
  notes.push(`sitemap: ${locs.length} URLs`);
}

if (existsSync(path.join(out, "robots.txt"))) {
  const robots = readFileSync(path.join(out, "robots.txt"), "utf8");
  if (!/^User-Agent:\s*\*/m.test(robots)) {
    problems.push("robots.txt does not declare a User-Agent rule");
  }
  if (!/^Allow:\s*\/\s*$/m.test(robots)) {
    problems.push("robots.txt does not allow crawling");
  }
  if (!siteUrl && /^Sitemap:\s*https?:/m.test(robots)) {
    problems.push("robots.txt advertises a Sitemap origin but SITE_URL is unset");
  }
  notes.push(siteUrl ? "robots: sitemap advertised" : "robots: no origin");
}

const files = htmlFiles();
for (const file of files) {
  const html = readFileSync(file, "utf8");
  if (html.includes("/_next/image")) {
    problems.push(`${path.relative(out, file)}: contains an image-optimizer URL`);
  }
  for (const link of hrefs(html)) {
    if (!isInternal(link)) continue;
    if (!resolveInternal(link)) {
      problems.push(`${path.relative(out, file)}: broken internal link ${link}`);
    }
  }
}

const referenceImages = walk(out).filter((file) =>
  /(^|[\\/])logo[\\/].*\.(jpe?g|png|svg|webp)$/i.test(
    path.relative(out, file),
  ),
);
if (referenceImages.length > 0) {
  problems.push(
    `client reference images were shipped: ${referenceImages
      .map((file) => path.relative(out, file))
      .join(", ")}`,
  );
}

const brandAssets = [
  "brand/akok-group-mark-128.webp",
  "brand/akok-immobilier-192.webp",
  "brand/akok-securite-192.webp",
  "brand/akok-fondation-192.webp",
];
for (const asset of brandAssets) {
  if (!existsSync(path.join(out, asset))) {
    problems.push(`missing shipped brand derivative ${asset}`);
  }
}
notes.push(`brand: ${brandAssets.length} derivatives`);

if (problems.length > 0) {
  console.error(`check-export: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log(
  `check-export: OK — ${files.length} HTML files, ${locales.length * routes.length} routes, ${
    base ? `base path ${base}` : "root-relative"
  }, ${siteUrl ? `origin ${siteUrl}` : "no origin"}${notes.length ? ` (${notes.join("; ")})` : ""}`,
);
