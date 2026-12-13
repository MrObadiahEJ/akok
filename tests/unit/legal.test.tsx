import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import LegalPage from "@/app/[locale]/legal/page";
import PrivacyPage from "@/app/[locale]/privacy/page";
import { Footer } from "@/components/layout/Footer";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/",
}));

describe("footer legal links", () => {
  it.each(["en", "fr"] as const)(
    "test_footer_links_legal_pages (%s)",
    (locale) => {
      render(<Footer locale={locale} labels={locale === "en" ? en : fr} />);

      const footer = screen.getByRole("contentinfo");
      const hrefs = within(footer)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));

      expect(hrefs).toContain(`/${locale}/privacy`);
      expect(hrefs).toContain(`/${locale}/legal`);
    },
  );
});

describe("legal content", () => {
  it("test_privacy_describes_data_handling", () => {
    const corpus = JSON.stringify(en.legal.privacy);

    for (const phrase of [
      "name",
      "email address",
      "telephone number",
      "subject of your enquiry",
      "analytics",
      "removed",
    ]) {
      expect(corpus.toLowerCase()).toContain(phrase.toLowerCase());
    }
  });

  it("test_legal_marks_unconfirmed_details", () => {
    const corpus = JSON.stringify(en.legal);
    expect(en.legal.pendingMarker.length).toBeGreaterThan(0);
    expect(corpus).not.toMatch(/RCCM/i);
    expect(corpus).not.toMatch(/\bNIU\b/);
  });
});

describe("legal page layout", () => {
  it.each(["en", "fr"] as const)(
    "test_legal_pages_use_shared_layout (%s)",
    async (locale) => {
      const t = locale === "en" ? en : fr;

      const privacy = await PrivacyPage({
        params: Promise.resolve({ locale }),
      });
      const { unmount } = render(privacy);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: t.legal.privacy.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(t.legal.pendingMarker)).toBeInTheDocument();
      unmount();

      const legal = await LegalPage({ params: Promise.resolve({ locale }) });
      render(legal);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: t.legal.legal.title }),
      ).toBeInTheDocument();
    },
  );
});
