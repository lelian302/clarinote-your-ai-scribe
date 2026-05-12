import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Mic, FileText, FileSpreadsheet, Clock, Calendar, AlertCircle, ArrowRight, NotebookPen, X } from "lucide-react";
import { toast } from "sonner";
import { AppSidebar } from "@/components/AppSidebar";
import { useProvider, timeBasedGreeting } from "@/lib/provider";
import { useSessions } from "@/lib/sessions-store";
import { useQuickNotes } from "@/lib/quick-notes";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Clarinote" },
      { name: "description", content: "Today's sessions, notes, forms, and pending actions." },
    ],
  }),
  component: Dashboard,
});

function Badge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Completed: "bg-success/15 text-success",
    "Pending Review": "bg-warning/20 text-amber-700",
    Draft: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${map[status] ?? ""}`}>
      {status}
    </span>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const provider = useProvider();
  const greeting = timeBasedGreeting();
  const { sessions } = useSessions();
  const { notes, add: addQuickNote, remove: removeQuickNote } = useQuickNotes();
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickText, setQuickText] = useState("");

  const today = new Date().toLocaleDateString("en-CA", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const stats = useMemo(() => {
    const todayCount = sessions.filter(s => new Date(s.date).toDateString() === new Date().toDateString()).length;
    const completed = sessions.filter(s => s.status === "Completed").length;
    return [
      { label: "Sessions Today", value: String(todayCount), Icon: Mic, tint: "text-mint bg-mint/15", to: "/sessions" as const },
      { label: "Notes Generated", value: String(completed + 4), Icon: FileText, tint: "text-blue-600 bg-blue-100", to: "/notes" as const },
      { label: "Forms Completed", value: String(completed), Icon: FileSpreadsheet, tint: "text-purple-600 bg-purple-100", to: "/forms" as const },
      { label: "Hours Saved", value: "4.6", Icon: Clock, tint: "text-amber-600 bg-amber-100", to: "/dashboard" as const },
    ];
  }, [sessions]);

  const pending = sessions.filter(s => s.status === "Pending Review").slice(0, 3);
  const recent = sessions.slice(0, 6);

  const submitQuick = () => {
    if (!quickText.trim()) return;
    addQuickNote(quickText);
    setQuickText("");
    setQuickOpen(false);
    toast.success("Quick note saved");
  };

  return (
    <div className="min-h-screen flex w-full" style={{ background: "#F8F9FC" }}>
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-4xl font-bold text-navy">{greeting}, {provider.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Welcome back to {provider.clinicName}.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setQuickOpen(true)}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-white border border-border text-navy font-medium hover:bg-muted transition shadow-premium">
              <NotebookPen className="h-4 w-4" /> Quick Note
            </button>
            <p className="text-sm text-muted-foreground">{today}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map(({ label, value, Icon, tint, to }) => (
            <button key={label} onClick={() => navigate({ to })}
              className="text-left relative rounded-xl border border-border bg-card p-6 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 transition duration-200">
              <div className={`absolute top-5 right-5 h-10 w-10 rounded-lg flex items-center justify-center ${tint}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="font-display text-4xl font-bold text-navy leading-none">{value}</div>
              <div className="mt-3 text-sm text-muted-foreground">{label}</div>
            </button>
          ))}
        </div>

        {/* Quick action buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          <Link to="/session" className="inline-flex items-center justify-center gap-2 h-12 rounded-lg bg-mint text-navy font-semibold shadow-premium hover:brightness-110 transition">
            <Plus className="h-4 w-4" /> Begin New Session
          </Link>
          <Link to="/forms" className="inline-flex items-center justify-center gap-2 h-12 rounded-lg bg-navy text-white font-semibold hover:brightness-110 transition">
            <FileSpreadsheet className="h-4 w-4" /> Upload New Form
          </Link>
          <Link to="/client-folders" className="inline-flex items-center justify-center gap-2 h-12 rounded-lg bg-white border border-border text-navy font-semibold hover:bg-muted transition">
            <Plus className="h-4 w-4" /> Add Client Folder
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Today's schedule */}
          <Panel title="Today's Schedule" icon={Calendar}>
            <ul className="space-y-3 text-sm">
              {[
                { time: "10:00 AM", ref: "PT-0431", spec: "Follow-up" },
                { time: "11:30 AM", ref: "PT-0432", spec: "New Patient" },
                { time: "2:15 PM", ref: "PT-0433", spec: "Discharge" },
              ].map((a) => (
                <li key={a.time} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <div className="font-mono text-navy font-semibold">{a.ref}</div>
                    <div className="text-xs text-muted-foreground">{a.spec}</div>
                  </div>
                  <div className="text-xs font-semibold text-navy">{a.time}</div>
                </li>
              ))}
            </ul>
          </Panel>

          {/* Pending Actions */}
          <Panel title="Pending Actions" icon={AlertCircle}>
            {pending.length === 0 ? (
              <p className="text-sm text-muted-foreground">All caught up — nothing pending.</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {pending.map(p => (
                  <li key={p.id} className="flex items-center justify-between gap-2 p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <div>
                      <div className="font-mono text-navy font-semibold">{p.ref}</div>
                      <div className="text-xs text-muted-foreground">Awaiting review</div>
                    </div>
                    <button onClick={() => navigate({ to: "/sessions" })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:underline">
                      Go To <ArrowRight className="h-3 w-3" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          {/* Weekly summary */}
          <Panel title="This Week" icon={Clock}>
            <ul className="space-y-2 text-sm">
              <Stat label="Sessions" value="18" delta="+12%" />
              <Stat label="Time Saved" value="11.4 h" delta="+8%" />
              <Stat label="Forms Completed" value="14" delta="+5%" />
            </ul>
          </Panel>
        </div>

        {/* Quick Notes */}
        {notes.length > 0 && (
          <div className="mb-10">
            <h3 className="font-display text-2xl font-semibold text-navy mb-3">Quick Notes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notes.slice(0, 6).map(n => (
                <div key={n.id} className="p-4 rounded-xl bg-card border border-border shadow-premium relative group">
                  <button onClick={() => { removeQuickNote(n.id); toast("Note removed"); }}
                    className="absolute top-2 right-2 h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 hover:bg-muted flex items-center justify-center transition">
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <p className="text-sm text-foreground pr-6">{n.text}</p>
                  <p className="mt-2 text-[11px] text-muted-foreground">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Sessions */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-2xl font-semibold text-navy">Recent Sessions</h3>
          <Link to="/sessions" className="text-sm text-navy hover:underline">View all</Link>
        </div>

        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="text-left font-medium px-6 py-4">Date</th>
                  <th className="text-left font-medium px-6 py-4">Patient Reference</th>
                  <th className="text-left font-medium px-6 py-4">Specialty</th>
                  <th className="text-left font-medium px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r, i) => (
                  <tr key={r.id}
                    onClick={() => navigate({ to: "/note" })}
                    className={`cursor-pointer ${i % 2 ? "bg-background" : "bg-card"} hover:bg-mint/10 transition border-t border-border`}>
                    <td className="px-6 py-4 text-foreground">
                      {new Date(r.date).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" })}
                    </td>
                    <td className="px-6 py-4 font-mono text-navy">
                      {r.ref}
                      {r.edited && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">EDITED</span>}
                    </td>
                    <td className="px-6 py-4 text-foreground">{r.specialty}</td>
                    <td className="px-6 py-4"><Badge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {quickOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 animate-fade-up" onClick={() => setQuickOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h3 className="font-display text-2xl font-bold text-navy">Quick Note</h3>
            <p className="text-xs text-muted-foreground mt-1">Type a fast note — phone call, reminder, admin task.</p>
            <textarea autoFocus value={quickText} onChange={(e) => setQuickText(e.target.value)} rows={4}
              className="mt-4 w-full p-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setQuickOpen(false)} className="h-10 px-5 rounded-md text-sm hover:bg-muted">Cancel</button>
              <button onClick={submitQuick} className="h-10 px-5 rounded-md bg-navy text-white text-sm font-semibold hover:brightness-110">Save Note</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Panel({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-premium">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-4 w-4 text-mint" />
        <h4 className="font-semibold text-navy">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function Stat({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <li className="flex items-center justify-between p-2 rounded-lg">
      <span className="text-muted-foreground">{label}</span>
      <span>
        <span className="font-display font-bold text-navy">{value}</span>
        <span className="ml-2 text-[11px] text-success font-semibold">{delta}</span>
      </span>
    </li>
  );
}
