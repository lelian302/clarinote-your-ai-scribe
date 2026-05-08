import { createFileRoute, Link } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Clarinote" },
      { name: "description", content: "Your clinic's sessions, notes, forms, and time saved." },
    ],
  }),
  component: Dashboard,
});

const stats = [
  { label: "Sessions Today", value: "8" },
  { label: "Notes Generated", value: "8" },
  { label: "Forms Completed", value: "6" },
  { label: "Time Saved", value: "64 min" },
];

const rows = [
  { date: "May 8, 2026", ref: "PT-0421", specialty: "Physiotherapy", note: "Completed", form: "Completed" },
  { date: "May 8, 2026", ref: "PT-0422", specialty: "Chiropractic", note: "Completed", form: "Completed" },
  { date: "May 8, 2026", ref: "PT-0423", specialty: "Dentistry", note: "In Progress", form: "In Progress" },
  { date: "May 7, 2026", ref: "PT-0418", specialty: "Physiotherapy", note: "Completed", form: "Completed" },
  { date: "May 7, 2026", ref: "PT-0419", specialty: "Chiropractic", note: "Completed", form: "In Progress" },
];

function Badge({ status }: { status: string }) {
  const isDone = status === "Completed";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
        isDone ? "bg-success/15 text-success" : "bg-warning/20 text-warning-foreground"
      }`}
    >
      {status}
    </span>
  );
}

function Dashboard() {
  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Clinic</p>
            <h2 className="mt-1 text-3xl font-bold text-navy">Maple Health Clinic</h2>
            <p className="mt-1 text-sm text-muted-foreground">Welcome back, Dr. Smith.</p>
          </div>
          <Link
            to="/session"
            className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-navy text-navy-foreground font-semibold hover:opacity-90 transition shadow-sm"
          >
            Begin New Session
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-6">
              <div className="text-sm text-muted-foreground">{s.label}</div>
              <div className="mt-2 text-3xl font-bold text-navy">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-semibold text-navy">Recent Sessions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Date</th>
                  <th className="text-left font-medium px-6 py-3">Patient Reference</th>
                  <th className="text-left font-medium px-6 py-3">Specialty</th>
                  <th className="text-left font-medium px-6 py-3">Note Status</th>
                  <th className="text-left font-medium px-6 py-3">Form Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-6 py-4 text-foreground">{r.date}</td>
                    <td className="px-6 py-4 font-mono text-foreground">
                      <Link to="/note" className="hover:underline">{r.ref}</Link>
                    </td>
                    <td className="px-6 py-4 text-foreground">{r.specialty}</td>
                    <td className="px-6 py-4"><Badge status={r.note} /></td>
                    <td className="px-6 py-4"><Badge status={r.form} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
