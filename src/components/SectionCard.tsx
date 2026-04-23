interface SectionCardProps {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export function SectionCard({
  title,
  eyebrow,
  children,
  action,
}: SectionCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft-card">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          {eyebrow ? (
            <p className="text-xs font-medium uppercase tracking-wide text-teal-700">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-1 text-lg font-semibold text-slate-950">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
