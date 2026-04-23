import { describe, expect, it } from "vitest";
import { mockLogs } from "@/lib/mockLogs";
import { buildWeeklyReview } from "@/lib/weeklyReview";

describe("buildWeeklyReview", () => {
  it("summarizes projects and list fields from daily logs", () => {
    const review = buildWeeklyReview(mockLogs);

    expect(review.weekLabel).toBe("2026-04-17 to 2026-04-20");
    expect(review.projects).toContain("Organoid stress assay");
    expect(review.projects).toContain("Metabolomics QC");
    expect(review.completedWork.length).toBeGreaterThan(0);
    expect(review.keyResults).toContain(
      "Four samples require re-injection before downstream analysis",
    );
  });

  it("filters review to selected week range", () => {
    const review = buildWeeklyReview(mockLogs, "2026-04-20");

    expect(review.weekLabel).toBe("2026-04-20 to 2026-04-26");
    expect(review.logCount).toBe(1);
    expect(review.projects).toEqual(["Organoid stress assay"]);
  });
});
