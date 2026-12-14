import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import HomePage from "@/app/[locale]/page";
import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/",
}));

async function renderHome(locale: Locale) {
  const ui = await HomePage({ params: Promise.resolve({ locale }) });
  return render(
    <SiteShell locale={locale} labels={getDictionary(locale)}>
      {ui}
    </SiteShell>,
  );
}

describe.each(["en", "fr"] as const)("homepage (%s)", (locale) => {
  it("test_home_has_single_h1_and_main", async () => {
    await renderHome(locale);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
  });

  it("test_home_renders_all_required_sections", async () => {
    const t = getDictionary(locale);
    await renderHome(locale);

    expect(screen.getByText(t.home.hero.lead)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: t.home.entities.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: t.home.approach.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: t.home.updates.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: t.home.partnership.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: t.home.contact.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(t.home.updates.emptyTitle)).toBeInTheDocument();
  });

  it("test_entity_grid_links_every_entity", async () => {
    const t = getDictionary(locale);
    await renderHome(locale);

    const region = screen.getByRole("region", {
      name: t.home.entities.title,
    });
    const hrefs = within(region)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

    expect(hrefs).toEqual([
      `/${locale}/immobilier`,
      `/${locale}/securite`,
      `/${locale}/foundation`,
    ]);
  });

  it("test_home_marks_projects_as_proposals", async () => {
    const t = getDictionary(locale);
    await renderHome(locale);

    expect(
      screen.getAllByText(t.common.proposalNotice).length,
    ).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(t.home.projects.housing.title)).toBeInTheDocument();
    expect(screen.getByText(t.home.projects.prison.title)).toBeInTheDocument();
  });
});

describe("entity portfolio design", () => {
  it.each(["en", "fr"] as const)(
    "test_entity_cards_are_numbered (%s)",
    async (locale) => {
      const { container } = await renderHome(locale);
      const numerals = [...container.querySelectorAll("[data-entity-index]")];

      expect(numerals.map((node) => node.textContent)).toEqual(["01", "02", "03"]);
      for (const numeral of numerals) {
        expect(numeral).toHaveAttribute("aria-hidden", "true");
      }
    },
  );

  it("test_each_card_link_names_its_entity", async () => {
    const t = getDictionary("en");
    await renderHome("en");
    const section = document.getElementById("entities") as HTMLElement;
    const links = within(section).getAllByRole("link");

    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAccessibleName(/AKOK|Love and Justice/);
    }
    expect(section).toHaveAccessibleName(t.home.entities.title);
  });
});
