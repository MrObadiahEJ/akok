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
      "local-only",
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
    expect(deploymentDoc).toMatch(/optional public origin/i);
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
