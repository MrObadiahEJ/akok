import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import AboutPage from "@/app/[locale]/about/page";
import FoundationPage from "@/app/[locale]/foundation/page";
import ImmobilierPage from "@/app/[locale]/immobilier/page";
import SecuritePage from "@/app/[locale]/securite/page";
import { entities } from "@/content/entities";
import { entityPages } from "@/content/entity-pages";
import { fr } from "@/i18n/dictionaries/fr";
import { en } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

const pages = {
  immobilier: ImmobilierPage,
  securite: SecuritePage,
  foundation: FoundationPage,
} as const;

async function renderEntity(
  id: keyof typeof pages,
  locale: Locale,
) {
  const Page = pages[id];
  const ui = await Page({ params: Promise.resolve({ locale }) });
  return render(ui);
}

describe.each(["en", "fr"] as const)("entity pages (%s)", (locale) => {
  it.each(["immobilier", "securite", "foundation"] as const)(
    "test_each_entity_page_has_single_h1_named_for_entity_%s",
    async (id) => {
      await renderEntity(id, locale);

      const headings = screen.getAllByRole("heading", { level: 1 });
      expect(headings).toHaveLength(1);
      expect(headings[0]).toHaveAccessibleName(entities[id].name[locale]);
    },
  );

  it("test_entity_services_are_localized", () => {
    for (const page of Object.values(entityPages)) {
      expect(page.services.en.length).toBeGreaterThan(0);
      expect(page.services.fr).toHaveLength(page.services.en.length);
      for (const service of [...page.services.en, ...page.services.fr]) {
        expect(service.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe("about page", () => {
  it.each(["en", "fr"] as const)(
    "test_about_page_marks_pending_facts (%s)",
    async (locale) => {
      const ui = await AboutPage({ params: Promise.resolve({ locale }) });
      render(ui);

      const t = locale === "en" ? en : fr;
      expect(
        screen.getByRole("heading", { level: 2, name: t.about.pendingTitle }),
      ).toBeInTheDocument();
      expect(screen.getByText(t.about.pending[0] as string)).toBeInTheDocument();
      expect(screen.getByText(t.about.disclaimer)).toBeInTheDocument();
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    },
  );
});

describe("content guard", () => {
  it("test_content_has_no_invented_corporate_facts", () => {
    const corpus = JSON.stringify({ en, fr, entities, entityPages });
    const forbidden: Array<[string, RegExp]> = [
      ["RCCM", /RCCM/i],
      ["NIU", /\bNIU\b/],
      ["SARL", /S\.?A\.?R\.?L/i],
      ["ISO claim", /\bISO\s?\d{3,5}\b/i],
      ["founding year", /\b(founded|created|established)\s+in\s+\d{4}\b/i],
      ["street address", /\b\d{1,4}\s+(rue|avenue|boulevard|street|road)\b/i],
      ["named director", /\b(managing director|directeur général)\s*:/i],
    ];

    const violations = forbidden
      .filter(([, pattern]) => pattern.test(corpus))
      .map(([label]) => label);

    expect(violations).toEqual([]);
  });
});
