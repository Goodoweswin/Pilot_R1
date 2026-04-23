import type { FollowUpQuestion } from "@/lib/daily-log";
import type { DailyLogListKey } from "@/types/dailyLog";

interface FollowUpQuestionsProps {
  questions: FollowUpQuestion[];
  answers: Partial<Record<DailyLogListKey, string>>;
  onAnswerChange: (key: DailyLogListKey, value: string) => void;
}

export function FollowUpQuestions({
  questions,
  answers,
  onAnswerChange,
}: FollowUpQuestionsProps) {
  if (questions.length === 0) {
    return (
      <div className="rounded-md border border-teal-200 bg-teal-50 p-4">
        <p className="text-sm font-semibold text-teal-900">No follow-up needed</p>
        <p className="mt-1 text-sm leading-6 text-teal-800">
          The draft has enough structure to save. You can still edit the raw notes
          and generate again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-md border border-amber-200 bg-amber-50 p-3">
        <p className="text-sm font-semibold text-amber-950">
          {questions.length} item{questions.length === 1 ? "" : "s"} need clarification
        </p>
        <p className="mt-1 text-sm leading-6 text-amber-900">
          Answer only what you know. Blank answers will not block saving.
        </p>
      </div>
      {questions.map((question) => (
        <label
          key={question.key}
          className="block rounded-md border border-slate-200 bg-white p-3"
        >
          <span className="flex gap-2 text-sm font-medium leading-6 text-slate-800">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-slate-950 text-xs text-white">
              {questions.indexOf(question) + 1}
            </span>
            <span>{question.question}</span>
          </span>
          <textarea
            value={answers[question.key] ?? ""}
            onChange={(event) => onAnswerChange(question.key, event.target.value)}
            rows={2}
            className="mt-2 w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-2 text-sm leading-6 text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            placeholder="Optional answer"
          />
        </label>
      ))}
    </div>
  );
}
