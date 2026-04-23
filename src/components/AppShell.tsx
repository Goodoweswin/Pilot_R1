"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AuthPanel } from "@/components/auth/authPanel";
import { LogsView } from "@/components/logs/LogsView";
import { TodayView } from "@/components/today/TodayView";
import { TopNav, type ActiveView } from "@/components/TopNav";
import { WeeklyReviewView } from "@/components/weekly/WeeklyReviewView";
import { useAuthSession } from "@/hooks/useAuthSession";
import { listDailyLogs } from "@/lib/firebase/dailyLogs";
import { formatFirebaseError } from "@/lib/firebase/errorMessage";
import type { DailyLog } from "@/types/dailyLog";

export function AppShell() {
  const [activeView, setActiveView] = useState<ActiveView>("today");
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [logsLoading, setLogsLoading] = useState<boolean>(false);
  const [logsError, setLogsError] = useState<string>("");
  const { user, loading, error, signIn, signOutUser } = useAuthSession();

  useEffect(() => {
    if (!user) {
      setLogs([]);
      setLogsError("");
      return;
    }

    let cancelled = false;
    setLogsLoading(true);
    setLogsError("");

    void listDailyLogs(user.uid)
      .then((nextLogs) => {
        if (cancelled) {
          return;
        }
        setLogs(nextLogs);
      })
      .catch((fetchError: unknown) => {
        if (cancelled) {
          return;
        }
        setLogsError(formatFirebaseError(fetchError, "Failed to load logs."));
      })
      .finally(() => {
        if (!cancelled) {
          setLogsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const hasLogs = useMemo(() => logs.length > 0, [logs]);

  function handleLogSaved(savedLog: DailyLog) {
    setLogs((currentLogs) => {
      const deduped = currentLogs.filter((existingLog) => existingLog.id !== savedLog.id);
      return [savedLog, ...deduped].sort((left, right) => {
        const byDate = right.date.localeCompare(left.date);
        if (byDate !== 0) {
          return byDate;
        }
        return right.updatedAt.localeCompare(left.updatedAt);
      });
    });
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src="/pilotos-logo.png"
            alt="PilotOS"
            width={44}
            height={44}
            className="rounded-lg border border-slate-200 bg-white"
            priority
          />
          <div>
            <p className="text-sm font-medium text-teal-700">PilotOS R1</p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
              Research Daily Log
            </h1>
          </div>
        </div>
        {user ? (
          <button
            type="button"
            onClick={() => {
              void signOutUser();
            }}
            className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
          >
            Sign out
          </button>
        ) : null}
      </header>

      {!user ? (
        <AuthPanel loading={loading} error={error} onSignIn={signIn} />
      ) : (
        <>
          <TopNav activeView={activeView} onChange={setActiveView} />

          {logsLoading ? (
            <p className="rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-600">
              Loading logs...
            </p>
          ) : null}
          {logsError ? (
            <p className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {logsError}
            </p>
          ) : null}
          {!logsLoading && !logsError && !hasLogs ? (
            <p className="rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-600">
              No saved logs yet. Capture today&apos;s update to create your first entry.
            </p>
          ) : null}

          {activeView === "today" ? (
            <TodayView userId={user.uid} logs={logs} onSaveLog={handleLogSaved} />
          ) : null}
          {activeView === "logs" ? <LogsView logs={logs} /> : null}
          {activeView === "weekly" ? <WeeklyReviewView logs={logs} /> : null}
        </>
      )}
    </main>
  );
}
