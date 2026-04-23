"use client";

import type { SpeechLanguage } from "@/hooks/useSpeechCapture";
import type { CaptureStatus } from "@/types/dailyLog";

interface CaptureCardProps {
  date: string;
  project: string;
  projectOptions: string[];
  rawTranscript: string;
  status: CaptureStatus;
  voiceSupported: boolean;
  voiceLanguage: SpeechLanguage;
  voiceError: string | null;
  onProjectChange: (project: string) => void;
  onVoiceLanguageChange: (language: SpeechLanguage) => void;
  onTranscriptChange: (transcript: string) => void;
  onToggleVoice: () => void;
  onGenerateDraft: () => void;
}

const statusLabel: Record<CaptureStatus, string> = {
  IDLE: "Ready",
  LISTENING: "Listening",
  THINKING: "Structuring",
  SAVED: "Saved",
};

const statusHelp: Record<CaptureStatus, string> = {
  IDLE: "Add rough notes, then generate a structured draft.",
  LISTENING: "Voice capture is active. Stop when your update is complete.",
  THINKING: "Turning rough notes into daily log fields.",
  SAVED: "Saved. You can keep editing and save again.",
};

const statusClass: Record<CaptureStatus, string> = {
  IDLE: "bg-slate-800 text-slate-200 ring-slate-700",
  LISTENING: "bg-teal-400/15 text-teal-100 ring-teal-300/30",
  THINKING: "bg-cyan-400/15 text-cyan-100 ring-cyan-300/30",
  SAVED: "bg-emerald-400/15 text-emerald-100 ring-emerald-300/30",
};

export function CaptureCard({
  date,
  project,
  projectOptions,
  rawTranscript,
  status,
  voiceSupported,
  voiceLanguage,
  voiceError,
  onProjectChange,
  onVoiceLanguageChange,
  onTranscriptChange,
  onToggleVoice,
  onGenerateDraft,
}: CaptureCardProps) {
  const isBusy = status === "THINKING";
  const isListening = status === "LISTENING";
  const hasTranscript = rawTranscript.trim().length > 0;
  const voiceActionLabel = isListening ? "Stop voice" : "Start voice";

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
        <label className="space-y-1">
          <span className="text-sm font-medium text-slate-700">Project</span>
          <input
            list="project-options"
            value={project}
            onChange={(event) => onProjectChange(event.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
          <datalist id="project-options">
            {projectOptions.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </label>

        <label className="space-y-1">
          <span className="text-sm font-medium text-slate-700">Date</span>
          <input
            readOnly
            value={date}
            className="h-11 w-full rounded-md border border-slate-200 bg-slate-50 px-3 text-slate-600"
          />
        </label>
      </div>

      <label className="space-y-1">
        <span className="text-sm font-medium text-slate-700">Voice language</span>
        <select
          value={voiceLanguage}
          onChange={(event) =>
            onVoiceLanguageChange(event.target.value as SpeechLanguage)
          }
          className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        >
          <option value="auto">Auto (browser)</option>
          <option value="zh-CN">Chinese (Mandarin)</option>
          <option value="en-US">English (US)</option>
        </select>
      </label>

      <div className="rounded-lg border border-slate-200 bg-slate-950 p-4 text-white">
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={onToggleVoice}
            disabled={isBusy || !voiceSupported}
            className="grid h-24 w-24 shrink-0 place-items-center rounded-full transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
            aria-label={isListening ? "Stop voice note" : "Start voice note"}
          >
            <span
              data-status={status}
              className="capture-orb grid h-20 w-20 place-items-center rounded-full border border-white/20 text-base font-semibold shadow-[0_0_40px_rgba(45,212,191,0.28)]"
            >
              {isListening ? "Stop" : "Voice"}
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <p
              className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium uppercase tracking-wide ring-1 ${statusClass[status]}`}
            >
              {statusLabel[status]}
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight">
              Capture today before details fade
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {statusHelp[status]}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onToggleVoice}
                disabled={isBusy || !voiceSupported}
                className="h-9 rounded-md border border-white/15 px-3 text-sm font-semibold text-white transition hover:border-teal-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {voiceActionLabel}
              </button>
              <span className="inline-flex h-9 items-center rounded-md bg-white/5 px-3 text-xs text-slate-300">
                {hasTranscript ? "Notes ready for draft" : "Text input is always available"}
              </span>
            </div>
            {!voiceSupported ? (
              <p className="mt-2 text-xs text-amber-200">
                Browser voice recognition is unavailable on this device.
              </p>
            ) : null}
            {voiceError ? (
              <p className="mt-2 text-xs text-rose-200">{voiceError}</p>
            ) : null}
          </div>
        </div>
      </div>

      <label className="block space-y-2">
        <span className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-700">Raw notes</span>
          <span className="text-xs text-slate-500">
            {rawTranscript.trim().length} chars
          </span>
        </span>
        <textarea
          value={rawTranscript}
          onChange={(event) => onTranscriptChange(event.target.value)}
          rows={7}
          placeholder="Paste or type the rough research update here..."
          className="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-3 text-sm leading-6 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </label>

      <button
        type="button"
        onClick={onGenerateDraft}
        disabled={isBusy || !hasTranscript}
        className="h-11 w-full rounded-md bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {isBusy ? "Generating draft..." : "Generate structured log"}
      </button>
    </div>
  );
}
