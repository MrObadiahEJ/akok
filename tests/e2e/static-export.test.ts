// @vitest-environment node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { acquireExportLock } from "./export-lock";

const root = process.cwd();
const out = path.join(root, "out");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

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
    link.startsWith("/") &&
    !link.startsWith("//") &&
    !link.startsWith("/#")
  );
}

function targetExists(link: string, base = "") {
  const clean = link.split("#")[0]!.split("?")[0]!;
  let rel = clean.replace(/^\//, "");
  if (base) rel = rel.replace(new RegExp(`^${base.replace(/^\//, "")}/`), "");
  return [
    path.join(out, rel),
    path.join(out, rel, "index.html"),
    path.join(out, `${rel}.html`),
  ].some((candidate) => existsSync(candidate));
}

function htmlLang(html: string) {
  return html.match(/<html[^>]*\blang="([a-z]{2})"/)?.[1];
}

function h1Count(html: string) {
  return (html.match(/<h1[\s>]/g) ?? []).length;
}

function hrefForLang(html: string, lang: string) {
  const tags = [...html.matchAll(/<a\b[^>]*>/g)].map((match) => match[0]);
  const tag = tags.find((candidate) =>
    new RegExp(`hreflang="${lang}"`, "i").test(candidate),
  );
  return tag?.match(/href="([^"]+)"/)?.[1];
}

const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
};

let server: Server;
let origin = "";
let release: (() => void) | undefined;

beforeAll(async () => {
  release = await acquireExportLock();
  runBuild();
}, 300_000);

