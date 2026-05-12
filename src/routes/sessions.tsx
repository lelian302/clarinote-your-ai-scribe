import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Plus, Pencil, Save, X, Download } from "lucide-react";
import { toast } from "sonner";
import { AppSidebar } from "@/components/AppSidebar";
import { useSessions, type SessionRecord } from "@/lib/sessions-store";

export const Route = createFileRoute("/sessions")({
  head: () => ({ meta: [{ title: "Sessions — Clarinote" }] }),
  component: SessionsList,
});

const FILTERS = ["Today", "This Week", "This Month", "All Time", "Pending Review", "Completed"] as const;
type Filter = typeof FILTERS[number];

function inFilter(s: SessionRecord, f: Filter): boolean {
  const d = new Date(s.date);
  const now = new Date();
  const day = 86400000;
  switch (f) {
    case "Today": return d.toDateString() === now.toDateString();
    case "This Week": return now.getTime() - d.getTime() < 7 * day;
    case "This Month": return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    case "All Time": return true;
    case "Pending Review": return s.status === "Pending Review";
    case "Completed": return s.status === "Completed";
  }
}

function SessionsList() {
  const navigate = useNavigate();
  const { sessions, update } = useSessions();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("All Time");
  const [editing, setEditing] = useState<SessionRecord | null>(null);

  const filtered = useMemo(() => sessions
    .filter(s => inFilter(s, filter))
    .filter(s => {
      const t = q.toLowerCase();
      return !t || s.ref.toLowerCase().includes(t) || s.specialty.toLowerCase().includes(t) || s.status.toLowerCase().includes(t);
    }), [sessions, q, filter]);

  return (
    <div className="min-h-screen flex w-full" style={{ background: "#F8F9FC" }}>
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-4xl font-bold text-navy">Sessions</h2>
            <p className="mt-2 text-sm text-muted-foreground">Every session is fully editable, even after approval.</p>
          </div>
          <Link to="/session" className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-mint text-navy font-semibold shadow-premium hover:brightness-110 transition">
            <Plus className="h-4 w-4" /> Begin New Session
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-5">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by reference, specialty, status…"
              className="w-full h-11 pl-9 pr-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint text-sm" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`h-9 px-3 rounded-full text-xs font-medium transition border ${filter === f ? "bg-navy text-white border-navy" : "bg-card text-navy border-border hover:border-mint"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-premium">
          <table className="w-full text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="text-left font-medium px-6 py-4">Date</th>
                <th className="text-left font-medium px-6 py-4">Reference</th>
                <th className="text-left font-medium px-6 py-4">Specialty</th>
                <th className="text-left font-medium px-6 py-4">Status</th>
                <th className="text-right font-medium px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-10 text-center text-muted-foreground">No sessions match.</td></tr>
              )}
              {filtered.map((s, i) => (
                <tr key={s.id}
                  onClick={() => navigate({ to: "/note" })}
                  className={`cursor-pointer ${i % 2 ? "bg-background" : "bg-card"} hover:bg-mint/10 transition border-t border-border`}>
                  <td className="px-6 py-4">{new Date(s.date).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" })}</td>
                  <td className="px-6 py-4 font-mono text-navy">
                    {s.ref}
                    {s.edited && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">EDITED</span>}
                  </td>
                  <td className="px-6 py-4">{s.specialty}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      s.status === "Completed" ? "bg-success/15 text-success"
                      : s.status === "Pending Review" ? "bg-warning/20 text-amber-700"
                      : "bg-muted text-muted-foreground"
                    }`}>{s.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={(e) => { e.stopPropagation(); setEditing(s); }}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-muted text-foreground text-xs font-medium hover:bg-muted/70">
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {editing && (
        <EditDrawer session={editing} onClose={() => setEditing(null)}
          onSave={(changes, note) => { update(editing.id, changes, note); toast.success("Session updated"); setEditing(null); }} />
      )}
    </div>
  );
}

