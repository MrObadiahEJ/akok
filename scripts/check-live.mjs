#!/usr/bin/env node
/**
 * Verify a deployed (or locally served) build behaves like the export.
 *
 * `check:export` proves the files on disk are consistent. This script proves the
 * served site is the same thing: routes answer 200, each page declares its own
 * language, the sitemap resolves end to end, and robots allows crawling.
 *
 * Usage:
 *   node scripts/check-live.mjs [baseUrl]
 *   npm run check:live -- http://localhost:4173
 *
 * Default target is the documented GitHub Pages project site. Exit 0 only when
 * every check passes; failures name the URL and the observed value.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";

export const DEFAULT_LIVE_URL = "https://mrobadiahej.github.io/akok";

const ROUTES = [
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

const HOMEPAGE_MARKERS = ["AKOK GROUP", "AKOK"];

function normalizeBase(baseUrl) {
  const trimmed = String(baseUrl ?? "").trim().replace(/\/+$/, "");
  const withScheme = /^https?:\/\//.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  const url = new URL(withScheme);
  return `${url.origin}${url.pathname.replace(/\/+$/, "")}`;
}

function localeOf(route) {
  return route.slice(1, 3);
}

function htmlLang(html) {
  return html.match(/<html[^>]*\blang="([^"]+)"/i)?.[1];
}

function canonicalOf(html) {
  return html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
}

function alternatesOf(html) {
  return [...html.matchAll(/<link[^>]+rel="alternate"[^>]*>/gi)].map((match) => {
    const tag = match[0];
    return {
      lang: tag.match(/hreflang="([^"]+)"/i)?.[1],
      href: tag.match(/href="([^"]+)"/i)?.[1],
    };
  });
}

function sitemapLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].trim(),
  );
}

function looksLikeLoginPage(html) {
  return (
    /<title>\s*Sign in to GitHub/i.test(html) ||
    /name="login"/i.test(html) ||
    /id="login_field"/i.test(html)
  );
}

/**
 * @param {string} baseUrl
 * @param {{ fetchImpl?: typeof fetch, routes?: string[] }} options
 * @returns {Promise<{ ok: boolean, base: string, checks: number, failures: string[], notes: string[] }>}
 */
export async function checkSite(baseUrl, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const routes = options.routes ?? ROUTES;
  const base = normalizeBase(baseUrl);
  const failures = [];
  const notes = [];
  let checks = 0;

  async function get(url) {
    checks += 1;
    try {
      const response = await fetchImpl(url, { redirect: "follow" });
      const body = await response.text();
      return { status: response.status, body, url, headers: response.headers };
    } catch (error) {
      return { status: 0, body: "", url, error };
    }
  }

  for (const route of routes) {
    const result = await get(`${base}${route}`);
    if (result.status !== 200) {
      failures.push(
        `${route}: expected 200, got ${result.status || result.error?.message || "no response"}`,
      );
      continue;
    }
    if (looksLikeLoginPage(result.body)) {
      failures.push(`${route}: served a sign-in page instead of the site`);
      continue;
    }
    const lang = htmlLang(result.body);
    if (lang !== localeOf(route)) {
      failures.push(`${route}: <html lang> is "${lang ?? "missing"}", expected "${localeOf(route)}"`);
    }
    if (!canonicalOf(result.body)) {
      failures.push(`${route}: no canonical link`);
    }
    if (route === "/en/" || route === "/fr/") {
      if (!HOMEPAGE_MARKERS.some((marker) => result.body.includes(marker))) {
        failures.push(`${route}: does not look like the group homepage`);
      }
    }
  }

  const sitemap = await get(`${base}/sitemap.xml`);
  let locs = [];
  if (sitemap.status !== 200) {
    failures.push(`/sitemap.xml: expected 200, got ${sitemap.status}`);
  } else {
    locs = sitemapLocs(sitemap.body);
    if (!sitemap.body.includes("<urlset")) {
      failures.push("/sitemap.xml: missing <urlset>");
    }
    if (locs.length === 0) {
      failures.push("/sitemap.xml: no <loc> entries");
    }
    if (new Set(locs).size !== locs.length) {
      failures.push("/sitemap.xml: duplicate <loc> entries");
    }
    for (const loc of locs) {
      const target = new URL(loc, base).toString();
      const result = await get(target);
      if (result.status !== 200) {
        failures.push(`sitemap entry ${loc}: expected 200, got ${result.status}`);
      }
    }
    notes.push(`sitemap: ${locs.length} URLs`);
  }

  const robots = await get(`${base}/robots.txt`);
  if (robots.status !== 200) {
    failures.push(`/robots.txt: expected 200, got ${robots.status}`);
  } else {
    if (!/^User-Agent:\s*\*/im.test(robots.body)) {
      failures.push("/robots.txt: missing User-Agent rule");
    }
    if (!/^Allow:\s*\/\s*$/im.test(robots.body)) {
      failures.push("/robots.txt: missing 'Allow: /'");
    }
    const advertised = robots.body.match(/^Sitemap:\s*(\S+)/im)?.[1];
    if (advertised) {
      const result = await get(advertised);
      if (result.status !== 200) {
        failures.push(`robots Sitemap ${advertised}: expected 200, got ${result.status}`);
      }
      notes.push("robots: sitemap advertised");
    } else {
      notes.push("robots: no sitemap line");
    }
  }

  const missing = await get(`${base}/this-page-does-not-exist-akok-check/`);
  if (missing.status !== 404) {
    failures.push(
      `/this-page-does-not-exist-akok-check/: expected 404, got ${missing.status}`,
    );
  }

  return { ok: failures.length === 0, base, checks, failures, notes };
}

async function main() {
  const target = process.argv[2] ?? process.env.LIVE_URL ?? DEFAULT_LIVE_URL;
  const result = await checkSite(target);

  if (!result.ok) {
    console.error(`check-live: ${result.failures.length} problem(s) at ${result.base}`);
    for (const failure of result.failures) console.error(`  ${failure}`);
    if (result.base.includes("github.io")) {
      console.error(
        "  hint: GitHub Pages must be enabled (Settings → Pages → Source: GitHub Actions) and the deploy run green.",
      );
    }
    process.exit(1);
  }

  console.log(
    `check-live: OK — ${result.base} (${result.checks} requests${
      result.notes.length ? `; ${result.notes.join("; ")}` : ""
    })`,
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  await main();
}
