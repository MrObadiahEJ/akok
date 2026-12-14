import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const root = process.cwd();
const workflow = readFileSync(
  path.join(root, ".github", "workflows", "deploy-pages.yml"),
  "utf8",
);
const deploymentDoc = readFileSync(
  path.join(root, "docs", "DEPLOYMENT.md"),
  "utf8",
);

describe("pages workflow contract", () => {
  it("test_pages_workflow_declares_required_contract", () => {
    expect(workflow).toContain("pages: write");
    expect(workflow).toContain("id-token: write");
    expect(workflow).toContain("concurrency:");
    expect(workflow).toContain("actions/configure-pages@");
    expect(workflow).toContain("actions/upload-pages-artifact@");
    expect(workflow).toContain("actions/deploy-pages@");
    expect(workflow).toContain("branches: [main]");
  });

  it("test_workflow_needs_no_repository_secrets", () => {
    expect(workflow).not.toMatch(/secrets\./);
  });

  it("test_build_uses_configure_pages_base_path", () => {
    expect(workflow).toContain("steps.pages.outputs.base_path");
    expect(workflow).toContain("NEXT_PUBLIC_BASE_PATH");
    expect(workflow).toContain("npm run check:export");
  });
});

describe("deployment documentation", () => {
  it("test_deployment_docs_cover_required_steps", () => {
    for (const phrase of [
      "GitHub Actions",
      "NEXT_PUBLIC_BASE_PATH",
      "Custom domain",
      "remote-profile.md",
      "NEXT_PUBLIC_CONTACT_ENDPOINT",
    ]) {
      expect(deploymentDoc).toContain(phrase);
    }
  });
});

describe("discoverability documentation", () => {
  const book = readFileSync(path.join(root, "docs", "BOOK_OF_INTENT.md"), "utf8");
  const readme = readFileSync(path.join(root, "README.md"), "utf8");
  const envExample = readFileSync(path.join(root, ".env.example"), "utf8");

  it("test_deployment_docs_explain_site_url", () => {
    expect(deploymentDoc).toContain("SITE_URL");
    expect(deploymentDoc).toMatch(/optional public \*\*origin\*\*/i);
    expect(deploymentDoc).toContain("sitemap.xml");
    expect(deploymentDoc).toContain("robots.txt");
  });

  it("test_env_example_documents_site_url_without_a_value", () => {
    expect(envExample).toContain("SITE_URL=");
    const line = envExample
      .split("\n")
      .find((entry) => entry.startsWith("SITE_URL="));
    expect(line).toBe("SITE_URL=");
  });

  it("test_book_records_the_new_information_architecture", () => {
    expect(book).toContain("project portfolio");
    expect(book).toContain("Updates page");
    expect(book).toContain("M4b");
  });

  it("test_readme_lists_the_new_route_sources", () => {
    expect(readme).toContain("src/content/indexable.ts");
    expect(readme).toContain("src/content/updates.ts");
    expect(readme).toContain("src/content/approved-claims.ts");
  });
});

describe("quality review record", () => {
  const review = readFileSync(path.join(root, "docs", "QUALITY_REVIEW.md"), "utf8");

  it("test_quality_review_states_viewports_routes_and_date", () => {
    expect(review).toContain("2026-12-14");
    expect(review).toContain("1215 px");
    expect(review).toContain("390");
    for (const route of ["/en/", "/fr/news/", "/en/projects/", "/en/contact/"]) {
      expect(review).toContain(route);
    }
  });

  it("test_quality_review_records_the_measured_focus_ring", () => {
    expect(review).toContain("2px solid rgb(127, 96, 42)");
    expect(review).toContain("skip link");
    expect(review).toContain("wordmark");
  });

  it("test_quality_review_names_what_remains_unmeasured", () => {
    for (const phrase of ["Screen-reader", "zoom", "High Contrast"]) {
      expect(review).toContain(phrase);
    }
  });

  it("test_quality_review_records_the_footer_defect_and_fix", () => {
    expect(review).toContain("break-all");
    expect(review).toContain("break-words");
    expect(review).toContain("184");
  });
});

