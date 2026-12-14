import { describe, expect, it, vi } from "vitest";

import {
  alternateLocale,
  isLocale,
  localizedPath,
  normalizeBasePath,
  stripLocale,
  withBasePath,
} from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) =>
      flattenKeys(entry, `${prefix}[${index}]`),
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, entry]) => flattenKeys(entry, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

describe("bilingual dictionaries", () => {
  it("test_dictionaries_have_identical_key_sets", () => {
    const english = new Set(flattenKeys(en));
    const french = new Set(flattenKeys(fr));

    const missingInFrench = [...english].filter((key) => !french.has(key));
    const missingInEnglish = [...french].filter((key) => !english.has(key));

    expect({ missingInFrench, missingInEnglish }).toEqual({
      missingInFrench: [],
      missingInEnglish: [],
    });
  });

  it("test_dictionaries_have_no_empty_translations", () => {
    const empty: string[] = [];
    for (const [locale, dictionary] of Object.entries({ en, fr })) {
      for (const key of flattenKeys(dictionary)) {
        const value = key
          .replace(/\[(\d+)\]/g, ".$1")
          .split(".")
          .reduce<unknown>(
            (node, part) => (node as Record<string, unknown>)?.[part],
            dictionary,
          );
        if (typeof value === "string" && value.trim() === "") {
          empty.push(`${locale}:${key}`);
        }
      }
    }

    expect(empty).toEqual([]);
  });
});

describe("locale routing", () => {
  it("test_is_locale_accepts_only_supported_values", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("fr")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("test_localized_path_prefixes_locale", () => {
    expect(localizedPath("en", "/securite")).toBe("/en/securite");
    expect(localizedPath("fr", "/securite")).toBe("/fr/securite");
    expect(localizedPath("fr", "/")).toBe("/fr/");
    expect(localizedPath("en", "about/")).toBe("/en/about/");
  });

  it("test_strip_locale_returns_route", () => {
    expect(stripLocale("/fr/securite/")).toBe("/securite/");
    expect(stripLocale("/en")).toBe("/");
    expect(stripLocale("/")).toBe("/");
  });

  it("test_alternate_locale", () => {
    expect(alternateLocale("en")).toBe("fr");
    expect(alternateLocale("fr")).toBe("en");
  });

  it("test_with_base_path_normalizes_slashes", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/akok/");
    expect(normalizeBasePath("/akok/")).toBe("/akok");
    expect(withBasePath("/en/")).toBe("/akok/en/");
    expect(withBasePath("/")).toBe("/akok/");

    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    expect(withBasePath("/en/")).toBe("/en/");
    vi.unstubAllEnvs();
  });
});
