import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot Password — Clarinote" }] }),
  component: Forgot,
});

function Forgot() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-luxe px-4">
      <div className="glass-card rounded-2xl p-8 max-w-md w-full animate-fade-up">
        <h1 className="font-display text-3xl font-bold text-navy text-center">Reset Password</h1>
        <div className="mx-auto mt-2 h-[2px] w-12 bg-mint rounded-full" />
        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">Email Address</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-navy/20 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mint" />
            </div>
            <button type="submit" className="w-full h-11 rounded-lg bg-navy text-white font-semibold hover:brightness-110 transition">
              Send Reset Link
            </button>
            <p className="text-center text-xs text-muted-foreground">
              <Link to="/" className="text-navy hover:underline">Back to Sign In</Link>
            </p>
          </form>
        ) : (
          <div className="mt-6 text-center">
            <p className="text-sm text-foreground">We sent a password reset link to <span className="font-semibold">{email}</span>. Check your inbox.</p>
            <button onClick={() => navigate({ to: "/reset-password" })}
              className="mt-5 w-full h-11 rounded-lg bg-mint text-navy font-semibold hover:brightness-110 transition">
              Open Reset Link (preview)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
