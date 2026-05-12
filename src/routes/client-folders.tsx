import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Plus, X, FileText, PenLine, Mic, Flag, Notebook } from "lucide-react";
import { toast } from "sonner";
import { AppSidebar } from "@/components/AppSidebar";
import { useProvider } from "@/lib/provider";

export const Route = createFileRoute("/client-folders")({
  head: () => ({
    meta: [
      { title: "Client Folders — Clarinote" },
      { name: "description", content: "Browse client folders, treatment progress, and patient histories." },
    ],
  }),
  component: ClientFolders,
});

type Specialty = "Physio" | "Dental" | "Chiro";
type FlagKind = "none" | "follow-up" | "high-priority" | "discharged";
type Client = {
  ref: string; initials: string; sessions: number; goal: number;
  lastVisit: string; specialty: Specialty; flag: FlagKind;
  lastSummary: string;
};

const specialtyTag: Record<Specialty, string> = {
  Physio: "bg-success/15 text-success",
  Dental: "bg-blue-100 text-blue-700",
  Chiro: "bg-purple-100 text-purple-700",
};

const flagStyle: Record<FlagKind, string> = {
  "none": "",
  "follow-up": "bg-amber-100 text-amber-700 border-amber-200",
  "high-priority": "bg-red-100 text-red-700 border-red-200",
  "discharged": "bg-muted text-muted-foreground border-border",
};

const flagLabel: Record<FlagKind, string> = {
  "none": "No Flag",
  "follow-up": "Needs Follow Up",
  "high-priority": "High Priority",
  "discharged": "Discharged",
};

const initialClients: Client[] = [
  { ref: "PT-0421", initials: "JD", sessions: 12, goal: 16, lastVisit: "May 8, 2026", specialty: "Physio", flag: "high-priority",
    lastSummary: "Lower back pain improving — 4/10. Continued manual therapy and core program." },
  { ref: "PT-0422", initials: "MS", sessions: 6, goal: 10, lastVisit: "May 8, 2026", specialty: "Chiro", flag: "follow-up",
    lastSummary: "Cervical spine adjustment, ROM improved 15°. Schedule follow-up in 1 week." },
  { ref: "PT-0423", initials: "AR", sessions: 3, goal: 6, lastVisit: "May 8, 2026", specialty: "Dental", flag: "none",
    lastSummary: "Routine cleaning, no caries found. Next visit in 6 months." },
  { ref: "PT-0418", initials: "LK", sessions: 9, goal: 12, lastVisit: "May 7, 2026", specialty: "Physio", flag: "none",
    lastSummary: "Knee strengthening progressing well. Patient meeting goals." },
  { ref: "PT-0419", initials: "NB", sessions: 4, goal: 8, lastVisit: "May 7, 2026", specialty: "Chiro", flag: "follow-up",
    lastSummary: "Mid-back tension reduced. Continue weekly treatment." },
  { ref: "PT-0410", initials: "SP", sessions: 18, goal: 18, lastVisit: "May 4, 2026", specialty: "Physio", flag: "discharged",
    lastSummary: "Full recovery achieved. Discharged with home exercise plan." },
];

function ClientFolders() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Client | null>(null);
  const [clients, setClients] = useState<Client[]>(initialClients);

  const filtered = clients
    .filter((c) => c.ref.toLowerCase().includes(query.toLowerCase()) || c.initials.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const order: Record<FlagKind, number> = { "high-priority": 0, "follow-up": 1, "none": 2, "discharged": 3 };
      return order[a.flag] - order[b.flag];
    });

  const updateFlag = (ref: string, flag: FlagKind) => {
    setClients(cs => cs.map(c => c.ref === ref ? { ...c, flag } : c));
    toast.success(`Flag set to ${flagLabel[flag]}`);
  };

  return (
    <div className="min-h-screen flex w-full" style={{ background: "#F8F9FC" }}>
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-4xl font-bold text-navy">Client Folders</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reference or initials"
                className="h-11 w-64 pl-9 pr-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint text-sm" />
            </div>
            <button onClick={() => toast("New client folder — coming soon")}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-mint text-navy font-semibold shadow-premium hover:brightness-110 transition">
              <Plus className="h-4 w-4" /> New Client Folder
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => {
            const pct = Math.min(100, Math.round((c.sessions / c.goal) * 100));
            return (
              <button key={c.ref} onClick={() => setOpen(c)}
                className="text-left bg-card border border-border rounded-xl p-6 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 transition duration-200">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full avatar-gradient text-white flex items-center justify-center font-display font-semibold text-lg shadow-md">
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-lg font-bold text-navy">{c.ref}</div>
                    <div className="text-xs text-muted-foreground mt-1">{c.sessions} of {c.goal} sessions</div>
                    <div className="text-xs text-muted-foreground">Last visit: {c.lastVisit}</div>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-mint" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1">{pct}% toward treatment goal</div>
                </div>
                <p className="mt-3 text-xs text-foreground italic line-clamp-2">"{c.lastSummary}"</p>
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${specialtyTag[c.specialty]}`}>{c.specialty}</span>
                  {c.flag !== "none" && (
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${flagStyle[c.flag]}`}>
                      <Flag className="h-3 w-3" /> {flagLabel[c.flag]}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {open && <ClientPanel client={open} onClose={() => setOpen(null)} onSetFlag={(f) => { updateFlag(open.ref, f); setOpen({ ...open, flag: f }); }} />}
    </div>
  );
}

