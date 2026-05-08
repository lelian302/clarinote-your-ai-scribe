import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — Clarinote" }] }),
  component: SettingsPage,
});

const sections = [
  { id: "clinic", label: "Clinic Profile" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
  { id: "subscription", label: "Subscription" },
  { id: "privacy", label: "Privacy and Data" },
];

function SettingsPage() {
  const [active, setActive] = useState("clinic");
  const scrollTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <h2 className="text-3xl font-bold text-navy mb-8">Settings</h2>
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          <nav className="lg:sticky lg:top-8 self-start space-y-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition ${
                  active === s.id ? "bg-navy text-navy-foreground" : "text-foreground hover:bg-muted"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
          <div className="space-y-12">
            <Section id="clinic" title="Clinic Profile">
              <Input label="Clinic Name" value="Physio Plus Clinic" />
              <Input label="Address" value="123 King St, Toronto ON" />
              <Input label="Phone" value="(416) 555-0199" />
            </Section>
            <Section id="security" title="Security">
              <Input label="Email" value="dr.smith@physioplus.ca" />
              <Input label="Change Password" placeholder="••••••••" />
              <Toggle label="Two-Factor Authentication" defaultOn />
            </Section>
            <Section id="notifications" title="Notifications">
              <Toggle label="Email me when notes are ready" defaultOn />
              <Toggle label="Daily summary email" />
              <Toggle label="Weekly clinic report" defaultOn />
            </Section>
            <Section id="subscription" title="Subscription">
              <div className="rounded-xl bg-navy text-navy-foreground p-6">
                <div className="text-xs uppercase tracking-wider text-mint">Current Plan</div>
                <div className="mt-2 text-2xl font-bold">Clinic Pro</div>
                <div className="text-sm text-white/80 mt-1">$149 / month · Up to 10 providers</div>
                <button className="mt-4 h-10 px-5 rounded-md bg-white text-navy font-medium text-sm hover:opacity-95">
                  Manage Subscription
                </button>
              </div>
            </Section>
            <Section id="privacy" title="Privacy and Data">
              <Toggle label="Allow anonymized usage analytics" />
              <Toggle label="Store session audio for 30 days" defaultOn />
              <button className="mt-4 h-10 px-5 rounded-md bg-danger text-danger-foreground font-medium text-sm hover:opacity-90">
                Delete Account
              </button>
            </Section>
          </div>
        </div>
      </main>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <h3 className="text-xl font-bold text-navy">{title}</h3>
      <div className="mt-2 mb-6 h-px bg-border" />
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Input({ label, value, placeholder }: { label: string; value?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        defaultValue={value}
        placeholder={placeholder}
        className="w-full h-11 px-4 rounded-md border border-border bg-card focus:outline-none focus:ring-2 focus:ring-navy text-sm"
      />
    </div>
  );
}

function Toggle({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-foreground">{label}</span>
      <button
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 rounded-full transition ${on ? "bg-navy" : "bg-muted"}`}
        aria-pressed={on}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            on ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}
