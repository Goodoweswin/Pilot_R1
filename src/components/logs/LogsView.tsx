"use client";

import { useEffect, useMemo, useState } from "react";
import { SectionCard } from "@/components/SectionCard";
import { LogDetail } from "@/components/logs/LogDetail";
import { LogFilters } from "@/components/logs/LogFilters";
import { LogList } from "@/components/logs/LogList";
import type { DailyLog } from "@/types/dailyLog";

interface LogsViewProps {
  logs: DailyLog[];
}

const unique = (items: string[]): string[] => Array.from(new Set(items));

export function LogsView({ logs }: LogsViewProps) {
  const sortedLogs = useMemo(
    () => [...logs].sort((a, b) => b.date.localeCompare(a.date)),
    [logs],
  );
  const [selectedDate, setSelectedDate] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<string>("all");
  const [selectedLogId, setSelectedLogId] = useState<string>(
    sortedLogs[0]?.id ?? "",
  );

  const dates = useMemo(() => unique(sortedLogs.map((log) => log.date)), [sortedLogs]);
  const projects = useMemo(
    () => unique(sortedLogs.map((log) => log.project)),
    [sortedLogs],
  );

  const filteredLogs = useMemo(
    () =>
      sortedLogs.filter((log) => {
        const matchesDate = selectedDate === "all" || log.date === selectedDate;
        const matchesProject =
          selectedProject === "all" || log.project === selectedProject;
        return matchesDate && matchesProject;
      }),
    [selectedDate, selectedProject, sortedLogs],
  );

  useEffect(() => {
    if (!filteredLogs.some((log) => log.id === selectedLogId)) {
      setSelectedLogId(filteredLogs[0]?.id ?? "");
    }
  }, [filteredLogs, selectedLogId]);

  const selectedLog =
    filteredLogs.find((log) => log.id === selectedLogId) ?? filteredLogs[0] ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <SectionCard title="Logs" eyebrow="Date / project">
        <div className="space-y-4">
          <LogFilters
            selectedDate={selectedDate}
            selectedProject={selectedProject}
            dates={dates}
            projects={projects}
            onDateChange={setSelectedDate}
            onProjectChange={setSelectedProject}
          />
          <LogList
            logs={filteredLogs}
            selectedLogId={selectedLog?.id ?? ""}
            onSelectLog={setSelectedLogId}
          />
        </div>
      </SectionCard>

      <SectionCard title="Log detail" eyebrow="Structured entry">
        <LogDetail log={selectedLog} />
      </SectionCard>
    </div>
  );
}