function EditDrawer({ session, onClose, onSave }: {
  session: SessionRecord;
  onClose: () => void;
  onSave: (changes: Partial<SessionRecord>, note: string) => void;
}) {
  const [ref, setRef] = useState(session.ref);
  const [specialty, setSpecialty] = useState(session.specialty);
  const [status, setStatus] = useState(session.status);
  const [date, setDate] = useState(session.date.slice(0, 10));
  const [note, setNote] = useState(session.note ?? { Subjective: "", Objective: "", Assessment: "", Plan: "" });

  const exportPdf = (kind: string) => {
    const blob = new Blob([`Clarinote — ${kind}\nSession: ${session.ref}\nDate: ${date}`], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${session.ref}-${kind}.pdf`; a.click();
    URL.revokeObjectURL(url);
    toast.success(`${kind} downloaded`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex" onClick={onClose}>
      <aside onClick={(e) => e.stopPropagation()}
        className="ml-auto h-full w-full max-w-2xl bg-card shadow-2xl animate-slide-in-right overflow-y-auto">
        <div className="px-6 py-5 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy">Edit Session</h3>
            <p className="text-xs text-muted-foreground">All fields are editable — even after approval.</p>
          </div>
          <button onClick={onClose} className="h-9 w-9 rounded-md hover:bg-muted flex items-center justify-center"><X className="h-4 w-4" /></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Patient Reference" v={ref} on={setRef} />
            <Field label="Specialty" v={specialty} on={setSpecialty} />
            <Field label="Date" type="date" v={date} on={setDate} />
            <div>
              <label className="block text-xs font-medium mb-1.5">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as any)}
                className="w-full h-11 px-3 rounded-lg border border-border bg-card text-sm">
                <option>Pending Review</option><option>Completed</option><option>Draft</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {(["Subjective", "Objective", "Assessment", "Plan"] as const).map(k => (
              <div key={k}>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">{k}</label>
                <textarea value={note[k]} onChange={(e) => setNote(n => ({ ...n, [k]: e.target.value }))} rows={3}
                  placeholder={`Edit the ${k.toLowerCase()} section…`}
                  className="w-full p-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button onClick={() => exportPdf("Note")} className="h-10 rounded-md border border-border text-xs font-medium hover:bg-muted inline-flex items-center justify-center gap-1.5"><Download className="h-3 w-3" /> Note PDF</button>
            <button onClick={() => exportPdf("Form")} className="h-10 rounded-md border border-border text-xs font-medium hover:bg-muted inline-flex items-center justify-center gap-1.5"><Download className="h-3 w-3" /> Form PDF</button>
            <button onClick={() => exportPdf("Both")} className="h-10 rounded-md border border-border text-xs font-medium hover:bg-muted inline-flex items-center justify-center gap-1.5"><Download className="h-3 w-3" /> Both PDF</button>
            <button onClick={() => window.print()} className="h-10 rounded-md border border-border text-xs font-medium hover:bg-muted">Print</button>
          </div>

          {session.editHistory.length > 0 && (
            <div className="pt-3 border-t border-border">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Edit History</h4>
              <ul className="space-y-1.5 text-xs">
                {session.editHistory.map((h, i) => (
                  <li key={i} className="flex justify-between text-muted-foreground">
                    <span>{h.what}</span>
                    <span>{new Date(h.at).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-card border-t border-border p-4 flex justify-end gap-2">
          <button onClick={onClose} className="h-11 px-5 rounded-md text-sm hover:bg-muted">Cancel</button>
          <button onClick={() => onSave({ ref, specialty, status, date: new Date(date).toISOString(), note }, "Edited fields and note")}
            className="h-11 px-6 rounded-md bg-navy text-white font-semibold text-sm hover:brightness-110 inline-flex items-center gap-2">
            <Save className="h-4 w-4" /> Save Changes
          </button>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, v, on, type = "text" }: { label: string; v: string; on: (s: string) => void; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1.5">{label}</label>
      <input type={type} value={v} onChange={(e) => on(e.target.value)}
        className="w-full h-11 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
    </div>
  );
}
