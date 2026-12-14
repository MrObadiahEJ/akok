import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteShell } from "@/components/layout/SiteShell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import {
  groupPhoneDisplay,
  groupPhoneHref,
  groupWhatsAppHref,
  mailboxes,
} from "@/content/site";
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

describe("theme switch", () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "";
    window.localStorage.clear();
  });

  it("test_theme_switch_toggles_and_persists", async () => {
    const user = userEvent.setup();
    render(
      <ThemeToggle
        labels={{
          switchToDark: en.nav.switchToDark,
          switchToLight: en.nav.switchToLight,
        }}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: en.nav.switchToDark }),
    );

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem("akok-theme")).toBe("dark");
    expect(
      screen.getByRole("button", { name: en.nav.switchToLight }),
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(
      screen.getByRole("button", { name: en.nav.switchToLight }),
    );

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem("akok-theme")).toBe("light");
  });
});

describe("mobile menu", () => {
  it("test_mobile_menu_toggle_reflects_state", () => {
    render(
      <MobileMenu
        locale="en"
        pathname="/en/"
        labels={en.nav}
        contactLabels={{ phone: en.contact.phoneLabel, whatsapp: en.actions.whatsapp }}
      />,
    );

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle.className).toContain("size-11");
    expect(
      screen.queryByRole("navigation", { name: "Main menu" }),
    ).not.toBeInTheDocument();
  });

  it("test_mobile_menu_closes_on_escape", async () => {
    const user = userEvent.setup();
    render(
      <MobileMenu
        locale="en"
        pathname="/en/"
        labels={en.nav}
        contactLabels={{ phone: en.contact.phoneLabel, whatsapp: en.actions.whatsapp }}
      />,
    );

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

describe("navigation coverage for the new routes", () => {
  it("test_header_exposes_projects_and_updates", () => {
    render(
      <SiteShell locale="en" labels={en}>
        <p>Content</p>
      </SiteShell>,
    );

    const header = document.querySelector("header") as HTMLElement;
    const scope = within(header);
    expect(scope.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/en/projects",
    );
    expect(scope.getByRole("link", { name: "Updates" })).toHaveAttribute(
      "href",
      "/en/news",
    );
    // The entity links stay in the mobile menu and footer, not the top bar.
    expect(scope.queryByRole("link", { name: "Sécurité" })).toBeNull();
  });

  it("test_mobile_menu_lists_every_route_including_new_pages", async () => {
    const user = userEvent.setup();
    render(
      <MobileMenu
        locale="fr"
        pathname="/fr/"
        labels={en.nav}
        contactLabels={{ phone: en.contact.phoneLabel, whatsapp: en.actions.whatsapp }}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const nav = screen.getByRole("navigation", { name: "Main menu" });

    const expected = [
      // next/link strips the trailing slash in jsdom; the export keeps it.
      "/fr",
      "/fr/about",
      "/fr/projects",
      "/fr/news",
      "/fr/immobilier",
      "/fr/securite",
      "/fr/foundation",
      "/fr/contact",
    ];
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs.filter((href) => href?.startsWith("/fr"))).toEqual(expected);

    // The panel also carries the confirmed group channel.
    expect(within(nav).getByRole("link", { name: groupPhoneDisplay })).toHaveAttribute(
      "href",
      groupPhoneHref,
    );
    expect(within(nav).getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      groupWhatsAppHref,
    );
  });

  it("test_footer_lists_projects_and_updates", () => {
    render(
      <SiteShell locale="en" labels={en}>
        <p>Content</p>
      </SiteShell>,
    );

    const footer = document.querySelector("footer") as HTMLElement;
    const scope = within(footer);
    expect(scope.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/en/projects",
    );
    expect(scope.getByRole("link", { name: "Updates" })).toHaveAttribute(
      "href",
      "/en/news",
    );
  });
});

describe("footer layout contract", () => {
  const renderShell = () =>
    render(
      <SiteShell locale="en" labels={en}>
        <p>Content</p>
      </SiteShell>,
    );

  it("test_footer_grid_columns_are_three_two_two_two_three", () => {
    const { container } = renderShell();
    const footer = container.querySelector("footer") as HTMLElement;
    const grid = footer.querySelector(".container-page") as HTMLElement;
    const columns = [...grid.children].map(
      (child) => child.className.match(/lg:col-span-\d+/)?.[0],
    );

    expect(columns).toEqual([
      "lg:col-span-3",
      "lg:col-span-2",
      "lg:col-span-2",
      "lg:col-span-2",
      "lg:col-span-3",
    ]);
    expect(grid.className).toContain("lg:grid-cols-12");
  });

  it("test_footer_mail_link_wraps_at_word_boundaries", () => {
    const { container } = renderShell();
    const mail = container.querySelector('a[href^="mailto:"]') as HTMLElement;

    expect(mail.className).toContain("break-words");
    expect(mail.className).not.toContain("break-all");
    expect(mail.getAttribute("href")).toBe(`mailto:${mailboxes.group}`);
  });
});

describe("utility bar", () => {
  it("test_utility_bar_shows_the_number_and_hides_below_lg", () => {
    const { container } = renderShellForUtility();
    const bar = container.querySelector("[data-utility-bar]") as HTMLElement;

    expect(bar).not.toBeNull();
    expect(bar.className).toContain("hidden");
    expect(bar.className).toContain("lg:block");
    expect(within(bar).getByRole("link", { name: groupPhoneDisplay })).toHaveAttribute(
      "href",
      groupPhoneHref,
    );
  });

  it("test_skip_link_precedes_the_utility_bar", () => {
    const { container } = renderShellForUtility();
    const skip = screen.getByRole("link", { name: "Skip to content" });
    const bar = container.querySelector("[data-utility-bar]") as Node;

    expect(
      skip.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});

function renderShellForUtility() {
  return render(
    <SiteShell locale="en" labels={en}>
      <p>Content</p>
    </SiteShell>,
  );
}