describe("live check documentation", () => {
  it("test_live_check_script_is_wired_into_package_json", () => {
    const pkg = readFileSync(path.join(root, "package.json"), "utf8");
    expect(pkg).toContain('"check:live"');
    expect(pkg).toContain("scripts/check-live.mjs");
  });
});

describe("real delivery documentation", () => {
  it("test_deployment_docs_name_the_real_repository_and_url", () => {
    expect(deploymentDoc).toContain("github.com/MrObadiahEJ/akok");
    expect(deploymentDoc).toContain("https://mrobadiahej.github.io/akok/");
    expect(deploymentDoc).toContain("/akok");
  });

  it("test_deployment_docs_give_the_pages_enablement_step", () => {
    expect(deploymentDoc).toContain("**Settings**");
    expect(deploymentDoc).toContain("**Pages**");
    expect(deploymentDoc).toContain("GitHub Actions");
    expect(deploymentDoc).toContain("Re-run all jobs");
  });

  it("test_deployment_docs_describe_the_live_check", () => {
    expect(deploymentDoc).toContain("npm run check:live");
    expect(deploymentDoc).toContain("mrobadiahej.github.io");
  });
});

describe("design direction record", () => {
  const design = readFileSync(path.join(root, "docs", "DESIGN_DIRECTION.md"), "utf8");

  it("test_design_direction_names_the_four_priority_references", () => {
    for (const name of ["Tata Group", "Emaar", "Securitas", "Televerde"]) {
      expect(design).toContain(name);
    }
  });

  it("test_design_direction_states_the_type_scale_and_exclusions", () => {
    expect(design).toContain("Type scale");
    expect(design).toContain("deliberately not adopted");
    expect(design).toContain("Photography");
  });

  it("test_design_direction_records_the_confirmed_phone", () => {
    expect(design).toContain("+237 696 220 316");
  });
});

describe("vercel documentation", () => {
  it("test_deployment_docs_describe_the_vercel_policy", () => {
    expect(deploymentDoc).toContain("Vercel");
    expect(deploymentDoc).toContain("Production Branch");
    expect(deploymentDoc).toContain("vercel link");
    expect(deploymentDoc).toContain("non-commercial");
  });

  it("test_deployment_docs_state_the_missing_git_connection", () => {
    expect(deploymentDoc).toMatch(/not connected/i);
    expect(deploymentDoc).toContain("github.com/apps/vercel");
  });
});

describe("brand assets document", () => {
  const brand = readFileSync(path.join(root, "docs", "BRAND_ASSETS.md"), "utf8");

  it("test_brand_document_names_all_four_sources_and_derivatives", () => {
    for (const file of [
      "akok-group.svg",
      "akok-immobilier-investissement.svg",
      "akok-fondation.svg",
      "akok-securite.svg",
      "akok-group-mark-128.webp",
      "akok-immobilier-192.webp",
      "akok-securite-192.webp",
      "akok-fondation-192.webp",
    ]) {
      expect(brand).toContain(file);
    }
  });

  it("test_brand_document_states_securite_is_shipped_and_rebuild", () => {
    expect(brand).toMatch(/akok-securite-192\.webp/);
    expect(brand).toMatch(/client asked/i);
    expect(brand).toContain("scripts/build-brand-assets.sh");
    expect(brand).toContain("2.49 MB");
  });
});

describe("feature status document", () => {
  const status = readFileSync(path.join(root, "docs", "FEATURE_STATUS.md"), "utf8");

  it("test_feature_status_states_the_four_lenses", () => {
    for (const phrase of ["Lens A", "Lens B", "Lens C", "Lens D"]) {
      expect(status).toContain(phrase);
    }
    expect(status).toContain("97%");
    expect(status).toContain("51%");
  });
});
