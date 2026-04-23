import { describe, expect, it } from "vitest";
import { createDailyLogDraft } from "@/lib/daily-log";

describe("createDailyLogDraft", () => {
  it("caps follow-up questions at 4", () => {
    const result = createDailyLogDraft({
      date: "2026-04-20",
      project: "Alpha",
      rawTranscript: ""
    });

    expect(result.followUpQuestions.length).toBeLessThanOrEqual(4);
  });

  it("applies default values when result and decision are missing", () => {
    const result = createDailyLogDraft({
      date: "2026-04-20",
      project: "Beta",
      rawTranscript: "Completed work: cleaned baseline data"
    });

    expect(result.draft.keyResults).toEqual(["暂无明确结果"]);
    expect(result.draft.decisions).toEqual(["暂无明确决策"]);
  });

  it("uses follow-up answers to replace missing sections", () => {
    const result = createDailyLogDraft({
      date: "2026-04-20",
      project: "Gamma",
      rawTranscript: "Completed work: tuned model threshold",
      followUpAnswers: {
        nextActions: "Run ablation; update report"
      }
    });

    expect(result.draft.nextActions).toEqual(["Run ablation", "update report"]);
  });
});
