interface LogFiltersProps {
  selectedDate: string;
  selectedProject: string;
  dates: string[];
  projects: string[];
  onDateChange: (date: string) => void;
  onProjectChange: (project: string) => void;
}

export function LogFilters({
  selectedDate,
  selectedProject,
  dates,
  projects,
  onDateChange,
  onProjectChange,
}: LogFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="space-y-1">
        <span className="text-sm font-medium text-slate-700">Date</span>
        <select
          value={selectedDate}
          onChange={(event) => onDateChange(event.target.value)}
          className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        >
          <option value="all">All dates</option>
          {dates.map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>
      </label>

      <label className="space-y-1">
        <span className="text-sm font-medium text-slate-700">Project</span>
        <select
          value={selectedProject}
          onChange={(event) => onProjectChange(event.target.value)}
          className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        >
          <option value="all">All projects</option>
          {projects.map((project) => (
            <option key={project} value={project}>
              {project}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