beforeAll(async () => {
  server = createServer((request, response) => {
    const urlPath = decodeURIComponent((request.url ?? "/").split("?")[0]!);
    let file = path.join(out, urlPath);
    try {
      if (statSync(file).isDirectory()) file = path.join(file, "index.html");
    } catch {
      if (!path.extname(file)) file = path.join(file, "index.html");
    }
    try {
      const body = readFileSync(file);
      response.writeHead(200, {
        "content-type":
          contentTypes[path.extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
    } catch {
      response.writeHead(404, { "content-type": "text/plain" });
      response.end("not found");
    }
  });
  await new Promise<void>((resolve) => server.listen(0, resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("no port");
  origin = `http://127.0.0.1:${address.port}`;
}, 60_000);

afterAll(async () => {
  try {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  } finally {
    release?.();
  }
});

describe("static export", () => {
  it("test_build_produces_static_export", () => {
    expect(existsSync(path.join(out, "en", "index.html"))).toBe(true);
    expect(readFileSync(path.join(out, "en", "index.html"), "utf8").length).toBeGreaterThan(
      1000,
    );
  });

  it("test_export_contains_both_locale_trees", () => {
    expect(existsSync(path.join(out, "en", "index.html"))).toBe(true);
    expect(existsSync(path.join(out, "fr", "index.html"))).toBe(true);
  });

  it("test_export_contains_entity_pages", () => {
    for (const locale of ["en", "fr"]) {
      for (const entity of ["immobilier", "securite", "foundation"]) {
        expect(
          existsSync(path.join(out, locale, entity, "index.html")),
          `${locale}/${entity}`,
        ).toBe(true);
      }
    }
  });

  it("test_export_contains_legal_pages", () => {
    for (const locale of ["en", "fr"]) {
      for (const page of ["privacy", "legal"]) {
        expect(
          existsSync(path.join(out, locale, page, "index.html")),
          `${locale}/${page}`,
        ).toBe(true);
      }
    }
  });

  it("test_export_contains_nojekyll", () => {
    expect(existsSync(path.join(out, ".nojekyll"))).toBe(true);
  });

  it("test_export_contains_projects_and_updates_pages", () => {
    for (const locale of ["en", "fr"]) {
      for (const page of ["projects", "news"]) {
        expect(
          existsSync(path.join(out, locale, page, "index.html")),
          `${locale}/${page}`,
        ).toBe(true);
      }
    }
  });

  it("test_export_contains_crawler_files", () => {
    expect(existsSync(path.join(out, "sitemap.xml"))).toBe(true);
    expect(existsSync(path.join(out, "robots.txt"))).toBe(true);
  });

  it("test_sitemap_lists_every_exported_route_once", () => {
    const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1] as string,
    );
    const htmlRoutes = htmlFiles()
      .filter((file) => !file.endsWith("404.html"))
      .map((file) => path.dirname(path.relative(out, file)))
      .filter((dir) => dir === "en" || dir === "fr" || dir.includes(path.sep))
      .map((dir) => `/${dir.split(path.sep).join("/")}/`);

    expect(new Set(locs).size).toBe(locs.length);
    for (const route of htmlRoutes) {
      expect(locs, route).toContain(route);
    }
  });

  it("test_robots_allows_crawling_without_inventing_a_domain", () => {
    const robots = readFileSync(path.join(out, "robots.txt"), "utf8");

    expect(robots).toContain("User-Agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).not.toMatch(/Sitemap:\s*http/i);
  });

  it("test_pages_emit_canonical_and_hreflang_alternates", () => {
    const pages = ["en", "fr", "en/projects", "fr/news", "en/legal"];
    for (const page of pages) {
      const html = readFileSync(
        path.join(out, `${page}/index.html`),
        "utf8",
      );
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      expect(canonical, page).toBe(`/${page}/`);

      const alternates = [...html.matchAll(/<link rel="alternate"[^>]*>/g)].map(
        (match) => match[0],
      );
      const languages = alternates.map(
        (tag) => tag.match(/hreflang="([^"]+)"/i)?.[1],
      );
      expect(languages, page).toEqual(
        expect.arrayContaining(["en", "fr", "x-default"]),
      );
      for (const tag of alternates) {
        const href = tag.match(/href="([^"]+)"/)?.[1];
        if (href) expect(targetExists(href), `${page} -> ${href}`).toBe(true);
      }
    }
  });

  it("test_export_has_no_image_optimizer_urls", () => {
    const offenders = htmlFiles().filter((file) =>
      readFileSync(file, "utf8").includes("/_next/image"),
    );
    expect(offenders).toEqual([]);
  });

  it("test_default_build_has_no_duplicated_prefix", () => {
    const home = readFileSync(path.join(out, "en", "index.html"), "utf8");
    expect(home).toContain('href="/en/');
    expect(home).not.toContain('href="/en/en');
    expect(home).not.toContain('href="//en');
  });

  it("test_export_internal_links_resolve", () => {
    const broken: string[] = [];
    for (const file of htmlFiles()) {
      for (const link of links(readFileSync(file, "utf8"))) {
        if (!isInternal(link)) continue;
        if (!targetExists(link)) broken.push(`${path.relative(out, file)} -> ${link}`);
      }
    }
    expect(broken).toEqual([]);
  });
});

describe("served site", () => {
  const routes = [
    "/en/",
    "/fr/",
    "/en/about/",
    "/fr/about/",
    "/en/projects/",
    "/fr/projects/",
    "/en/news/",
    "/fr/news/",
    "/en/immobilier/",
    "/fr/immobilier/",
    "/en/securite/",
    "/fr/securite/",
    "/en/foundation/",
    "/fr/foundation/",
    "/en/contact/",
    "/fr/contact/",
    "/en/privacy/",
    "/fr/privacy/",
    "/en/legal/",
    "/fr/legal/",
  ];

  it("test_static_site_serves_all_routes", async () => {
    for (const route of routes) {
      const response = await fetch(`${origin}${route}`);
      expect(response.status, route).toBe(200);
      const html = await response.text();
      expect(htmlLang(html), route).toBe(route.slice(1, 3));
      expect(h1Count(html), route).toBe(1);
    }
  });

  it("test_pages_render_localized_navigation", async () => {
    const english = await (await fetch(`${origin}/en/`)).text();
    const french = await (await fetch(`${origin}/fr/`)).text();

    expect(english).toContain("About");
    expect(english).toContain("Home");
    expect(french).toContain("À propos");
    expect(french).toContain("Accueil");
  });

  it("test_language_switch_round_trip", async () => {
    const english = await (await fetch(`${origin}/en/securite/`)).text();
    const frenchHref = hrefForLang(english, "fr");
    expect(frenchHref).toBe("/fr/securite/");

    const french = await (await fetch(`${origin}${frenchHref}`)).text();
    expect(htmlLang(french)).toBe("fr");
    expect(hrefForLang(french, "en")).toBe("/en/securite/");
  });
});
