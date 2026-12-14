import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const root = process.cwd();
const brandDir = path.join(root, "public", "brand");
const logoDir = path.join(root, "public", "logo");

const derivatives = [
  "akok-group-mark-128.webp",
  "akok-immobilier-192.webp",
  "akok-fondation-192.webp",
];

function readWebpSize(file: string) {
  const bytes = readFileSync(file);
  // VP8X / VP8 / VP8L container; parse the canvas size from the VP8X chunk when
  // present, otherwise from the VP8 frame header.
  const riff = bytes.toString("ascii", 0, 4);
  if (riff !== "RIFF") throw new Error(`${file} is not a RIFF/WebP file`);

  const chunk = bytes.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    const width = 1 + bytes.readUIntLE(24, 3);
    const height = 1 + bytes.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === "VP8 ") {
    const width = bytes.readUInt16LE(26) & 0x3fff;
    const height = bytes.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (chunk === "VP8L") {
    const b = bytes.subarray(21, 25);
    const bits = b.readUInt32LE(0);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }
  throw new Error(`${file} has an unknown WebP chunk ${chunk}`);
}

describe("brand derivatives", () => {
  it("test_brand_derivatives_exist_and_are_small", () => {
    for (const file of derivatives) {
      const full = path.join(brandDir, file);
      const size = statSync(full).size;
      expect(size, file).toBeGreaterThan(500);
      expect(size, file).toBeLessThan(40 * 1024);
    }
  });

  it("test_brand_derivative_dimensions_match_their_names", () => {
    const expected: Record<string, number> = {
      "akok-group-mark-128.webp": 128,
      "akok-immobilier-192.webp": 192,
      "akok-fondation-192.webp": 192,
    };

    for (const [file, width] of Object.entries(expected)) {
      const { width: actual } = readWebpSize(path.join(brandDir, file));
      expect(actual, file).toBe(width);
    }
  });

  it("test_brand_directory_contains_only_derivatives", () => {
    const files = readdirSync(brandDir).sort();

    expect(files).toEqual([...derivatives].sort());
  });

  it("test_source_svgs_stay_in_the_unshipped_logo_folder", () => {
    const sources = readdirSync(logoDir).filter((file) => file.endsWith(".svg"));

    expect(sources.sort()).toEqual([
      "akok-fondation.svg",
      "akok-group.svg",
      "akok-immobilier-investissement.svg",
      "akok-securite.svg",
    ]);
    // The sources are masters, not UI assets: the build prunes this folder.
    expect(readFileSync(path.join(root, "scripts", "postbuild.mjs"), "utf8")).toContain(
      'rm(path.join(out, "logo")',
    );
  });

  it("test_artwork_map_matches_the_shipped_files", () => {
    const source = readFileSync(
      path.join(root, "src", "content", "brand.ts"),
      "utf8",
    );

    for (const file of derivatives) {
      expect(source).toContain(file);
    }
    // Sécurité is deliberately absent from the map.
    expect(source).not.toContain("akok-securite");
  });

  it("test_export_check_guards_the_source_derivative_boundary", () => {
    const checker = readFileSync(
      path.join(root, "scripts", "check-export.mjs"),
      "utf8",
    );

    expect(checker).toContain("shipped brand derivative");
    expect(checker).toContain("logo");
    expect(checker).toContain("webp");
  });
});
