import type { DailyLog } from "@/types/dailyLog";

const DAILY_LOGS_STORAGE_KEY = "pilotos.dailyLogs.v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function toTimestamp(value: string): number {
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function sortNewestFirst(logs: DailyLog[]): DailyLog[] {
  return [...logs].sort((a, b) => {
    const updatedDiff = toTimestamp(b.updatedAt) - toTimestamp(a.updatedAt);
    if (updatedDiff !== 0) {
      return updatedDiff;
    }
    return b.date.localeCompare(a.date);
  });
}

function isDailyLog(value: unknown): value is DailyLog {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.date === "string" &&
    typeof candidate.project === "string" &&
    Array.isArray(candidate.plannedWork) &&
    Array.isArray(candidate.completedWork) &&
    Array.isArray(candidate.experimentAnalysis) &&
    Array.isArray(candidate.keyResults) &&
    Array.isArray(candidate.issues) &&
    Array.isArray(candidate.decisions) &&
    Array.isArray(candidate.nextActions) &&
    Array.isArray(candidate.followUpItems) &&
    typeof candidate.rawTranscript === "string" &&
    typeof candidate.updatedAt === "string"
  );
}

function readStoredLogsUnsafe(): DailyLog[] {
  if (!isBrowser()) {
    return [];
  }

  const raw = window.localStorage.getItem(DAILY_LOGS_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return sortNewestFirst(parsed.filter(isDailyLog));
  } catch {
    return [];
  }
}

function writeStoredLogs(logs: DailyLog[]): void {
  if (!isBrowser()) {
    return;
  }
  window.localStorage.setItem(DAILY_LOGS_STORAGE_KEY, JSON.stringify(logs));
}

export function readRecentSavedLogs(limit = 5): DailyLog[] {
  if (limit <= 0) {
    return [];
  }
  return readStoredLogsUnsafe().slice(0, limit);
}

export function readSavedLogs(): DailyLog[] {
  return readStoredLogsUnsafe();
}

export function upsertSavedLog(log: DailyLog): DailyLog[] {
  const existingLogs = readStoredLogsUnsafe().filter(
    (existingLog) => existingLog.id !== log.id
  );
  const mergedLogs = sortNewestFirst([log, ...existingLogs]);
  writeStoredLogs(mergedLogs);
  return mergedLogs;
}
