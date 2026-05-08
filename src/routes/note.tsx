import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Save } from "lucide-react";

export const Route = createFileRoute("/note")({
  head: () => ({
    meta: [
      { title: "Generated Clinical Note — Clarinote" },
      { name: "description", content: "Review, edit, and approve the AI-generated SOAP clinical note." },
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
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <header className="mb-8 pb-6 border-b border-border">
          <h1 className="text-3xl font-bold text-navy">Generated Clinical Note</h1>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="font-mono">SX-20260508-003</span>
            <span>May 8, 2026</span>
          </div>
        </header>

        <div className="space-y-6">
          {(Object.keys(sections) as (keyof typeof sections)[]).map((label) => (
            <section key={label}>
              <h2 className="text-lg font-semibold text-navy mb-2">{label}</h2>
              <textarea
                value={sections[label]}
                onChange={(e) => setSections((s) => ({ ...s, [label]: e.target.value }))}
                rows={4}
                className="w-full rounded-md border border-border bg-card p-4 text-sm text-foreground leading-relaxed focus:outline-none focus:ring-2 focus:ring-navy resize-y"
              />
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            onClick={() => navigate({ to: "/dashboard" })}
            className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-success text-success-foreground font-semibold hover:opacity-90 transition flex-1 min-w-40 justify-center"
          >
            <Check className="h-4 w-4" /> Approve Note
          </button>
          <button
            onClick={onCopy}
            className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition justify-center"
          >
            <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy to Clipboard"}
          </button>
          <button
            onClick={() => navigate({ to: "/dashboard" })}
            className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition justify-center"
          >
            <Save className="h-4 w-4" /> Save as Draft
          </button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground text-center">
          Always review AI generated content before approving. You are responsible for the accuracy of all clinical notes.
        </p>
      </div>
    </div>
  );
}
