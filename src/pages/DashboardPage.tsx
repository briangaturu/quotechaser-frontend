export function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-navy">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">Welcome to your QuoteChaser workspace.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {["Total quotations", "Pending quotations", "Overdue follow-ups", "Potential revenue"].map((label) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-navy">—</p>
          </div>
        ))}
      </div>
    </div>
  );
}
