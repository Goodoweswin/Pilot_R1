"use client";

import { useEffect, useMemo, useState } from "react";
import { SectionCard } from "@/components/SectionCard";
import { CaptureCard } from "@/components/today/CaptureCard";
import { DailyLogPreview } from "@/components/today/DailyLogPreview";
import { FollowUpQuestions } from "@/components/today/FollowUpQuestions";
import { useSpeechCapture, type SpeechLanguage } from "@/hooks/useSpeechCapture";
import { createDailyLogDraft, type FollowUpQuestion } from "@/lib/daily-log";
import { todayIsoDate } from "@/lib/date";
import { saveDailyLog } from "@/lib/firebase/dailyLogs";
import { formatFirebaseError } from "@/lib/firebase/errorMessage";
import type {
  CaptureStatus,
  DailyLog,
  DailyLogListKey,
  NewDailyLog
} from "@/types/dailyLog";

interface TodayViewProps {
  userId: string;
  logs: DailyLog[];
  onSaveLog: (log: DailyLog) => void;
}

function toPreviewLog(draft: NewDailyLog, existingId?: string): DailyLog {
  return {
    ...draft,
    id: existingId ?? `draft-${Date.now()}`,
    updatedAt: new Date().toISOString()
  };
}

export function TodayView({ userId, logs, onSaveLog }: TodayViewProps) {
  const [todayDate] = useState<string>(() => todayIsoDate());
  const [project, setProject] = useState<string>("");
  const [rawTranscript, setRawTranscript] = useState<string>("");
  const [status, setStatus] = useState<CaptureStatus>("IDLE");
  const [saveInfo, setSaveInfo] = useState<string>("");
  const [saveError, setSaveError] = useState<string>("");
  const [voiceLanguage, setVoiceLanguage] = useState<SpeechLanguage>("auto");
  const [followUpQuestions, setFollowUpQuestions] = useState<FollowUpQuestion[]>([]);
  const [followUpAnswers, setFollowUpAnswers] = useState<
    Partial<Record<DailyLogListKey, string>>
  >({});
  const [draftLog, setDraftLog] = useState<DailyLog | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const {
    isSupported,
    isListening,
    transcript,
    error: speechError,
    startListening,
    stopListening,
    resetTranscript
  } = useSpeechCapture({
    language: voiceLanguage
  });

  const projectOptions = useMemo(
    () => Array.from(new Set(logs.map((log) => log.project))).filter(Boolean),
    [logs]
  );

  useEffect(() => {
    if (!transcript.trim()) {
      return;
    }

    setRawTranscript((previous) =>
      previous.trim().length > 0 ? `${previous}\n${transcript}` : transcript
    );
    resetTranscript();
  }, [resetTranscript, transcript]);

  useEffect(() => {
    if (!isListening && status === "LISTENING") {
      setStatus("IDLE");
    }
  }, [isListening, status]);

  function handleToggleVoice() {
    if (!isSupported) {
      return;
    }

    if (isListening) {
      stopListening();
      setStatus("IDLE");
      return;
    }

    setStatus("LISTENING");
    startListening();
  }

  function handleGenerateDraft() {
    setStatus("THINKING");
    setSaveInfo("");
    setSaveError("");

    const result = createDailyLogDraft({
      date: todayDate,
      project,
      rawTranscript
    });
    setDraftLog(toPreviewLog(result.draft, draftLog?.id));
    setFollowUpQuestions(result.followUpQuestions);
    setFollowUpAnswers((previous) => {
      const merged: Partial<Record<DailyLogListKey, string>> = { ...previous };
      for (const question of result.followUpQuestions) {
        if (typeof merged[question.key] !== "string") {
          merged[question.key] = "";
        }
      }
      return merged;
    });
    setStatus("IDLE");
  }

  function handleAnswerChange(key: DailyLogListKey, value: string) {
    setFollowUpAnswers((current) => ({
      ...current,
      [key]: value
    }));
  }

  async function handleSaveLog() {
    if (rawTranscript.trim().length === 0) {
      return;
    }

    setStatus("THINKING");
    setIsSaving(true);
    setSaveInfo("");
    setSaveError("");

    try {
      const result = createDailyLogDraft({
        date: todayDate,
        project,
        rawTranscript,
        followUpAnswers
      });
      const savedLog = await saveDailyLog(userId, result.draft);
      setDraftLog(savedLog);
      setFollowUpQuestions(result.followUpQuestions);
      onSaveLog(savedLog);
      setStatus("SAVED");
      setSaveInfo("Saved to Firestore.");
    } catch (saveError) {
      setStatus("IDLE");
      setSaveError(
        formatFirebaseError(saveError, "Failed to save daily log.")
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="space-y-4">
        <SectionCard title="Today" eyebrow="Fast capture">
          <CaptureCard
            date={todayDate}
            project={project}
            projectOptions={projectOptions}
            rawTranscript={rawTranscript}
            status={status}
            voiceSupported={isSupported}
            voiceLanguage={voiceLanguage}
            voiceError={speechError}
            onProjectChange={setProject}
            onVoiceLanguageChange={setVoiceLanguage}
            onTranscriptChange={setRawTranscript}
            onToggleVoice={handleToggleVoice}
            onGenerateDraft={handleGenerateDraft}
          />
          {saveInfo ? (
            <p className="mt-3 rounded-md border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-700" role="status">
              {saveInfo}
            </p>
          ) : null}
          {saveError ? (
            <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
              {saveError}
            </p>
          ) : null}
        </SectionCard>

        <SectionCard title="Follow-up questions" eyebrow="Max 4">
          <FollowUpQuestions
            questions={followUpQuestions}
            answers={followUpAnswers}
            onAnswerChange={handleAnswerChange}
          />
        </SectionCard>
      </div>

      <SectionCard title="Structured draft" eyebrow="Preview">
        <DailyLogPreview
          log={draftLog}
          onSave={() => {
            if (isSaving) {
              return;
            }
            void handleSaveLog();
          }}
        />
      </SectionCard>
    </div>
  );
}
