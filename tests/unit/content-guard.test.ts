import { describe, expect, it } from "vitest";

import {
  approvedClaims,
  missingClaims,
  unapprovedEntityNames,
  unapprovedNumbers,
} from "@/content/approved-claims";
import { entityPages } from "@/content/entity-pages";
import { entities } from "@/content/entities";
import { featuredInitiatives } from "@/content/home";
import { enquiryCategories } from "@/content/contact";
import { legalUpdated, legalVersion } from "@/content/legal";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

const ignoreKeys = new Set([
  "accent",
  "accentSoft",
  "initials",
  "id",
  "href",
  "date",
]);

function isStructuredValue(value: string): boolean {
  return (
    /^#[0-9a-f]{3,8}$/i.test(value) ||
    /^\d{4}-\d{2}-\d{2}/.test(value) ||
    /^\d+\.\d+\.\d+$/.test(value)
  );
}

/** Collect every publishable leaf string from a content tree. */
function strings(value: unknown, key = ""): string[] {
  if (typeof value === "string") {
    return ignoreKeys.has(key) || isStructuredValue(value) ? [] : [value];
  }
  if (Array.isArray(value)) return value.flatMap((item) => strings(item, key));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([childKey, child]) =>
      strings(child, childKey),
    );
  }
  return [];
}

/**
 * `corpus` is every publishable string: both dictionaries and every structured
 * content module. If a fact is not in here, it is not on the site.
 */
function corpusFor(locale: "en" | "fr"): string {
  return strings({
    dictionary: locale === "en" ? en : fr,
    entities,
    entityPages,
    featuredInitiatives,
    enquiryCategories,
    legalVersion,
    legalUpdated,
  }).join("\n");
}

const fullCorpus = `${corpusFor("en")} ${corpusFor("fr")}`;

describe("approved claims registry", () => {
  it("test_registry_is_not_empty_and_has_stable_ids", () => {
    expect(approvedClaims.length).toBeGreaterThan(5);
    expect(new Set(approvedClaims.map((claim) => claim.id)).size).toBe(
      approvedClaims.length,
    );
    for (const claim of approvedClaims) {
      expect(claim.en.length).toBeGreaterThan(4);
      expect(claim.fr.length).toBeGreaterThan(4);
      expect(claim.source).toMatch(/Vision/);
    }
  });

  it.each(["en", "fr"] as const)(
    "test_every_registered_claim_is_published (%s)",
    (locale) => {
      expect(missingClaims(corpusFor(locale), locale)).toEqual([]);
    },
  );
});

describe("content guard: positive direction", () => {
  it("test_no_unapproved_number_appears_in_public_copy", () => {
    expect(unapprovedNumbers(fullCorpus)).toEqual([]);
  });

  it("test_no_unapproved_entity_name_appears_in_public_copy", () => {
    expect(unapprovedEntityNames(fullCorpus)).toEqual([]);
  });

  it("test_guard_detects_an_invented_number", () => {
    // Guard against the guard: a plausible invented fact must be caught.
    const invented = "The group was established with a capital of 50,000,000 FCFA.";

    expect(unapprovedNumbers(invented)).toContain("50000000");
  });

  it("test_guard_detects_an_unregistered_entity", () => {
    const invented = "AKOK Logistics handles freight forwarding.";

    expect(unapprovedEntityNames(invented)).toContain("AKOK Logistics");
  });

  it("test_guard_detects_a_regressed_claim", () => {
    const trimmed = JSON.stringify({ note: "The group works in real estate." });

    expect(missingClaims(trimmed, "en")).toContain("group-positioning");
  });
});

describe("content guard: denylist", () => {
  it("test_content_has_no_invented_corporate_facts", () => {
    const forbidden: Array<[string, RegExp]> = [
      ["RCCM", /RCCM/i],
      ["NIU", /\bNIU\b/],
      ["SARL", /S\.?A\.?R\.?L/i],
      ["ISO claim", /\bISO\s?\d{3,5}\b/i],
      ["founding year", /\b(founded|created|established)\s+in\s+\d{4}\b/i],
      ["street address", /\b\d{1,4}\s+(rue|avenue|boulevard|street|road)\b/i],
      ["named director", /\b(managing director|directeur général)\s*:/i],
    ];

    expect(
      forbidden
        .filter(([, pattern]) => pattern.test(fullCorpus))
        .map(([label]) => label),
    ).toEqual([]);
  });
});
