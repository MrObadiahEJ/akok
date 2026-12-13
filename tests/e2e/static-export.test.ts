// @vitest-environment node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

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

beforeAll(() => {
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
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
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

describe("base path export", () => {
  beforeAll(() => {
    runBuild({ NEXT_PUBLIC_BASE_PATH: "/akok" });
  }, 300_000);

  afterAll(() => {
    // Leave the working tree with a default export for `npm run preview`.
    runBuild();
  }, 300_000);

  it("test_base_path_build_prefixes_internal_links", () => {
    const offenders: string[] = [];
    for (const file of htmlFiles()) {
      for (const link of links(readFileSync(file, "utf8"))) {
        if (!isInternal(link)) continue;
        if (!link.startsWith("/akok/")) {
          offenders.push(`${path.relative(out, file)} -> ${link}`);
        }
      }
    }
    expect(offenders).toEqual([]);
    expect(readFileSync(path.join(out, "en", "index.html"), "utf8")).toContain(
      'href="/akok/en/',
    );
  });

  it("test_base_path_export_internal_links_resolve", () => {
    const broken: string[] = [];
    for (const file of htmlFiles()) {
      for (const link of links(readFileSync(file, "utf8"))) {
        if (!isInternal(link)) continue;
        if (!targetExists(link, "/akok")) broken.push(`${path.relative(out, file)} -> ${link}`);
      }
    }
    expect(broken).toEqual([]);
  });
});
