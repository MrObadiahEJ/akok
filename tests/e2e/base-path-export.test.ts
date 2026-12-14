// @vitest-environment node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { acquireExportLock } from "./export-lock";

/**
 * Base-path build verification, isolated from the default-build suite.
 *
 * Sprint 0 ran both builds inside one file and relied on file ordering, which
 * the test critique recorded as C-002. This suite takes the cross-process
 * export lock, builds with `NEXT_PUBLIC_BASE_PATH`, asserts against that build,
 * then restores a default build before releasing the lock.
 */

const root = process.cwd();
const out = path.join(root, "out");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const base = "/akok";

function runBuild(extraEnv: Record<string, string> = {}) {
  try {
    execFileSync(npm, ["run", "build"], {
      cwd: root,
      env: { ...process.env, ...extraEnv },
      stdio: "pipe",
      encoding: "utf8",
    });
  } catch (error) {
    const failure = error as { stdout?: string; stderr?: string };
    throw new Error(
      `build failed\n${failure.stdout ?? ""}\n${failure.stderr ?? ""}`,
    );
  }
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function htmlFiles() {
  return walk(out).filter((file) => file.endsWith(".html"));
}

function links(html: string): string[] {
  return [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(
    (match) => match[1] as string,
  );
}

function isInternal(link: string) {
  return (
    link.startsWith("/") && !link.startsWith("//") && !link.startsWith("/#")
  );
}

function targetExists(link: string) {
  const clean = link.split("#")[0]!.split("?")[0]!;
  const rel = clean.replace(/^\//, "").replace(new RegExp(`^${base.slice(1)}/`), "");
  return [
    path.join(out, rel),
    path.join(out, rel, "index.html"),
    path.join(out, `${rel}.html`),
  ].some((candidate) => existsSync(candidate));
}

let release: (() => void) | undefined;

beforeAll(async () => {
  release = await acquireExportLock();
  runBuild({ NEXT_PUBLIC_BASE_PATH: base });
}, 300_000);

afterAll(() => {
  try {
    // Leave the working tree with a default export for `npm run preview`.
    runBuild();
  } finally {
    release?.();
  }
}, 300_000);

describe("base path export", () => {
  it("test_base_path_build_prefixes_internal_links", () => {
    const offenders: string[] = [];
    for (const file of htmlFiles()) {
      for (const link of links(readFileSync(file, "utf8"))) {
        if (!isInternal(link)) continue;
        if (!link.startsWith(`${base}/`)) {
          offenders.push(`${path.relative(out, file)} -> ${link}`);
        }
      }
    }
    expect(offenders).toEqual([]);
    expect(readFileSync(path.join(out, "en", "index.html"), "utf8")).toContain(
      `href="${base}/en/`,
    );
  });

  it("test_base_path_export_internal_links_resolve", () => {
    const broken: string[] = [];
    for (const file of htmlFiles()) {
      for (const link of links(readFileSync(file, "utf8"))) {
        if (!isInternal(link)) continue;
        if (!targetExists(link)) {
          broken.push(`${path.relative(out, file)} -> ${link}`);
        }
      }
    }
    expect(broken).toEqual([]);
  });

  it("test_base_path_sitemap_and_canonicals_carry_the_prefix", () => {
    const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1] as string,
    );

    expect(locs.length).toBeGreaterThan(0);
    expect(locs.every((loc) => loc.startsWith(`${base}/`))).toBe(true);

    const html = readFileSync(path.join(out, "en", "projects", "index.html"), "utf8");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    expect(canonical).toBe(`${base}/en/projects/`);
  });

  it("test_base_path_sitemap_entries_resolve_on_disk", () => {
    const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1] as string,
    );

    for (const loc of locs) {
      expect(targetExists(loc), loc).toBe(true);
    }
  });
});
