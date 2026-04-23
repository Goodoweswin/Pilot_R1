import { DailyLogSections } from "@/components/DailyLogSections";
import type { DailyLog } from "@/types/dailyLog";

interface DailyLogPreviewProps {
  log: DailyLog | null;
  onSave: () => void;
}

export function DailyLogPreview({ log, onSave }: DailyLogPreviewProps) {
  if (!log) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        A structured draft will appear here after capture.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md bg-slate-50 p-3">
        <p className="text-sm text-slate-500">{log.date}</p>
        <p className="mt-1 font-semibold text-slate-950">{log.project}</p>
      </div>

      <DailyLogSections log={log} compact />

      <button
        type="button"
        onClick={onSave}
        className="h-11 w-full rounded-md bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Save log
      </button>
    </div>
  );
}
