import { addDaysIso, isValidIsoDate, todayIsoDate } from "@/lib/date";
import {
  DAILY_LOG_LIST_KEYS,
  DailyLogListField,
  DailyLogListKey,
  NewDailyLog
} from "@/types/dailyLog";

export interface FollowUpQuestion {
  key: DailyLogListKey;
  question: string;
}

export interface DailyLogDraftResult {
  draft: NewDailyLog;
  followUpQuestions: FollowUpQuestion[];
}

export interface CaptureInput {
  date: string;
  project: string;
  rawTranscript: string;
  followUpAnswers?: Partial<Record<DailyLogListKey, string>>;
}

type MutableListFields = Record<DailyLogListKey, DailyLogListField>;

const FIELD_HEADINGS: Array<{ key: DailyLogListKey; patterns: RegExp[] }> = [
  {
    key: "plannedWork",
    patterns: [/^planned work/i, /^plan\b/i, /^today plan/i, /^今日计划/u, /^计划/u]
  },
  {
    key: "completedWork",
    patterns: [/^completed work/i, /^work done/i, /^done\b/i, /^实际完成/u, /^完成/u]
  },
  {
    key: "experimentAnalysis",
    patterns: [
      /^experiment/i,
      /^analysis/i,
      /^实验/u,
      /^分析/u,
      /^experiment\/analysis/i
    ]
  },
  {
    key: "keyResults",
    patterns: [/^key results?/i, /^results?/i, /^关键结果/u, /^结果/u]
  },
  {
    key: "issues",
    patterns: [/^issues?/i, /^anomal(y|ies)/i, /^problems?/i, /^异常/u, /^问题/u]
  },
  {
    key: "decisions",
    patterns: [/^decisions?/i, /^decision made/i, /^决策/u]
  },
  {
    key: "nextActions",
    patterns: [/^next actions?/i, /^next steps?/i, /^下一步/u, /^后续动作/u]
  },
  {
    key: "followUpItems",
    patterns: [/^follow-?up items?/i, /^follow-?ups?/i, /^待跟进事项/u]
  }
];

const FOLLOW_UP_PRIORITY: DailyLogListKey[] = [
  "completedWork",
  "keyResults",
  "issues",
  "nextActions",
  "plannedWork",
  "experimentAnalysis",
  "decisions",
  "followUpItems"
];

const FOLLOW_UP_PROMPTS: Record<DailyLogListKey, string> = {
  plannedWork: "What were your planned tasks today? Please list 1-3 concrete actions.",
  completedWork: "What did you actually complete today?",
  experimentAnalysis:
    "What experiment or analysis did you run, and what was the method or setup?",
  keyResults: "What key result did you observe? If unclear, mention your current takeaway.",
  issues: "What issue, blocker, anomaly, or risk appeared today?",
  decisions: "What decision did you make today, and why?",
  nextActions: "What are the next 1-3 actions for tomorrow or next session?",
  followUpItems: "Which items need follow-up, and who or what do they depend on?"
};

export function createDailyLogDraft(input: CaptureInput): DailyLogDraftResult {
  const parsedFromTranscript = parseTranscriptToFields(input.rawTranscript);
  const mergedWithAnswers = applyFollowUpAnswers(
    parsedFromTranscript,
    input.followUpAnswers
  );
  const followUpQuestions = buildFollowUpQuestions(mergedWithAnswers);
  const finalFields = applyFallbackValues(mergedWithAnswers);

  return {
    draft: {
      date: isValidIsoDate(input.date) ? input.date : todayIsoDate(),
      project: input.project.trim() || "General",
      plannedWork: finalFields.plannedWork,
      completedWork: finalFields.completedWork,
      experimentAnalysis: finalFields.experimentAnalysis,
      keyResults: finalFields.keyResults,
      issues: finalFields.issues,
      decisions: finalFields.decisions,
      nextActions: finalFields.nextActions,
      followUpItems: finalFields.followUpItems,
      rawTranscript: input.rawTranscript.trim()
    },
    followUpQuestions
  };
}

export function buildWeeklyDateRange(weekStartIsoDate: string): {
  startDate: string;
  endDate: string;
} {
  return {
    startDate: isValidIsoDate(weekStartIsoDate) ? weekStartIsoDate : todayIsoDate(),
    endDate: addDaysIso(weekStartIsoDate, 6)
  };
}

