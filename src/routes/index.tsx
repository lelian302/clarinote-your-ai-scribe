import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign In — Clarinote" },
      { name: "description", content: "PHIPA-compliant AI clinical documentation for Canadian healthcare providers." },
    ],
  }),
  component: Login,
});

const DEMO = {
  email: "demo@clarinote.ca",
  password: "demo123",
  code: "CLINIC001",
};

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 1500);
  };

  const usePreview = () => {
    setEmail(DEMO.email);
    setPassword(DEMO.password);
    setCode(DEMO.code);
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4 py-12 relative overflow-hidden">
      <div className="w-full max-w-md animate-fade-up">
        <div className="glass-card rounded-2xl p-10">
          <div className="text-center">
            <h1
              className="text-4xl font-bold text-navy tracking-tight"
              style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}
            >
              Clarinote
            </h1>
          </div>
          <div className="my-5 h-px bg-border" />
          <p className="text-center text-xs text-muted-foreground mb-7 tracking-wide">
            AI Clinical Documentation for Canadian Healthcare
          </p>

          <form onSubmit={submit} className="space-y-4">
            <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="dr.smith@clinic.ca" />
            <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
            <Field label="Clinic Access Code" type="text" value={code} onChange={setCode} placeholder="CLINIC001" />

            <button
              type="submit"
              className="btn-shine w-full h-12 mt-2 rounded-md bg-navy text-navy-foreground font-semibold text-base hover:opacity-95 transition"
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={usePreview}
              className="w-full h-11 rounded-md border border-navy/30 text-navy bg-transparent font-medium text-sm hover:bg-navy/5 transition"
            >
              Preview App
            </button>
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
      <h1
        className="text-5xl font-bold text-white tracking-tight animate-fade-up"
        style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}
      >
        Clarinote
      </h1>
      <div className="dot-pulse mt-6">
        <span /><span /><span />
      </div>
    </div>
  );
}

function Field({
  label, type, value, onChange, placeholder,
}: { label: string; type: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-11 px-4 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-navy focus:border-navy transition"
      />
    </div>
  );
}
