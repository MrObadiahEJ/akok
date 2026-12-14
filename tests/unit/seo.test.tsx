import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { WebsiteJsonLd } from "@/components/seo/WebsiteJsonLd";
import { indexableRoutes, sitemapEntries } from "@/content/indexable";
import { routes } from "@/content/site";
import { locales } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import {
  configuredBasePath,
  publicUrl,
  siteOrigin,
  usesAbsoluteUrls,
} from "@/lib/site-url";

const ORIGINAL_SITE_URL = process.env.SITE_URL;
const ORIGINAL_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH;

afterEach(() => {
  if (ORIGINAL_SITE_URL === undefined) delete process.env.SITE_URL;
  else process.env.SITE_URL = ORIGINAL_SITE_URL;
  if (ORIGINAL_BASE_PATH === undefined) delete process.env.NEXT_PUBLIC_BASE_PATH;
  else process.env.NEXT_PUBLIC_BASE_PATH = ORIGINAL_BASE_PATH;
});

describe("site url configuration", () => {
  it("test_missing_site_url_yields_relative_urls", () => {
    delete process.env.SITE_URL;
    delete process.env.NEXT_PUBLIC_BASE_PATH;

    expect(siteOrigin()).toBeNull();
    expect(usesAbsoluteUrls()).toBe(false);
    expect(publicUrl("/en/")).toBe("/en/");
    expect(configuredBasePath()).toBe("");
  });

  it("test_configured_site_url_and_base_path_compose", () => {
    process.env.SITE_URL = "https://example.org/";
    process.env.NEXT_PUBLIC_BASE_PATH = "akok/";

    expect(siteOrigin()).toBe("https://example.org");
    expect(publicUrl("/en/")).toBe("https://example.org/akok/en/");
  });

  it("test_malformed_site_url_is_ignored_rather_than_guessed", () => {
    process.env.SITE_URL = "example.org";

    expect(siteOrigin()).toBeNull();
    expect(publicUrl("/en/")).toBe("/en/");
  });

  it("test_site_url_with_a_path_is_rejected", () => {
    process.env.SITE_URL = "https://example.org/akok";

    expect(siteOrigin()).toBeNull();
  });
});

describe("sitemap", () => {
  it("test_sitemap_lists_every_public_route_once", () => {
    const entries = sitemapEntries(new Date("2026-01-01T00:00:00Z"));
    const urls = entries.map((entry) => entry.url);

    expect(entries).toHaveLength(indexableRoutes.length * locales.length);
    expect(new Set(urls).size).toBe(urls.length);
    for (const locale of locales) {
      for (const entry of indexableRoutes) {
        expect(urls).toContain(`/${locale}${entry.route}`);
      }
    }
  });

  it("test_sitemap_includes_the_new_routes", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain(`/en${routes.projects}`);
    expect(urls).toContain(`/en${routes.news}`);
    expect(urls).toContain(`/fr${routes.news}`);
  });

  it("test_sitemap_is_relative_without_site_url", () => {
    delete process.env.SITE_URL;
    const xml = JSON.stringify(sitemap());

    expect(xml).not.toContain("http://");
    expect(xml).not.toContain("https://");
  });

  it("test_sitemap_uses_site_url_and_base_path_when_configured", () => {
    process.env.SITE_URL = "https://example.org";
    process.env.NEXT_PUBLIC_BASE_PATH = "/akok";

    const urls = sitemap().map((entry) => entry.url);
    expect(urls.every((url) => url.startsWith("https://example.org/akok/"))).toBe(
      true,
    );
  });

  it("test_every_sitemap_entry_has_lastmod_and_priority", () => {
    for (const entry of sitemap()) {
      expect(entry.lastModified).toBeInstanceOf(Date);
      expect(entry.priority).toBeGreaterThan(0);
      expect(entry.changeFrequency).toBeDefined();
    }
  });
});

describe("robots", () => {
  it("test_robots_allows_crawl_without_sitemap_when_unconfigured", () => {
    delete process.env.SITE_URL;
    const result = robots();

    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(result.sitemap).toBeUndefined();
  });

  it("test_robots_links_sitemap_when_configured", () => {
    process.env.SITE_URL = "https://example.org";
    const result = robots();

    expect(result.sitemap).toBe("https://example.org/sitemap.xml");
  });
});

describe("page metadata", () => {
  it("test_pages_emit_canonical_and_reciprocal_alternates", () => {
    delete process.env.SITE_URL;
    const metadata = pageMetadata({
      locale: "fr",
      route: routes.projects,
      title: "Projets",
      description: "Description",
    });
    const alternates = metadata.alternates!;

    expect(alternates.canonical).toBe("/fr/projects/");
    expect(alternates.languages).toEqual({
      en: "/en/projects/",
      fr: "/fr/projects/",
      "x-default": "/en/projects/",
    });
  });

  it("test_alternates_become_absolute_with_site_url", () => {
    process.env.SITE_URL = "https://example.org";
    const metadata = pageMetadata({
      locale: "en",
      route: routes.news,
      title: "Updates",
      description: "Description",
    });

    expect(metadata.alternates!.canonical).toBe("https://example.org/en/news/");
    expect(metadata.alternates!.languages).toMatchObject({
      fr: "https://example.org/fr/news/",
    });
  });
});

describe("website structured data", () => {
  it("test_website_jsonld_is_omitted_without_an_origin", () => {
    delete process.env.SITE_URL;
    const { container } = render(<WebsiteJsonLd />);

    expect(container.querySelector('script[type="application/ld+json"]')).toBeNull();
  });

  it("test_website_jsonld_has_no_organisation_identity", () => {
    process.env.SITE_URL = "https://example.org";
    const { container } = render(<WebsiteJsonLd />);
    const script = container.querySelector('script[type="application/ld+json"]');

    expect(script).not.toBeNull();
    const data = JSON.parse(script!.innerHTML);

    expect(data["@type"]).toBe("WebSite");
    expect(data.name).toBe("AKOK GROUP");
    expect(data.url).toBe("https://example.org/en/");
    expect(data.inLanguage).toEqual(["en", "fr"]);
    for (const forbidden of [
      "address",
      "legalName",
      "taxID",
      "identifier",
      "telephone",
      "email",
    ]) {
      expect(data).not.toHaveProperty(forbidden);
    }
    expect(screen.queryByText(/RCCM/i)).toBeNull();
  });
});
