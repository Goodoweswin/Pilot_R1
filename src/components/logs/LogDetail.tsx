import { DailyLogSections } from "@/components/DailyLogSections";
import type { DailyLog } from "@/types/dailyLog";

interface LogDetailProps {
  log: DailyLog | null;
}

export function LogDetail({ log }: LogDetailProps) {
  if (!log) {
    return (
      <p className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
        Select a log to inspect the structured entry.
      </p>
    );
  }

  return (
    <article className="space-y-4">
      <div className="rounded-md bg-slate-50 p-3">
        <p className="text-sm text-slate-500">{log.date}</p>
        <h2 className="mt-1 text-lg font-semibold text-slate-950">
          {log.project}
        </h2>
        <p className="mt-2 text-xs text-slate-500">
          Updated {new Date(log.updatedAt).toLocaleString()}
        </p>
      </div>

      <DailyLogSections log={log} compact />

      <details className="rounded-md border border-slate-200 bg-slate-50 p-3">
        <summary className="cursor-pointer text-sm font-medium text-slate-800">
          Raw transcript
        </summary>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {log.rawTranscript}
        </p>
      </details>
    </article>
  );
}
