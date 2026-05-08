import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import { Upload, FileText, Check, ChevronRight, PenLine, Eraser } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { CalmSession } from "@/components/CalmSession";
import { FormPreview } from "@/components/FormPreview";

export const Route = createFileRoute("/session")({
  head: () => ({
    meta: [
      { title: "New Session — Clarinote" },
      { name: "description", content: "Three-step session flow: select form, record session, review and sign." },
    ],
  }),
  component: SessionFlow,
});

const steps = ["Select Form", "Record Session", "Review and Sign"];

function SessionFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [patientRef, setPatientRef] = useState("");
  const [selectedForm, setSelectedForm] = useState<string>("");

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-6 md:px-10 py-6 border-b border-border bg-card">
          <h1 className="text-2xl font-bold text-navy mb-4">New Session</h1>
          <Stepper current={step} />
        </header>

        <div className="flex-1 overflow-y-auto">
          {step === 0 && (
            <Step1
              patientRef={patientRef}
              setPatientRef={setPatientRef}
              selectedForm={selectedForm}
              setSelectedForm={setSelectedForm}
              onNext={() => setStep(1)}
            />
          )}
          {step === 1 && (
            <div className="flex items-center justify-center px-4 py-10">
              <CalmSession
                patientRef={patientRef}
                onPatientRefChange={setPatientRef}
                onEnd={() => setStep(2)}
              />
            </div>
          )}
          {step === 2 && <Step3 onFinalize={() => navigate({ to: "/dashboard" })} />}
        </div>
      </main>
    </div>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-3">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center gap-3 flex-1">
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                done
                  ? "bg-success text-success-foreground"
                  : active
                    ? "bg-navy text-navy-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={`text-sm font-medium ${
                active ? "text-navy" : done ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Step {i + 1}: {label}
            </span>
            {i < steps.length - 1 && <div className="flex-1 h-px bg-border" />}
          </div>
        );
      })}
    </div>
  );
}

const existingForms = [
  "Physiotherapy Initial Assessment",
  "Chiropractic SOAP Form",
  "Dental Encounter Form",
  "Massage Therapy Note",
];

function Step1({
  patientRef, setPatientRef, selectedForm, setSelectedForm, onNext,
}: {
  patientRef: string; setPatientRef: (v: string) => void;
  selectedForm: string; setSelectedForm: (v: string) => void;
  onNext: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <label className="block text-sm font-medium text-foreground mb-2">Patient Reference</label>
        <input
          value={patientRef}
          onChange={(e) => setPatientRef(e.target.value)}
          placeholder="e.g. JD-0421 or initials"
          className="w-full h-11 px-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-navy"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Initials or reference only — no full patient names are ever stored.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="h-4 w-4 text-navy" />
            <h3 className="font-semibold text-navy">Select Existing Form</h3>
          </div>
          <select
            value={selectedForm}
            onChange={(e) => setSelectedForm(e.target.value)}
            className="w-full h-11 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-navy"
          >
            <option value="">— Choose a form —</option>
            {existingForms.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Upload className="h-4 w-4 text-navy" />
            <h3 className="font-semibold text-navy">Upload New Form</h3>
          </div>
          <button
            onClick={() => setSelectedForm("Uploaded Form (custom.pdf)")}
            className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-md border border-dashed border-border hover:border-navy hover:bg-muted/40 transition text-sm text-muted-foreground"
          >
            <Upload className="h-4 w-4" /> Upload PDF
          </button>
        </div>
      </div>

      {selectedForm && (
        <div className="mb-8 p-4 rounded-xl border border-border bg-card flex items-center gap-4">
          <div className="h-16 w-12 rounded bg-muted border border-border flex items-center justify-center">
            <FileText className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-foreground">{selectedForm}</div>
            <div className="text-xs text-muted-foreground">Ready to auto-fill from your session.</div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
            <Check className="h-3.5 w-3.5" /> Selected
          </span>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={onNext}
          disabled={!selectedForm || !patientRef}
          className="inline-flex items-center gap-2 h-12 px-8 rounded-md bg-navy text-navy-foreground font-semibold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

const initial = {
  Subjective: "Patient reports persistent lower back pain rated 6/10, worsening over the past two weeks.",
  Objective: "Lumbar flexion limited to 60°. Tenderness over right L4–L5 paraspinals. Negative SLR bilaterally.",
  Assessment: "Mechanical lower back pain with myofascial involvement.",
  Plan: "Manual therapy 2x/week for 3 weeks. Core stabilization program. Reassess in 4 weeks.",
};

function Step3({ onFinalize }: { onFinalize: () => void }) {
  const [sections, setSections] = useState(initial);
  const [showSig, setShowSig] = useState(false);
  const [signed, setSigned] = useState(false);

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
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
                  rows={3}
                  className="w-full rounded-md border border-border bg-card p-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-navy resize-y"
                />
              </section>
            ))}
          </div>
        </div>
        <div className="overflow-y-auto p-6 md:p-8 bg-muted/30">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            Auto-Filled Form
          </h2>
          <FormPreview filled />
          {signed && (
            <div className="mt-6 bg-card border border-success/40 rounded-xl p-4">
              <div className="text-xs font-medium uppercase tracking-wider text-success mb-1">Signature</div>
              <div className="font-[cursive] text-2xl text-navy">Dr. A. Smith</div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 md:px-8 py-4 border-t border-border bg-card flex flex-wrap gap-3 items-center">
        <button
          onClick={() => setShowSig(true)}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition border border-border"
        >
          <PenLine className="h-4 w-4" /> {signed ? "Edit Signature" : "Add Signature"}
        </button>
        <button
          onClick={onFinalize}
          disabled={!signed}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-success text-success-foreground font-semibold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Check className="h-4 w-4" /> Approve and Finalize
        </button>
        <button
          onClick={onFinalize}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition"
        >
          Save Draft
        </button>
        <p className="text-xs text-muted-foreground basis-full">
          Always review AI generated content before approving. You are responsible for accuracy of all clinical notes.
        </p>
      </div>

      {showSig && (
        <SignatureModal
          onCancel={() => setShowSig(false)}
          onSave={() => { setSigned(true); setShowSig(false); }}
        />
      )}
    </div>
  );
}

function SignatureModal({ onCancel, onSave }: { onCancel: () => void; onSave: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [hasInk, setHasInk] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0f172a";
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const ctx = canvasRef.current!.getContext("2d")!;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    setHasInk(true);
  };
  const end = () => { drawing.current = false; };

  const clear = () => {
    const c = canvasRef.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setHasInk(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-foreground/40 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-card rounded-2xl shadow-xl border border-border p-6">
        <h3 className="text-lg font-semibold text-navy mb-1">Sign Below</h3>
        <p className="text-xs text-muted-foreground mb-4">Use your mouse, trackpad, or finger.</p>
        <canvas
          ref={canvasRef}
          width={480}
          height={180}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
          className="w-full h-44 rounded-md border border-dashed border-border bg-background touch-none"
        />
        <div className="mt-4 flex justify-between gap-2">
          <button onClick={clear} className="inline-flex items-center gap-2 h-10 px-4 rounded-md text-sm text-muted-foreground hover:bg-muted">
            <Eraser className="h-4 w-4" /> Clear
          </button>
          <div className="flex gap-2">
            <button onClick={onCancel} className="h-10 px-5 rounded-md text-sm text-foreground hover:bg-muted">
              Cancel
            </button>
            <button
              onClick={onSave}
              disabled={!hasInk}
              className="h-10 px-5 rounded-md bg-navy text-navy-foreground font-medium text-sm hover:opacity-90 disabled:opacity-40"
            >
              Save Signature
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
