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

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-background bg-grid-soft px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] border border-border p-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-navy tracking-tight" style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}>
              Clarinote
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              AI Clinical Documentation for Canadian Healthcare.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/dashboard" });
            }}
            className="space-y-4"
          >
            <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="dr.smith@clinic.ca" />
            <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
            <Field label="Clinic Access Code" type="text" value={code} onChange={setCode} placeholder="e.g. CLN-4827" />

            <button
              type="submit"
              className="w-full h-12 mt-2 rounded-md bg-navy text-navy-foreground font-semibold text-base hover:opacity-90 transition"
            >
              Sign In
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          PHIPA Compliant. Canadian Servers. Bank Level Security.
        </p>
      </div>
    </div>
  );
}

function Field({
  label, type, value, onChange, placeholder,
}: { label: string; type: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-11 px-4 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-navy"
      />
    </div>
  );
}
