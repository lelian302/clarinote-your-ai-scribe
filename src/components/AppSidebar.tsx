import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard, Mic, FolderOpen, FileText, FileSpreadsheet, PenLine, Settings, LogOut,
} from "lucide-react";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Sessions", url: "/sessions", icon: Mic },
  { title: "Client Folders", url: "/client-folders", icon: FolderOpen },
  { title: "Notes", url: "/notes", icon: FileText },
  { title: "Forms", url: "/forms", icon: FileSpreadsheet },
  { title: "Signatures", url: "/signatures", icon: PenLine },
  { title: "Settings", url: "/settings", icon: Settings },
] as const;

export function AppSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);

  return (
    <>
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-navy text-navy-foreground min-h-screen sticky top-0">
        <div className="px-6 pt-6 pb-5 border-b border-white/10">
          <h1 className="text-2xl font-bold tracking-tight text-white" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
            Clarinote
          </h1>
          <p className="mt-1 text-xs font-medium text-mint">Physio Plus Clinic</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {items.map((it) => {
            const active =
              path === it.url ||
              (it.url === "/notes" && path.startsWith("/note") && !path.startsWith("/notes")) ||
              (it.url === "/sessions" && (path.startsWith("/record") || path.startsWith("/session")));
            return (
              <Link
                key={it.url}
                to={it.url}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition ${
                  active
                    ? "bg-white/10 text-white before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-white before:rounded-full"
                    : "hover:bg-white/5 text-white/75 hover:text-white"
                }`}
              >
                <it.icon className="h-4 w-4" />
                {it.title}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setConfirm(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-red-300 hover:bg-red-500/10 transition"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {confirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fade-up">
          <div className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-sm p-7 text-center">
            <h2 className="text-2xl font-bold text-navy" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
              Clarinote
            </h2>
            <p className="mt-4 text-sm text-foreground">
              You are about to logout of Clarinote. Are you sure?
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirm(false)}
                className="flex-1 h-11 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => { setConfirm(false); navigate({ to: "/" }); }}
                className="flex-1 h-11 rounded-md bg-navy text-navy-foreground font-medium hover:opacity-90 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