function ClientPanel({ client, onClose, onSetFlag }: { client: Client; onClose: () => void; onSetFlag: (f: FlagKind) => void }) {
  const provider = useProvider();
  const NOTES_KEY = `clarinote.client-notes.${client.ref}`;
  const [providerNote, setProviderNote] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem(NOTES_KEY) ?? "" : ""
  );
  const saveNote = () => {
    localStorage.setItem(NOTES_KEY, providerNote);
    toast.success("Provider note saved");
  };

  const items = [
    { type: "session", icon: Mic, title: "Recorded Session", date: "May 8, 2026", desc: "Follow-up — lower back pain" },
    { type: "note", icon: FileText, title: "Clinical Note Approved", date: "May 8, 2026", desc: "SOAP note — completed" },
    { type: "form", icon: FileText, title: "Encounter Form Filled", date: "May 8, 2026", desc: "Initial Assessment" },
    { type: "sig", icon: PenLine, title: "Provider Signature", date: "May 8, 2026", desc: `Signed by ${provider.name}` },
    { type: "session", icon: Mic, title: "Recorded Session", date: "May 1, 2026", desc: "Initial assessment" },
  ];

  const pct = Math.min(100, Math.round((client.sessions / client.goal) * 100));

  return (
    <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose}>
      <aside onClick={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 h-full w-full max-w-md bg-card shadow-2xl animate-slide-in-right flex flex-col">
        <div className="px-6 py-5 border-b border-border flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full avatar-gradient text-white flex items-center justify-center font-display font-semibold">
              {client.initials}
            </div>
            <div>
              <div className="font-semibold text-navy">{client.ref}</div>
              <div className="text-xs text-muted-foreground">{client.sessions} sessions · {client.specialty}</div>
            </div>
          </div>
          <button onClick={onClose} className="h-9 w-9 rounded-md hover:bg-muted flex items-center justify-center"><X className="h-4 w-4" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Last visit summary */}
          <div className="p-4 rounded-xl bg-mint/10 border border-mint/30">
            <div className="text-[10px] font-bold uppercase tracking-wider text-mint mb-1">Last Visit Summary</div>
            <p className="text-sm text-navy italic">"{client.lastSummary}"</p>
          </div>

          {/* Treatment progress */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Treatment Progress</h3>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-mint transition-all" style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">{client.sessions} of {client.goal} sessions ({pct}%)</p>
          </div>

          {/* Flags */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Status Flag</h3>
            <div className="flex flex-wrap gap-2">
              {(["none", "follow-up", "high-priority", "discharged"] as FlagKind[]).map(f => (
                <button key={f} onClick={() => onSetFlag(f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${client.flag === f
                    ? "bg-navy text-white border-navy" : "bg-card border-border hover:border-mint"}`}>
                  {flagLabel[f]}
                </button>
              ))}
            </div>
          </div>

          {/* Provider notes */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Notebook className="h-3.5 w-3.5 text-muted-foreground" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Provider Notes (Private)</h3>
            </div>
            <textarea value={providerNote} onChange={(e) => setProviderNote(e.target.value)} rows={3}
              placeholder="Personal observations — never appear on official forms…"
              className="w-full p-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
            <button onClick={saveNote} className="mt-2 h-9 px-4 rounded-md bg-navy text-white text-xs font-semibold hover:brightness-110">Save Notes</button>
          </div>

          {/* History */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Patient History</h3>
            <ol className="relative border-l border-border ml-3 space-y-6">
              {items.map((it, i) => (
                <li key={i} className="ml-5">
                  <div className="absolute -left-[14px] mt-1 h-7 w-7 rounded-full bg-navy text-white flex items-center justify-center">
                    <it.icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="text-sm font-semibold text-navy">{it.title}</div>
                  <div className="text-xs text-muted-foreground">{it.date}</div>
                  <div className="text-sm text-foreground mt-1">{it.desc}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </aside>
    </div>
  );
}
