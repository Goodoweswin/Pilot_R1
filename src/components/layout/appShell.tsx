"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface AppShellProps {
  title: string;
  children: ReactNode;
  onSignOut?: () => Promise<void>;
}

const NAV_ITEMS = [
  { href: "/", label: "Capture" },
  { href: "/logs", label: "Logs" },
  { href: "/review", label: "Weekly" }
];

export function AppShell({ title, children, onSignOut }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pb-8 pt-4 text-ink">
      <header className="mb-4 rounded-md border border-ink/10 bg-panel/95 p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          {onSignOut ? (
            <button
              type="button"
              onClick={() => {
                void onSignOut();
              }}
              className="rounded-md border border-ink/15 bg-white px-3 py-1 text-sm font-medium text-ink transition hover:border-ink/30"
            >
              Sign out
            </button>
          ) : null}
        </div>
        <nav className="mt-4 grid grid-cols-3 gap-2">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md border px-3 py-2 text-center text-sm font-semibold transition ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-ink/10 bg-white text-ink hover:border-ink/30"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
