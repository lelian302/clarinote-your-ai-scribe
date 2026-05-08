import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, Mic, FileText, FileSpreadsheet, PenLine, Settings, LogOut } from "lucide-react";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Sessions", url: "/sessions", icon: Mic },
  { title: "Notes", url: "/notes", icon: FileText },
  { title: "Forms", url: "/forms", icon: FileSpreadsheet },
  { title: "Signatures", url: "/signatures", icon: PenLine },
  { title: "Settings", url: "/settings", icon: Settings },
] as const;

export function AppSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col bg-navy text-navy-foreground min-h-screen">
      <div className="px-6 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
          Clarinote
        </h1>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((it) => {
          const active =
            path === it.url ||
            (it.url === "/notes" && path.startsWith("/note")) ||
            (it.url === "/sessions" && (path.startsWith("/record") || path.startsWith("/session")));
          return (
            <Link
              key={it.url}
              to={it.url as string}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition ${
                active ? "bg-white/10" : "hover:bg-white/5 text-white/80"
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
          onClick={() => navigate({ to: "/" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-white/80 hover:bg-white/5 transition"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
