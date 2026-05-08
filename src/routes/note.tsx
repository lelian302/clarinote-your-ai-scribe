import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Save } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { FormPreview } from "@/components/FormPreview";

export const Route = createFileRoute("/note")({
  head: () => ({
    meta: [
      { title: "Review Note — Clarinote" },
      { name: "description", content: "Review the AI-generated SOAP note alongside the auto-filled clinic form." },
    ],
  }),
  component: NoteReview,
});

const initial = {
  Subjective:
    "Patient reports persistent lower back pain rated 6/10, worsening over the past two weeks. Pain radiates intermittently to the right gluteal region. Denies numbness or tingling.",
  Objective:
    "Lumbar flexion limited to 60°. Tenderness on palpation over right L4–L5 paraspinals. Negative straight leg raise bilaterally. Gait within normal limits.",
  Assessment:
    "Mechanical lower back pain with myofascial involvement, likely secondary to prolonged sitting and reduced core engagement. No red flags identified.",
  Plan:
    "Continue manual therapy 2x/week for 3 weeks. Prescribe core stabilization program. Patient education on posture and ergonomics. Reassess in 4 weeks.",
};

function NoteReview() {
  const navigate = useNavigate();
  const [sections, setSections] = useState(initial);
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    const text = (Object.keys(sections) as (keyof typeof sections)[])
      .map((k) => `${k}\n${sections[k]}`)
      .join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-6 md:px-8 py-5 border-b border-border bg-card">
          <h1 className="text-2xl font-bold text-navy">Review & Sign</h1>
          <p className="text-sm text-muted-foreground">PT-0423 · May 8, 2026</p>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-0">
          {/* Left: SOAP note */}
          <div className="overflow-y-auto p-6 md:p-8 border-r border-border">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Clinical Note
            </h2>
            <div className="space-y-5">
              {(Object.keys(sections) as (keyof typeof sections)[]).map((label) => (
                <section key={label}>
                  <h3 className="text-base font-semibold text-navy mb-2">{label}</h3>
                  <textarea
                    value={sections[label]}
                    onChange={(e) => setSections((s) => ({ ...s, [label]: e.target.value }))}
                    rows={4}
                    className="w-full rounded-md border border-border bg-card p-3 text-sm text-foreground leading-relaxed focus:outline-none focus:ring-2 focus:ring-navy resize-y"
                  />
                </section>
              ))}
            </div>
          </div>

          {/* Right: Form auto-filling */}
          <div className="overflow-y-auto p-6 md:p-8 bg-muted/30">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Auto-Filling Form
            </h2>
            <FormPreview filled />
          </div>
        </div>

        <div className="px-6 md:px-8 py-4 border-t border-border bg-card">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate({ to: "/dashboard" })}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-success text-success-foreground font-semibold hover:opacity-90 transition"
            >
              <Check className="h-4 w-4" /> Approve and Submit
            </button>
            <button
              onClick={onCopy}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition"
            >
              <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy Note"}
            </button>
            <button
              onClick={() => navigate({ to: "/dashboard" })}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition"
            >
              <Save className="h-4 w-4" /> Save Draft
            </button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Always review AI generated content before approving. You are responsible for accuracy of all clinical notes.
          </p>
        </div>
      </main>
    </div>
  );
}