function parseTranscriptToFields(rawTranscript: string): MutableListFields {
  const initial = createEmptyListFields();
  const lines = rawTranscript
    .split(/\r?\n/g)
    .map((line) => sanitizeLine(line))
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return initial;
  }

  for (const line of lines) {
    const explicitMatch = matchExplicitField(line);
    if (explicitMatch) {
      initial[explicitMatch.key].push(...splitListField(explicitMatch.content));
      continue;
    }

    const inferredKey = inferFieldFromKeywords(line);
    if (inferredKey) {
      initial[inferredKey].push(...splitListField(line));
      continue;
    }

    initial.completedWork.push(...splitListField(line));
  }

  return normalizeListFields(initial);
}

function applyFollowUpAnswers(
  currentFields: MutableListFields,
  followUpAnswers: Partial<Record<DailyLogListKey, string>> | undefined
): MutableListFields {
  if (!followUpAnswers) {
    return currentFields;
  }

  const merged: MutableListFields = { ...currentFields };

  for (const key of DAILY_LOG_LIST_KEYS) {
    const answer = followUpAnswers[key];
    if (!answer || answer.trim().length === 0) {
      continue;
    }

    merged[key] = splitListField(answer);
  }

  return normalizeListFields(merged);
}

function applyFallbackValues(fields: MutableListFields): MutableListFields {
  const withFallback = { ...fields };

  if (withFallback.keyResults.length === 0) {
    withFallback.keyResults = ["暂无明确结果"];
  }

  if (withFallback.decisions.length === 0) {
    withFallback.decisions = ["暂无明确决策"];
  }

  return withFallback;
}

function buildFollowUpQuestions(fields: MutableListFields): FollowUpQuestion[] {
  const questions: FollowUpQuestion[] = [];

  for (const key of FOLLOW_UP_PRIORITY) {
    if (questions.length >= 4) {
      break;
    }

    if (fields[key].length > 0) {
      continue;
    }

    questions.push({
      key,
      question: FOLLOW_UP_PROMPTS[key]
    });
  }

  return questions;
}

function createEmptyListFields(): MutableListFields {
  return {
    plannedWork: [],
    completedWork: [],
    experimentAnalysis: [],
    keyResults: [],
    issues: [],
    decisions: [],
    nextActions: [],
    followUpItems: []
  };
}

function sanitizeLine(rawLine: string): string {
  return rawLine
    .replace(/^[\s\-*•\d.)]+/u, "")
    .replace(/\s+/g, " ")
    .trim();
}

function matchExplicitField(
  line: string
): { key: DailyLogListKey; content: string } | null {
  const sectionMatch = line.match(/^([^:：]+)[:：]\s*(.+)$/u);
  if (!sectionMatch) {
    return null;
  }

  const label = sectionMatch[1].trim();
  const content = sectionMatch[2].trim();

  for (const entry of FIELD_HEADINGS) {
    if (entry.patterns.some((pattern) => pattern.test(label))) {
      return { key: entry.key, content };
    }
  }

  return null;
}

function inferFieldFromKeywords(line: string): DailyLogListKey | null {
  const normalized = line.toLowerCase();

  if (containsAny(normalized, ["plan", "planned", "today target", "todo"])) {
    return "plannedWork";
  }
  if (containsAny(normalized, ["result", "metric", "improvement", "gain"])) {
    return "keyResults";
  }
  if (containsAny(normalized, ["issue", "bug", "blocked", "risk", "anomaly"])) {
    return "issues";
  }
  if (containsAny(normalized, ["decision", "choose", "decided"])) {
    return "decisions";
  }
  if (containsAny(normalized, ["next", "tomorrow", "follow up"])) {
    return "nextActions";
  }
  if (containsAny(normalized, ["experiment", "analysis", "ab test", "dataset"])) {
    return "experimentAnalysis";
  }

  return null;
}

function containsAny(input: string, keywords: string[]): boolean {
  return keywords.some((keyword) => input.includes(keyword));
}

function splitListField(text: string): string[] {
  return text
    .split(/\r?\n|[;；]/g)
    .map((item) => item.replace(/^[\s\-*•\d.)]+/u, "").trim())
    .filter((item) => item.length > 0);
}

function normalizeListFields(fields: MutableListFields): MutableListFields {
  const normalized: MutableListFields = { ...fields };

  for (const key of DAILY_LOG_LIST_KEYS) {
    const deduped = [...new Set(normalized[key].map((item) => item.trim()))];
    normalized[key] = deduped.filter((item) => item.length > 0);
  }

  return normalized;
}
