export type ActiveView = "today" | "logs" | "weekly";

interface TopNavProps {
  activeView: ActiveView;
  onChange: (view: ActiveView) => void;
}

const navItems: { label: string; value: ActiveView }[] = [
  { label: "Today", value: "today" },
  { label: "Logs", value: "logs" },
  { label: "Weekly Review", value: "weekly" },
];

export function TopNav({ activeView, onChange }: TopNavProps) {
  return (
    <nav
      aria-label="Primary"
      className="grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-sm"
    >
      {navItems.map((item) => {
        const isActive = activeView === item.value;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={`rounded-md px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
