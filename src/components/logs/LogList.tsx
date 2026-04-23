import type { DailyLog } from "@/types/dailyLog";

interface LogListProps {
  logs: DailyLog[];
  selectedLogId: string;
  onSelectLog: (logId: string) => void;
}

export function LogList({ logs, selectedLogId, onSelectLog }: LogListProps) {
  if (logs.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
        No logs match this filter.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => {
        const isSelected = selectedLogId === log.id;

        return (
          <button
            key={log.id}
            type="button"
            onClick={() => onSelectLog(log.id)}
            className={`w-full rounded-lg border p-3 text-left transition ${
              isSelected
                ? "border-slate-950 bg-slate-950 text-white"
                : "border-slate-200 bg-white text-slate-950 hover:border-teal-500"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className={`text-xs font-medium ${
                    isSelected ? "text-teal-200" : "text-teal-700"
                  }`}
                >
                  {log.date}
                </p>
                <h3 className="mt-1 font-semibold">{log.project}</h3>
              </div>
              <span
                className={`rounded-full px-2 py-1 text-xs ${
                  isSelected
                    ? "bg-white/10 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {log.followUpItems.length} follow-ups
              </span>
            </div>
            <p
              className={`mt-2 line-clamp-2 text-sm leading-6 ${
                isSelected ? "text-slate-200" : "text-slate-600"
              }`}
            >
              {log.completedWork[0] ?? log.plannedWork[0] ?? "No summary yet."}
            </p>
          </button>
        );
      })}
    </div>
  );
}
