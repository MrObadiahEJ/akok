#!/usr/bin/env node
/**
 * Verify the static export before it is published:
 *   - `out/index.html` and both locale trees exist;
 *   - `.nojekyll` is present;
 *   - no image-optimizer URLs (impossible under `output: 'export'`);
 *   - every internal link resolves to a file inside `out/`.
 *
 * Usage: node scripts/check-export.mjs [--base-path /repo]
 * Exit code 0 when the export is publishable, 1 with a report otherwise.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const baseFlag = args.indexOf("--base-path");
const base = (
  baseFlag >= 0 ? (args[baseFlag + 1] ?? "") : (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
).replace(/\/+$/, "");

const out = path.join(process.cwd(), "out");
const problems = [];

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
  return [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
}

function resolveInternal(link) {
  const clean = link.split("#")[0].split("?")[0];
  const rel = clean.replace(/^\//, "").replace(new RegExp(`^${base.replace(/^\//, "")}/`), "");
  const candidates = [
    path.join(out, rel),
    path.join(out, rel, "index.html"),
    path.join(out, `${rel}.html`),
  ];
  return candidates.some((candidate) => existsSync(candidate));
}

if (!existsSync(out)) {
  console.error("check-export: out/ does not exist; run `npm run build` first");
  process.exit(1);
}

for (const required of ["index.html", "en/index.html", "fr/index.html", ".nojekyll", "404.html"]) {
  if (!existsSync(path.join(out, required))) problems.push(`missing out/${required}`);
}

const files = htmlFiles();
for (const file of files) {
  const html = readFileSync(file, "utf8");
  if (html.includes("/_next/image")) {
    problems.push(`${path.relative(out, file)}: contains an image-optimizer URL`);
  }
  for (const link of hrefs(html)) {
    if (!link.startsWith("/") || link.startsWith("//")) continue;
    if (!resolveInternal(link)) {
      problems.push(`${path.relative(out, file)}: broken internal link ${link}`);
    }
  }
}

if (problems.length > 0) {
  console.error(`check-export: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log(
  `check-export: OK — ${files.length} HTML files, ${base ? `base path ${base}` : "root-relative"}`,
);
