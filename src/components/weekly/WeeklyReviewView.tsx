import { useMemo, useState } from "react";
import { SectionCard } from "@/components/SectionCard";
import { WeeklySummaryCard } from "@/components/weekly/WeeklySummaryCard";
import { startOfWeekIso, todayIsoDate } from "@/lib/date";
import { buildWeeklyReview } from "@/lib/weeklyReview";
import type { DailyLog } from "@/types/dailyLog";

interface WeeklyReviewViewProps {
  logs: DailyLog[];
}

export function WeeklyReviewView({ logs }: WeeklyReviewViewProps) {
  const [weekStart, setWeekStart] = useState<string>(() =>
    startOfWeekIso(todayIsoDate())
  );
  const review = useMemo(
    () => buildWeeklyReview(logs, weekStart),
    [logs, weekStart]
  );
  const hasAnyLogs = logs.length > 0;
  const hasLogsInWeek = review.logCount > 0;

  return (
    <SectionCard title="Weekly Review" eyebrow="Simple summary">
      <div className="mb-4 space-y-2">
        <label className="block space-y-1">
          <span className="text-sm font-medium text-slate-700">Week start (Monday)</span>
          <input
            type="date"
            value={weekStart}
            onChange={(event) => setWeekStart(event.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>
        <p className="text-sm text-slate-600">Range: {review.weekLabel}</p>
      </div>

      {hasAnyLogs && hasLogsInWeek ? (
        <WeeklySummaryCard review={review} />
      ) : hasAnyLogs ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
          No logs in the selected week.
        </p>
      ) : (
        <p className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
          No saved logs yet. Save at least one daily log to generate a weekly
          review.
        </p>
      )}
    </SectionCard>
  );
}
