import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clarinote — AI Clinical Scribe for Canadian Healthcare" },
      { name: "description", content: "PHIPA-compliant AI clinical scribe that auto-generates clinical notes from voice for Canadian healthcare providers." },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-navy tracking-tight">Clarinote</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Your AI Clinical Scribe. Built for Canadian Healthcare.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/dashboard" });
          }}
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-4 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-navy"
              placeholder="dr.smith@clinic.ca"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-navy"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 rounded-md bg-navy text-navy-foreground font-semibold text-base hover:opacity-90 transition"
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Secure. Private. PHIPA Compliant.
        </p>
      </div>
    </div>
  );
}
