import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { setProvider } from "@/lib/provider";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign Up — Clarinote" }] }),
  component: SignUp,
});

const SPECIALTIES = ["Physiotherapy", "Chiropractic", "Dental", "Optometry", "Naturopathy", "Psychology", "Other"];

function strength(p: string): { label: "Weak" | "Fair" | "Strong"; color: string; pct: number } {
  let score = 0;
  if (p.length >= 8) score++;
  if (/[A-Z]/.test(p)) score++;
  if (/\d/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  if (score <= 1) return { label: "Weak", color: "bg-red-500", pct: 33 };
  if (score === 2 || score === 3) return { label: "Fair", color: "bg-amber-500", pct: 66 };
  return { label: "Strong", color: "bg-success", pct: 100 };
}

function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "", clinicName: "", specialty: SPECIALTIES[0],
    email: "", password: "", confirm: "", clinicCode: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const s = useMemo(() => strength(form.password), [form.password]);
  const valid =
    form.fullName.trim() && form.clinicName.trim() && form.email.includes("@") &&
    form.password.length >= 8 && /[A-Z]/.test(form.password) &&
    /\d/.test(form.password) && /[^A-Za-z0-9]/.test(form.password) &&
    form.password === form.confirm && form.clinicCode.trim();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    setProvider({ name: form.fullName, email: form.email, clinicName: form.clinicName, specialty: form.specialty });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4">
        <div className="glass-card rounded-2xl p-10 max-w-md w-full text-center animate-fade-up">
          <h1 className="font-display text-3xl font-bold text-navy">Check your email</h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-mint rounded-full" />
          <p className="mt-5 text-sm text-foreground">
            We sent a confirmation link to <span className="font-semibold">{form.email}</span> to activate your account.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            For this preview, your account is auto-confirmed.
          </p>
          <button onClick={() => navigate({ to: "/" })}
            className="mt-6 w-full h-11 rounded-lg bg-navy text-white font-semibold hover:brightness-110 transition">
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4 py-10">
      <div className="glass-card rounded-2xl p-8 max-w-lg w-full animate-fade-up">
        <h1 className="font-display text-3xl font-bold text-navy text-center">Create Account</h1>
        <div className="mx-auto mt-2 h-[2px] w-12 bg-mint rounded-full" />
        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <F label="Full Name" v={form.fullName} on={set("fullName")} />
          <F label="Clinic Name" v={form.clinicName} on={set("clinicName")} />
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium mb-1.5">Specialty</label>
            <select value={form.specialty} onChange={(e) => set("specialty")(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-navy/20 bg-white text-sm">
              {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2"><F label="Email" type="email" v={form.email} on={set("email")} /></div>
          <F label="Password" type="password" v={form.password} on={set("password")} />
          <F label="Confirm Password" type="password" v={form.confirm} on={set("confirm")} />
          <div className="sm:col-span-2 -mt-1">
            {form.password && (
              <>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full ${s.color} transition-all`} style={{ width: `${s.pct}%` }} />
                </div>
                <p className="text-[11px] mt-1 text-muted-foreground">
                  Strength: <span className="font-semibold text-foreground">{s.label}</span>
                  {" "}— min 8 chars, 1 uppercase, 1 number, 1 symbol.
                </p>
              </>
            )}
          </div>
          <div className="sm:col-span-2"><F label="Clinic Access Code (create your own)" v={form.clinicCode} on={set("clinicCode")} /></div>
          <button type="submit" disabled={!valid}
            className="sm:col-span-2 mt-2 h-11 rounded-lg bg-mint text-navy font-semibold hover:brightness-110 transition disabled:opacity-40">
            Sign Up
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          Already have an account? <Link to="/" className="text-navy font-medium hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

function F({ label, type = "text", v, on }: { label: string; type?: string; v: string; on: (s: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1.5">{label}</label>
      <input type={type} value={v} onChange={(e) => on(e.target.value)}
        className="w-full h-11 px-4 rounded-lg border border-navy/20 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
    </div>
  );
}
