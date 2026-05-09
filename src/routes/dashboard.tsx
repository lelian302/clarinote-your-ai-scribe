import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Mic, FileText, FileSpreadsheet, Clock } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { useProvider, timeBasedGreeting } from "@/lib/provider";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Clarinote" },
      { name: "description", content: "Today's sessions, notes, and forms at Physio Plus Clinic." },
    ],
  }),
  component: Dashboard,
});

const stats = [
  { label: "Sessions Today", value: "8", Icon: Mic, tint: "text-mint bg-mint/15" },
  { label: "Notes Generated", value: "12", Icon: FileText, tint: "text-blue-600 bg-blue-100" },
  { label: "Forms Completed", value: "9", Icon: FileSpreadsheet, tint: "text-purple-600 bg-purple-100" },
  { label: "Hours Saved", value: "4.6", Icon: Clock, tint: "text-amber-600 bg-amber-100" },
];

const rows = [
  { date: "May 8, 2026", ref: "PT-0421", specialty: "Physiotherapy", note: "Completed", form: "Completed" },
  { date: "May 8, 2026", ref: "PT-0422", specialty: "Chiropractic", note: "Completed", form: "Completed" },
  { date: "May 8, 2026", ref: "PT-0423", specialty: "Dentistry", note: "In Progress", form: "Pending" },
  { date: "May 8, 2026", ref: "PT-0424", specialty: "Physiotherapy", note: "Completed", form: "Completed" },
  { date: "May 7, 2026", ref: "PT-0418", specialty: "Physiotherapy", note: "Completed", form: "Completed" },
  { date: "May 7, 2026", ref: "PT-0419", specialty: "Chiropractic", note: "Completed", form: "Pending" },
];

function Badge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Completed: "bg-success/15 text-success",
    "In Progress": "bg-warning/20 text-amber-700",
    Pending: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${map[status] ?? ""}`}>
      {status}
    </span>
  );
}

function Dashboard() {
  const provider = useProvider();
  const greeting = timeBasedGreeting();
  const today = new Date().toLocaleDateString("en-CA", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-4xl font-bold text-navy">{greeting}, {provider.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Welcome back to Physio Plus Clinic.</p>
          </div>
          <p className="text-sm text-muted-foreground">{today}</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map(({ label, value, Icon, tint }) => (
            <div
              key={label}
              className="relative rounded-xl border border-border bg-card p-6 shadow-premium hover:shadow-premium-hover transition duration-200"
            >
              <div className={`absolute top-5 right-5 h-10 w-10 rounded-lg flex items-center justify-center ${tint}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="font-display text-4xl font-bold text-navy leading-none">{value}</div>
              <div className="mt-3 text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-2xl font-semibold text-navy">Recent Sessions</h3>
          <Link
            to="/session"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-mint text-navy font-semibold shadow-premium hover:brightness-110 transition duration-200"
          >
            <Plus className="h-4 w-4" /> Begin New Session
          </Link>
        </div>

        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="text-left font-medium px-6 py-4">Date</th>
                  <th className="text-left font-medium px-6 py-4">Patient Reference</th>
                  <th className="text-left font-medium px-6 py-4">Specialty</th>
                  <th className="text-left font-medium px-6 py-4">Note Status</th>
                  <th className="text-left font-medium px-6 py-4">Form Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className={`${i % 2 ? "bg-background" : "bg-card"} hover:bg-mint/10 transition border-t border-border`}>
                    <td className="px-6 py-4 text-foreground">{r.date}</td>
                    <td className="px-6 py-4 font-mono text-navy">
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
