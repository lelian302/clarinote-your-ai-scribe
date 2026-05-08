import { createFileRoute, Link } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Clarinote" },
      { name: "description", content: "Your sessions, generated notes, and time saved at a glance." },
    ],
  }),
  component: Dashboard,
});

const stats = [
  { label: "Sessions Today", value: "8" },
  { label: "Notes Generated", value: "8" },
  { label: "Time Saved", value: "64 min" },
];

const rows = [
  { date: "May 8, 2026", ref: "SX-20260508-001", specialty: "Physiotherapy", status: "Approved" },
  { date: "May 8, 2026", ref: "SX-20260508-002", specialty: "Chiropractic", status: "Approved" },
  { date: "May 8, 2026", ref: "SX-20260508-003", specialty: "Dentistry", status: "Pending" },
  { date: "May 7, 2026", ref: "SX-20260507-014", specialty: "Physiotherapy", status: "Approved" },
  { date: "May 7, 2026", ref: "SX-20260507-013", specialty: "Chiropractic", status: "Pending" },
];

function Dashboard() {
  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-navy">Welcome back, Dr. Smith.</h2>
            <p className="mt-1 text-sm text-muted-foreground">Here's a snapshot of your day.</p>
          </div>
          <Link
            to="/record"
            className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-navy text-navy-foreground font-semibold hover:opacity-90 transition"
          >
            Start New Session
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-6">
              <div className="text-sm text-muted-foreground">{s.label}</div>
              <div className="mt-2 text-3xl font-bold text-navy">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-semibold text-navy">Recent Notes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Date</th>
                  <th className="text-left font-medium px-6 py-3">Session Reference</th>
                  <th className="text-left font-medium px-6 py-3">Specialty</th>
                  <th className="text-left font-medium px-6 py-3">Status</th>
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
                    <td className="px-6 py-4">
                      {r.status === "Approved" ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-success/15 text-success text-xs font-medium">
                          Approved
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-warning/20 text-warning-foreground text-xs font-medium">
                          Pending Review
                        </span>
                      )}
                    </td>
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
