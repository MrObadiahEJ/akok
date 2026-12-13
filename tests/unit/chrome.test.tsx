import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteShell } from "@/components/layout/SiteShell";
import { en } from "@/i18n/dictionaries/en";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/about/",
}));

describe("locale switcher", () => {
  it("test_locale_switcher_preserves_path", () => {
    render(
      <LocaleSwitcher
        locale="fr"
        pathname="/fr/securite/"
        labels={en.nav}
      />,
    );

    // next/link normalizes away the trailing slash in the rendered href; the
    // static host redirects to the directory index either way.
    expect(
      screen.getByRole("link", { name: "English" }),
    ).toHaveAttribute("href", "/en/securite");
    expect(screen.getByRole("link", { name: "Français" })).toHaveAttribute(
      "href",
      "/fr/securite",
    );
    expect(screen.getByRole("link", { name: "Français" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });
});

describe("mobile menu", () => {
  it("test_mobile_menu_toggle_reflects_state", () => {
    render(<MobileMenu locale="en" pathname="/en/" labels={en.nav} />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle.className).toContain("size-11");
    expect(
      screen.queryByRole("navigation", { name: "Main menu" }),
    ).not.toBeInTheDocument();
  });

  it("test_mobile_menu_closes_on_escape", async () => {
    const user = userEvent.setup();
    render(<MobileMenu locale="en" pathname="/en/" labels={en.nav} />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);

    expect(
      screen.getByRole("navigation", { name: "Main menu" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("navigation", { name: "Main menu" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  });
});

describe("site shell", () => {
  it("test_skip_link_precedes_header", () => {
    render(
      <SiteShell locale="en" labels={en}>
        <p>Content</p>
      </SiteShell>,
    );

    const skip = screen.getByRole("link", { name: "Skip to content" });
    const header = document.querySelector("header");
    expect(header).not.toBeNull();
    expect(
      skip.compareDocumentPosition(header as Node) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });
});
