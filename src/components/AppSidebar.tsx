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
      <aside className="hidden sm:flex w-56 lg:w-64 shrink-0 flex-col bg-navy text-white min-h-screen sticky top-0">
        <div className="px-6 pt-7 pb-6">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white flex items-baseline">
            Clarinote
            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-mint" />
          </h1>
          <p className="mt-1.5 text-[11px] font-medium text-mint tracking-wide uppercase">
            Physio Plus Clinic
          </p>
        </div>
        <nav className="flex-1 px-3 py-2 space-y-1">
          {items.map((it) => {
            const active =
              path === it.url ||
              (it.url === "/notes" && path.startsWith("/note") && !path.startsWith("/notes")) ||
              (it.url === "/sessions" && (path.startsWith("/record") || path.startsWith("/session")));
            return (
              <Link
                key={it.url}
                to={it.url}
                className={`relative flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-white/10 text-white before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:bg-mint before:rounded-r-full"
                    : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <it.icon className={`h-4 w-4 ${active ? "text-mint" : ""}`} />
                {it.title}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 pt-3 pb-5 mt-2 border-t border-white/10 mx-3">
          <button
            onClick={() => setConfirm(true)}
            className="w-full flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-md text-sm font-medium text-white/70 hover:bg-white/[0.06] hover:text-white transition duration-200"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {confirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fade-up">
          <div className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-sm p-7 text-center">
            <h2 className="font-display text-3xl font-bold text-navy">
              Clarinote
            </h2>
            <div className="mx-auto mt-2 h-[2px] w-10 bg-mint rounded-full" />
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
