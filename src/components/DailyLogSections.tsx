import {
  DAILY_LOG_LIST_KEYS,
  type DailyLog,
  type DailyLogListKey,
} from "@/types/dailyLog";

const sectionLabels: Record<DailyLogListKey, string> = {
  plannedWork: "Planned work",
  completedWork: "Completed work",
  experimentAnalysis: "Experiment / analysis",
  keyResults: "Key results",
  issues: "Issues / anomalies",
  decisions: "Decisions",
  nextActions: "Next actions",
  followUpItems: "Follow-up items",
};

interface DailyLogSectionsProps {
  log: DailyLog;
  compact?: boolean;
}

export function DailyLogSections({ log, compact = false }: DailyLogSectionsProps) {
  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {DAILY_LOG_LIST_KEYS.map((key) => (
        <div key={key}>
          <h3 className="text-sm font-semibold text-slate-950">
            {sectionLabels[key]}
          </h3>
          {log[key].length > 0 ? (
            <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
              {log[key].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-500">No clear entry yet.</p>
          )}
        </div>
      ))}
    </div>
  );
}
