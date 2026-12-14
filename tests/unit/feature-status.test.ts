import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const doc = readFileSync(
  path.join(process.cwd(), "docs", "FEATURE_STATUS.md"),
  "utf8",
);

type Counts = Record<string, number>;

type Row = { id: number; feature: string; status: string };

function tableRows(): Row[] {
  return doc
    .split("\n")
    .filter((line) => /^\|\s*\d+\s*\|/.test(line))
    .map((line) => {
      const cells = line.split("|").map((cell) => cell.trim());
      return {
        id: Number(cells[1] ?? "0"),
        feature: cells[2] ?? "",
        status: cells[4] ?? "",
      };
    });
}

function countByStatus(): Counts {
  const counts: Counts = {};
  for (const row of tableRows()) {
    counts[row.status] = (counts[row.status] ?? 0) + 1;
  }
  return counts;
}

describe("feature status audit", () => {
  it("test_every_row_is_numbered_and_has_a_known_status", () => {
    const rows = tableRows();
    const known = new Set([
      "delivered",
      "partial",
      "missing",
      "blocked",
      "out of scope",
      "future",
    ]);

    expect(rows.length).toBe(34);
    expect(rows.map((row) => row.id)).toEqual(
      Array.from({ length: 34 }, (_, index) => index + 1),
    );
    for (const row of rows) {
      expect(known.has(row.status), `${row.id} ${row.status}`).toBe(true);
    }
  });

  it("test_derived_counts_match_the_table", () => {
    const counts = countByStatus();

    expect(counts.delivered).toBe(17);
    expect(counts.partial).toBe(1);
    expect(counts.missing).toBe(1);
    expect(counts.blocked).toBe(6);
    expect(counts["out of scope"]).toBe(8);
    expect(counts.future).toBe(1);
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(34);
  });

  function scoreFor(rows: { id: number; status: string }[]) {
    return rows.reduce(
      (total, row) =>
        total + (row.status === "delivered" ? 1 : row.status === "partial" ? 0.5 : 0),
      0,
    );
  }

  it("test_stated_percentages_follow_from_the_counts", () => {
    const rows = tableRows();
    const lensDIds = new Set([17, 28, 29, 30, 31, 32, 33, 34]);

    const lensA = Math.round((scoreFor(rows.filter((r) => r.id <= 17)) / 17) * 100);
    const lensB = Math.round((scoreFor(rows.filter((r) => r.id <= 18)) / 18) * 100);
    const lensC = Math.round((scoreFor(rows) / 34) * 100);
    const lensD = Math.round((scoreFor(rows.filter((r) => lensDIds.has(r.id))) / 8) * 100);

    expect(lensA).toBe(97);
    expect(lensB).toBe(92);
    expect(lensC).toBe(51);
    expect(lensD).toBe(19);

    expect(doc).toContain(`${lensA}%`);
    expect(doc).toContain(`${lensB}%`);
    expect(doc).toContain(`${lensC}%`);
    expect(doc).toContain(`${lensD}%`);
  });

  it("test_the_audit_names_the_blocked_items_and_the_scope_decisions", () => {
    for (const phrase of [
      "Custom domain",
      "Official entity mailboxes",
      "Legal identity",
      "Analytics",
      "CMS or admin interface",
      "Vercel GitHub App",
    ]) {
      expect(doc).toContain(phrase);
    }
  });
});
