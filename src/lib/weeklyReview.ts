import { addDaysIso, isValidIsoDate } from "@/lib/date";
import type { DailyLog } from "@/types/dailyLog";

export interface WeeklyReview {
  weekLabel: string;
  weekStart: string;
  weekEnd: string;
  logCount: number;
  projects: string[];
  completedWork: string[];
  keyResults: string[];
  issues: string[];
  decisions: string[];
  nextActions: string[];
  followUpItems: string[];
}

const unique = (items: string[]): string[] => Array.from(new Set(items));

export const buildWeeklyReview = (
  logs: DailyLog[],
  selectedWeekStart?: string
): WeeklyReview => {
  const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));

  const hasSelectedWeek = Boolean(
    selectedWeekStart && isValidIsoDate(selectedWeekStart)
  );
  const weekStart =
    hasSelectedWeek && selectedWeekStart ? selectedWeekStart : sortedLogs[0]?.date ?? "";
  const weekEnd =
    hasSelectedWeek && selectedWeekStart ? addDaysIso(selectedWeekStart, 6) : sortedLogs[sortedLogs.length - 1]?.date ?? "";

  const weekLogs =
    weekStart && weekEnd
      ? sortedLogs.filter((log) => log.date >= weekStart && log.date <= weekEnd)
      : sortedLogs;

  const weekLabel = weekStart && weekEnd ? `${weekStart} to ${weekEnd}` : "No logs";

  return {
    weekLabel,
    weekStart,
    weekEnd,
    logCount: weekLogs.length,
    projects: unique(weekLogs.map((log) => log.project)),
    completedWork: weekLogs.flatMap((log) => log.completedWork).slice(0, 6),
    keyResults: weekLogs.flatMap((log) => log.keyResults).slice(0, 6),
    issues: weekLogs.flatMap((log) => log.issues).slice(0, 6),
    decisions: weekLogs.flatMap((log) => log.decisions).slice(0, 6),
    nextActions: weekLogs.flatMap((log) => log.nextActions).slice(0, 6),
    followUpItems: weekLogs.flatMap((log) => log.followUpItems).slice(0, 6)
  };
};
