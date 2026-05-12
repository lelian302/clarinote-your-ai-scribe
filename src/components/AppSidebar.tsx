import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard, Mic, FolderOpen, FileText, FileSpreadsheet, PenLine,
  Settings, LogOut, HelpCircle, X,
} from "lucide-react";
import { useProvider, clearProvider } from "@/lib/provider";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, isNew: false },
  { title: "Sessions", url: "/sessions", icon: Mic, isNew: true },
  { title: "Client Folders", url: "/client-folders", icon: FolderOpen, isNew: false },
  { title: "Notes", url: "/notes", icon: FileText, isNew: false },
  { title: "Forms", url: "/forms", icon: FileSpreadsheet, isNew: true },
  { title: "Signatures", url: "/signatures", icon: PenLine, isNew: false },
  { title: "Settings", url: "/settings", icon: Settings, isNew: false },
] as const;

export function AppSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const provider = useProvider();
  const [confirm, setConfirm] = useState(false);
  const [help, setHelp] = useState(false);

  return (
    <>
      <aside className="hidden sm:flex w-56 lg:w-64 shrink-0 flex-col bg-navy text-white min-h-screen sticky top-0">
        <div className="px-6 pt-7 pb-6">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white flex items-baseline">
            Clarinote<span className="ml-1 h-1.5 w-1.5 rounded-full bg-mint" />
          </h1>
          <p className="mt-1.5 text-[11px] font-medium text-mint tracking-wide uppercase truncate">
            {provider.clinicName}
          </p>
        </div>
        <nav className="flex-1 px-3 py-2 space-y-1">
          {items.map((it) => {
            const active =
              path === it.url ||
              (it.url === "/notes" && path.startsWith("/note") && !path.startsWith("/notes")) ||
              (it.url === "/sessions" && (path.startsWith("/record") || path.startsWith("/session")));
            return (
              <Link key={it.url} to={it.url}
                className={`relative flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-white/10 text-white before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:bg-mint before:rounded-r-full"
                    : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                }`}>
                <it.icon className={`h-4 w-4 ${active ? "text-mint" : ""}`} />
                <span className="flex-1">{it.title}</span>
                {it.isNew && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-mint text-navy">NEW</span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 pt-3 pb-5 mt-2 border-t border-white/10 mx-3 space-y-1">
          <button onClick={() => setHelp(true)}
            className="w-full flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-md text-sm font-medium text-white/70 hover:bg-white/[0.06] hover:text-white transition">
            <HelpCircle className="h-4 w-4" /> Help
          </button>
          <button onClick={() => setConfirm(true)}
            className="w-full flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-md text-sm font-medium text-white/70 hover:bg-white/[0.06] hover:text-white transition">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {confirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fade-up">
          <div className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-sm p-7 text-center">
            <h2 className="font-display text-3xl font-bold text-navy">Clarinote</h2>
            <div className="mx-auto mt-2 h-[2px] w-10 bg-mint rounded-full" />
            <p className="mt-4 text-sm text-foreground">You are about to logout of Clarinote. Are you sure?</p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setConfirm(false)}
                className="flex-1 h-11 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition">Cancel</button>
              <button onClick={() => { setConfirm(false); clearProvider(); navigate({ to: "/" }); }}
                className="flex-1 h-11 rounded-md bg-navy text-navy-foreground font-medium hover:opacity-90 transition">Logout</button>
            </div>
          </div>
        </div>
      )}

      {help && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4 animate-fade-up" onClick={() => setHelp(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-card rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-bold text-navy">Help & Shortcuts</h3>
              <button onClick={() => setHelp(false)} className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 text-sm">
              <Faq q="How do I start a session?" a="Click Begin New Session on the dashboard or press R anywhere in the app." />
              <Faq q="How do I upload a form?" a="Go to Forms in the sidebar and click Upload New Form. Name it and it'll appear in your saved forms." />
              <Faq q="How do I add a team member?" a="Open Settings → Team and click Invite Provider. Send the invite by email." />
              <div className="pt-4 border-t border-border">
                <h4 className="font-semibold text-navy mb-2">Keyboard Shortcuts</h4>
                <ul className="space-y-1.5 text-xs">
                  <li><kbd className="px-2 py-0.5 rounded bg-muted font-mono">R</kbd> Start a new recording</li>
                  <li><kbd className="px-2 py-0.5 rounded bg-muted font-mono">S</kbd> Save draft</li>
                  <li><kbd className="px-2 py-0.5 rounded bg-muted font-mono">A</kbd> Approve session</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div>
      <p className="font-semibold text-navy">{q}</p>
      <p className="text-muted-foreground text-xs mt-0.5">{a}</p>
    </div>
  );
}
