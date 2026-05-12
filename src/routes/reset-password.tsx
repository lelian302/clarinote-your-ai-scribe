import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Reset Password — Clarinote" }] }),
  component: Reset,
});

function strength(p: string) {
  let s = 0;
  if (p.length >= 8) s++; if (/[A-Z]/.test(p)) s++; if (/\d/.test(p)) s++; if (/[^A-Za-z0-9]/.test(p)) s++;
  if (s <= 1) return { label: "Weak", color: "bg-red-500", pct: 33 };
  if (s <= 3) return { label: "Fair", color: "bg-amber-500", pct: 66 };
  return { label: "Strong", color: "bg-success", pct: 100 };
}

function Reset() {
  const navigate = useNavigate();
  const [pw, setPw] = useState(""); const [c, setC] = useState(""); const [done, setDone] = useState(false);
  const s = useMemo(() => strength(pw), [pw]);
  const valid = pw.length >= 8 && /[A-Z]/.test(pw) && /\d/.test(pw) && /[^A-Za-z0-9]/.test(pw) && pw === c;

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4">
        <div className="glass-card rounded-2xl p-8 max-w-md w-full text-center animate-fade-up">
          <h1 className="font-display text-2xl font-bold text-navy">Password updated successfully</h1>
          <p className="mt-3 text-sm text-foreground">Please sign in with your new password.</p>
          <button onClick={() => navigate({ to: "/" })}
            className="mt-5 w-full h-11 rounded-lg bg-navy text-white font-semibold hover:brightness-110 transition">
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4">
      <form onSubmit={(e) => { e.preventDefault(); if (valid) setDone(true); }}
        className="glass-card rounded-2xl p-8 max-w-md w-full animate-fade-up space-y-4">
        <h1 className="font-display text-3xl font-bold text-navy text-center">New Password</h1>
        <div>
          <label className="block text-xs font-medium mb-1.5">New Password</label>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)}
            className="w-full h-11 px-4 rounded-lg border border-navy/20 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
          {pw && (
            <>
              <div className="h-1.5 mt-2 rounded-full bg-muted overflow-hidden">
                <div className={`h-full ${s.color}`} style={{ width: `${s.pct}%` }} />
              </div>
              <p className="text-[11px] mt-1 text-muted-foreground">Strength: <span className="font-semibold">{s.label}</span></p>
            </>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5">Confirm New Password</label>
          <input type="password" value={c} onChange={(e) => setC(e.target.value)}
            className="w-full h-11 px-4 rounded-lg border border-navy/20 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
        </div>
        <button type="submit" disabled={!valid}
          className="w-full h-11 rounded-lg bg-mint text-navy font-semibold hover:brightness-110 disabled:opacity-40">
          Update Password
        </button>
      </form>
    </div>
  );
}
