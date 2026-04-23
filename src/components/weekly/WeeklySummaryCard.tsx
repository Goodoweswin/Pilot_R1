import type { WeeklyReview } from "@/lib/weeklyReview";

interface WeeklySummaryCardProps {
  review: WeeklyReview;
}

const sections: {
  key: keyof Pick<
    WeeklyReview,
    | "completedWork"
    | "keyResults"
    | "issues"
    | "decisions"
    | "nextActions"
    | "followUpItems"
  >;
  label: string;
}[] = [
  { key: "completedWork", label: "Completed work" },
  { key: "keyResults", label: "Key results" },
  { key: "issues", label: "Issues / anomalies" },
  { key: "decisions", label: "Decisions" },
  { key: "nextActions", label: "Next actions" },
  { key: "followUpItems", label: "Follow-up items" },
];

export function WeeklySummaryCard({ review }: WeeklySummaryCardProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-md bg-slate-950 p-4 text-white">
        <p className="text-xs font-medium uppercase tracking-wide text-teal-200">
          {review.weekLabel}
        </p>
        <h2 className="mt-2 text-xl font-semibold">Weekly research review</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Logs in range: {review.logCount}
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-300">
          Projects: {review.projects.join(", ") || "No project logs yet"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <section
            key={section.key}
            className="rounded-lg border border-slate-200 bg-white p-4"
          >
            <h3 className="text-sm font-semibold text-slate-950">
              {section.label}
            </h3>
            {review[section.key].length > 0 ? (
              <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
                {review[section.key].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-500">No entries yet.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
