import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Plus, X, FileText, PenLine, Mic } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/client-folders")({
  head: () => ({
    meta: [
      { title: "Client Folders — Clarinote" },
      { name: "description", content: "Browse client folders and patient histories." },
    ],
  }),
  component: ClientFolders,
});

type Specialty = "Physio" | "Dental" | "Chiro";
type Client = {
  ref: string; initials: string; sessions: number; lastVisit: string; specialty: Specialty;
};

const specialtyTag: Record<Specialty, string> = {
  Physio: "bg-success/15 text-success",
  Dental: "bg-blue-100 text-blue-700",
  Chiro: "bg-purple-100 text-purple-700",
};

const clients: Client[] = [
  { ref: "PT-0421", initials: "JD", sessions: 12, lastVisit: "May 8, 2026", specialty: "Physio" },
  { ref: "PT-0422", initials: "MS", sessions: 6, lastVisit: "May 8, 2026", specialty: "Chiro" },
  { ref: "PT-0423", initials: "AR", sessions: 3, lastVisit: "May 8, 2026", specialty: "Dental" },
  { ref: "PT-0418", initials: "LK", sessions: 9, lastVisit: "May 7, 2026", specialty: "Physio" },
  { ref: "PT-0419", initials: "NB", sessions: 4, lastVisit: "May 7, 2026", specialty: "Chiro" },
  { ref: "PT-0410", initials: "SP", sessions: 18, lastVisit: "May 4, 2026", specialty: "Physio" },
];

function ClientFolders() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Client | null>(null);

  const filtered = clients.filter((c) =>
    c.ref.toLowerCase().includes(query.toLowerCase()) ||
    c.initials.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-4xl font-bold text-navy">Client Folders</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search reference or initials"
                className="h-11 w-64 pl-9 pr-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint text-sm"
              />
            </div>
            <button className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-mint text-navy font-semibold shadow-premium hover:brightness-110 transition duration-200">
              <Plus className="h-4 w-4" /> New Client Folder
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <button
              key={c.ref}
              onClick={() => setOpen(c)}
              className="text-left bg-card border border-border rounded-xl p-6 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 transition duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full avatar-gradient text-white flex items-center justify-center font-display font-semibold text-lg shadow-md">
                  {c.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-lg font-bold text-navy">{c.ref}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.sessions} sessions</div>
                  <div className="text-xs text-muted-foreground">Last visit: {c.lastVisit}</div>
                </div>
              </div>
              <span className={`inline-flex mt-5 px-3 py-1 rounded-full text-xs font-medium ${specialtyTag[c.specialty]}`}>
                {c.specialty}
              </span>
            </button>
          ))}
        </div>
      </main>

      {open && <ClientPanel client={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function ClientPanel({ client, onClose }: { client: Client; onClose: () => void }) {
  const items = [
    { type: "session", icon: Mic, title: "Recorded Session", date: "May 8, 2026", desc: "Follow-up — lower back pain" },
    { type: "note", icon: FileText, title: "Clinical Note Approved", date: "May 8, 2026", desc: "SOAP note — completed" },
    { type: "form", icon: FileText, title: "Encounter Form Filled", date: "May 8, 2026", desc: "Physio Initial Assessment" },
    { type: "sig", icon: PenLine, title: "Provider Signature", date: "May 8, 2026", desc: "Signed by Dr. Smith" },
    { type: "session", icon: Mic, title: "Recorded Session", date: "May 1, 2026", desc: "Initial assessment" },
  ];
  return (
    <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 h-full w-full max-w-md bg-card shadow-2xl animate-slide-in-right flex flex-col"
      >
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
          <button onClick={onClose} className="h-9 w-9 rounded-md hover:bg-muted flex items-center justify-center">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Patient History</h3>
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
      </aside>
    </div>
  );
}
