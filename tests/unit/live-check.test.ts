// @vitest-environment node
import { describe, expect, it } from "vitest";

import { checkSite, DEFAULT_LIVE_URL } from "../../scripts/check-live.mjs";

type Route = {
  status?: number;
  body?: string;
  headers?: Record<string, string>;
};

const sitemapFor = (base: string, routes: string[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `<url><loc>${base}${route}</loc></url>`).join("\n")}
</urlset>`;

function page(lang: string, extra = "") {
  return `<!doctype html><html lang="${lang}"><head>
    <link rel="canonical" href="/${lang}/"/>
    <link rel="alternate" hreflang="en" href="/en/"/>
    <link rel="alternate" hreflang="fr" href="/fr/"/>
    ${extra}</head><body><h1>AKOK GROUP</h1></body></html>`;
}

const ROUTES = ["/en/", "/fr/"];

function fakeSite(overrides: Record<string, Route> = {}) {
  const base = "https://example.test";
  const responses: Record<string, Route> = {
    [`${base}/sitemap.xml`]: { status: 200, body: sitemapFor(base, ROUTES) },
    [`${base}/robots.txt`]: {
      status: 200,
      body: "User-Agent: *\nAllow: /\n",
    },
    [`${base}/en/`]: { status: 200, body: page("en") },
    [`${base}/fr/`]: { status: 200, body: page("fr") },
    [`${base}/this-page-does-not-exist-akok-check/`]: { status: 404, body: "" },
    ...overrides,
  };

  const requests: string[] = [];
  const fetchImpl = async (url: string) => {
    requests.push(url);
    const response = responses[url] ?? { status: 404, body: "" };
    return new Response(response.body ?? "", {
      status: response.status ?? 200,
      headers: { "content-type": "text/html", ...(response.headers ?? {}) },
    });
  };

  return { fetchImpl, requests };
}

describe("check-live", () => {
  it("test_live_check_passes_for_a_healthy_site", async () => {
    const { fetchImpl, requests } = fakeSite();
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.failures).toEqual([]);
    expect(result.ok).toBe(true);
    expect(result.checks).toBeGreaterThan(0);
    expect(requests).toContain("https://example.test/fr/");
  });

  it("test_live_check_accepts_a_trailing_slash_base_url", async () => {
    const { fetchImpl } = fakeSite();
    const result = await checkSite("https://example.test/", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.base).toBe("https://example.test");
    expect(result.ok).toBe(true);
  });

  it("test_live_check_reports_a_missing_route", async () => {
    const { fetchImpl } = fakeSite({
      "https://example.test/fr/": { status: 404, body: "" },
    });
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join("\n")).toContain("/fr/: expected 200, got 404");
  });

  it("test_live_check_reports_a_wrong_locale", async () => {
    const { fetchImpl } = fakeSite({
      "https://example.test/fr/": { status: 200, body: page("en") },
    });
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join("\n")).toContain(
      '<html lang> is "en", expected "fr"',
    );
  });

  it("test_live_check_reports_a_missing_canonical", async () => {
    const { fetchImpl } = fakeSite({
      "https://example.test/en/": {
        status: 200,
        body: '<html lang="en"><body>AKOK GROUP</body></html>',
      },
    });
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.failures.join("\n")).toContain("no canonical link");
  });

  it("test_live_check_reports_a_sitemap_mismatch", async () => {
    const base = "https://example.test";
    const { fetchImpl } = fakeSite({
      [`${base}/sitemap.xml`]: {
        status: 200,
        body: sitemapFor(base, [...ROUTES, "/en/missing/"]),
      },
    });
    const result = await checkSite(base, {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join("\n")).toContain(
      "sitemap entry https://example.test/en/missing/: expected 200, got 404",
    );
  });

  it("test_live_check_reports_missing_robots_rules", async () => {
    const { fetchImpl } = fakeSite({
      "https://example.test/robots.txt": {
        status: 200,
        body: "User-Agent: *\nDisallow: /\n",
      },
    });
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join("\n")).toContain("missing 'Allow: /'");
  });

  it("test_live_check_rejects_a_login_page", async () => {
    const { fetchImpl } = fakeSite({
      "https://example.test/en/": {
        status: 200,
        body: '<html lang="en"><head><title>Sign in to GitHub</title></head><body><input name="login"/></body></html>',
      },
    });
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join("\n")).toContain("sign-in page");
  });

  it("test_live_check_requires_a_404_for_an_unknown_path", async () => {
    const { fetchImpl } = fakeSite({
      "https://example.test/this-page-does-not-exist-akok-check/": {
        status: 200,
        body: page("en"),
      },
    });
    const result = await checkSite("https://example.test", {
      fetchImpl: fetchImpl as unknown as typeof fetch,
      routes: ROUTES,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join("\n")).toContain("expected 404, got 200");
  });

  it("test_default_target_is_the_project_site", () => {
    expect(DEFAULT_LIVE_URL).toBe("https://mrobadiahej.github.io/akok");
  });
});
