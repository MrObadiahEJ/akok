import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EntityMark } from "@/components/brand/EntityMark";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

describe("design system primitives", () => {
  it("test_button_renders_anchor_when_href_present", () => {
    render(<Button href="https://example.com">Go</Button>);

    expect(screen.getByRole("link", { name: "Go" })).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("test_button_defaults_to_button_type_and_token_classes", () => {
    render(<Button>Send</Button>);

    const button = screen.getByRole("button", { name: "Send" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("min-h-11");
    expect(button.className).toContain("bg-ink-900");
  });

  it("test_section_heading_level_controls_tag", () => {
    render(<SectionHeading title="Entities" level={2} />);

    expect(screen.getByRole("heading", { level: 2, name: "Entities" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("test_wordmark_is_typographic_and_names_the_group", () => {
    const { container } = render(<Wordmark href="/en/" />);

    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("AKOK GROUP")).toBeInTheDocument();
  });

  it("test_entity_mark_exposes_no_image", () => {
    const { container } = render(
      <EntityMark initials="IM" accent="#0b2e59" label="Immobilier" />,
    );

    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("IM")).toBeInTheDocument();
  });
});
