import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { setProvider } from "@/lib/provider";

function deriveName(email: string): string {
  const local = email.split("@")[0] || "";
  if (!local) return "Provider";
  const parts = local.split(/[._-]+/).filter(Boolean);
  const pretty = parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
  return pretty.toLowerCase().startsWith("dr") ? pretty : `Dr. ${pretty}`;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign In — Clarinote" },
      { name: "description", content: "PHIPA-compliant AI clinical documentation for Canadian healthcare providers." },
    ],
  }),
  component: Login,
});

const DEMO = { email: "demo@clarinote.ca", password: "demo123", code: "CLINIC001" };

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setProvider({
      name: deriveName(email || DEMO.email),
      email: email || DEMO.email,
    });
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 1200);
  };

  const usePreview = () => {
    setEmail(DEMO.email); setPassword(DEMO.password); setCode(DEMO.code);
    setProvider({ name: "Dr. Demo", email: DEMO.email, clinicName: "Demo Clinic", specialty: "Physiotherapy" });
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4 py-12 relative overflow-hidden">
      <div className="w-full max-w-md animate-fade-up">
        <div className="glass-card rounded-2xl p-10 border border-white/15">
          <div className="text-center">
            <h1 className="font-display text-5xl font-bold text-navy tracking-tight">Clarinote</h1>
            <div className="mx-auto mt-3 h-[2px] w-14 bg-mint rounded-full" />
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6 mb-7 tracking-wide">
            AI Clinical Documentation for Canadian Healthcare
          </p>

          <form onSubmit={submit} className="space-y-4">
            <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="dr.smith@clinic.ca" />
            <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
            <Field label="Clinic Access Code" type="text" value={code} onChange={setCode} placeholder="CLINIC001" />

            <label className="flex items-center gap-2 text-xs text-foreground select-none">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-mint" />
              Remember me for 30 days
            </label>

            <button type="submit" className="btn-shine w-full h-12 mt-2 rounded-lg bg-mint text-navy font-semibold text-base shadow-premium hover:brightness-110 transition">
              Sign In
            </button>

            <button type="button" onClick={usePreview}
              className="w-full h-11 rounded-lg border border-navy/20 text-navy bg-white font-medium text-sm hover:bg-navy/5 transition">
              Preview App
            </button>

            <div className="flex justify-between text-xs pt-1">
              <Link to="/forgot-password" className="text-navy hover:underline">Forgot Password?</Link>
              <Link to="/signup" className="text-navy font-medium hover:underline">Sign Up</Link>
            </div>
          </form>

          <p className="mt-7 text-center text-[11px] text-muted-foreground tracking-wide">
            PHIPA Compliant · Canadian Servers · 256-Bit Encrypted
          </p>
        </div>
      </div>

      <p className="absolute bottom-4 left-0 right-0 text-center text-[11px] text-white/60 tracking-wider">
        Clarinote · Trusted by Canadian Healthcare Providers
      </p>

      {loading && <LoadingScreen />}
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-navy-luxe flex flex-col items-center justify-center animate-fade-out">
      <h1 className="font-display text-6xl font-bold text-white tracking-tight animate-fade-up">Clarinote</h1>
      <div className="mx-auto mt-3 h-[2px] w-16 bg-mint rounded-full" />
      <div className="dot-pulse mt-6"><span /><span /><span /></div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder }: {
  label: string; type: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full h-11 px-4 rounded-lg border border-navy/20 bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-mint focus:border-mint transition" />
    </div>
  );
}
