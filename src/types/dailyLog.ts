export type DailyLogId = string;

// Calendar date for grouping and querying logs, formatted as YYYY-MM-DD.
export type DailyLogDate = string;

export type DailyLogProjectName = string;

export type DailyLogListField = string[];

export const DAILY_LOG_LIST_KEYS = [
  "plannedWork",
  "completedWork",
  "experimentAnalysis",
  "keyResults",
  "issues",
  "decisions",
  "nextActions",
  "followUpItems"
] as const;

export type DailyLogListKey = (typeof DAILY_LOG_LIST_KEYS)[number];

export interface DailyLog {
  id: DailyLogId;
  date: DailyLogDate;
  project: DailyLogProjectName;
  plannedWork: DailyLogListField;
  completedWork: DailyLogListField;
  experimentAnalysis: DailyLogListField;
  keyResults: DailyLogListField;
  issues: DailyLogListField;
  decisions: DailyLogListField;
  nextActions: DailyLogListField;
  followUpItems: DailyLogListField;
  rawTranscript: string;
  updatedAt: string;
}

export type NewDailyLog = Omit<DailyLog, "id" | "updatedAt">;

// Firestore document data for the MVP dailyLogs collection.
export type DailyLogDocumentData = DailyLog;

export const DAILY_LOGS_COLLECTION = "dailyLogs";

export type CaptureStatus = "IDLE" | "LISTENING" | "THINKING" | "SAVED";
