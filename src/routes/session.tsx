import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronRight, Mic, PenLine, Eraser, Download, AlertTriangle, Pencil, FileText, Zap, CalendarClock, Tag } from "lucide-react";
import { toast } from "sonner";
import { AppSidebar } from "@/components/AppSidebar";
import { useSavedForms } from "@/lib/forms-store";
import { useProvider } from "@/lib/provider";
import { useSessions } from "@/lib/sessions-store";

const TEMPLATES = [
  { id: "std", name: "Standard Physiotherapy Session", spec: "Physiotherapy" },
  { id: "init", name: "Initial Assessment", spec: "Assessment" },
  { id: "fu", name: "Follow Up Visit", spec: "Follow-up" },
  { id: "dis", name: "Discharge Session", spec: "Discharge" },
];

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
  const { forms, incrementUsed } = useSavedForms();
  const { add: addSession } = useSessions();
  const defaultForm = forms.find((f) => f.isDefault) ?? forms[0];

  const [step, setStep] = useState(0);
  const [patientRef, setPatientRef] = useState("");
  const [selectedFormId, setSelectedFormId] = useState<string>(defaultForm?.id ?? "");
  const [templateId, setTemplateId] = useState<string>("");
  const sessionStart = useRef<number>(Date.now());

  useEffect(() => {
    if (!selectedFormId && defaultForm) setSelectedFormId(defaultForm.id);
  }, [defaultForm, selectedFormId]);

  const selectedForm = forms.find((f) => f.id === selectedFormId);
  const template = TEMPLATES.find(t => t.id === templateId);

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-6 md:px-10 py-6 border-b border-border bg-card">
          <h1 className="font-display text-2xl font-bold text-navy mb-4">New Session</h1>
          <Stepper current={step} />
        </header>

        <div className="flex-1 overflow-y-auto">
          {step === 0 && (
            <Step1
              patientRef={patientRef}
              setPatientRef={setPatientRef}
              selectedFormId={selectedFormId}
              setSelectedFormId={setSelectedFormId}
              templateId={templateId}
              setTemplateId={setTemplateId}
              onNext={() => {
                if (selectedFormId) incrementUsed(selectedFormId);
                sessionStart.current = Date.now();
                setStep(1);
              }}
            />
          )}
          {step === 1 && (
            <Step2 patientRef={patientRef} sessionStart={sessionStart.current} onEnd={() => setStep(2)} />
          )}
          {step === 2 && (
            <Step3
              formName={selectedForm?.name ?? "Selected Form"}
              specialty={template?.spec ?? "Physiotherapy"}
              patientRef={patientRef}
              onFinalize={(status) => {
                addSession({
                  id: `s-${Date.now()}`,
                  date: new Date().toISOString(),
                  ref: patientRef || `PT-${Math.floor(Math.random() * 9000) + 1000}`,
                  specialty: template?.spec ?? "Physiotherapy",
                  status,
                });
                toast.success(status === "Completed" ? "Session approved" : "Draft saved");
                navigate({ to: "/dashboard" });
              }}
            />
          )}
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
              className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 transition ${
                done
                  ? "bg-mint text-navy"
                  : active
                    ? "bg-navy text-white"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={`text-sm font-medium hidden sm:inline ${active ? "text-navy" : done ? "text-foreground" : "text-muted-foreground"}`}>
              Step {i + 1}: {label}
            </span>
            {i < steps.length - 1 && <div className="flex-1 h-px bg-border" />}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- STEP 1 ---------- */

function Step1({
  patientRef, setPatientRef, selectedFormId, setSelectedFormId, templateId, setTemplateId, onNext,
}: {
  patientRef: string;
  setPatientRef: (v: string) => void;
  selectedFormId: string;
  setSelectedFormId: (v: string) => void;
  templateId: string;
  setTemplateId: (v: string) => void;
  onNext: () => void;
}) {
  const { forms } = useSavedForms();
  const selected = forms.find((f) => f.id === selectedFormId);
  const canContinue = !!patientRef.trim() && !!selectedFormId;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-2">Quick Templates</label>
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATES.map(t => (
            <button key={t.id} onClick={() => { setTemplateId(t.id); toast(`${t.name} template selected`); }}
              className={`text-left p-3 rounded-lg border text-sm transition ${templateId === t.id
                ? "bg-mint/10 border-mint text-navy" : "bg-card border-border hover:border-mint"}`}>
              <div className="font-semibold text-navy">{t.name}</div>
              <div className="text-[11px] text-muted-foreground">{t.spec}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-2">Patient Reference</label>
        <input value={patientRef} onChange={(e) => setPatientRef(e.target.value)}
          placeholder="Patient initials or reference — no full names"
          className="w-full h-11 px-4 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint" />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-2">Select Form</label>
        <select value={selectedFormId} onChange={(e) => setSelectedFormId(e.target.value)}
          className="w-full h-11 px-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint">
          <option value="">— Choose a saved form —</option>
          {forms.map((f) => (
            <option key={f.id} value={f.id}>{f.name}{f.isDefault ? "  (Default)" : ""}</option>
          ))}
        </select>
        {forms.length === 0 && (
          <p className="mt-2 text-xs text-muted-foreground">No saved forms yet. Upload one in Forms first.</p>
        )}
      </div>

      {selected && (
        <div className="mb-8 p-4 rounded-xl border border-border bg-card flex items-center gap-4 shadow-premium">
          <div className="h-20 w-16 rounded-md bg-muted border border-border flex items-center justify-center">
            <FileText className="h-6 w-6 text-navy" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-navy truncate">{selected.name}</div>
            <div className="text-xs text-muted-foreground mt-1">Used {selected.timesUsed}× · Auto-filled from session audio</div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-mint">
            <Check className="h-3.5 w-3.5" /> Selected
          </span>
        </div>
      )}

      <div className="flex justify-end">
        <button onClick={onNext} disabled={!canContinue}
          className="inline-flex items-center gap-2 h-12 px-8 rounded-lg bg-navy text-white font-semibold hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed">
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ---------- STEP 2 ---------- */

function Step2({ patientRef, sessionStart, onEnd }: { patientRef: string; sessionStart: number; onEnd: () => void }) {
  const [consent, setConsent] = useState<"none" | "granted" | "declined">("none");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [totalSec, setTotalSec] = useState(0);
  const [warn, setWarn] = useState(false);

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  useEffect(() => {
    const t = setInterval(() => setTotalSec(Math.floor((Date.now() - sessionStart) / 1000)), 1000);
    return () => clearInterval(t);
  }, [sessionStart]);

  const toggleRecording = () => {
    if (consent === "none") { setWarn(true); return; }
    setWarn(false);
    setRecording((r) => !r);
  };

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="max-w-xl mx-auto w-full px-6 py-10">
      <div className="flex justify-center mb-6">
        {recording ? (
          <span className="inline-flex items-center gap-2 px-4 h-8 rounded-full bg-mint/15 border border-mint/40 text-xs font-semibold tracking-wide uppercase text-navy">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-mint animate-soft-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-mint" />
            </span>
            Session Active
          </span>
        ) : (
          <span className="inline-flex items-center px-4 h-8 rounded-full bg-muted text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            Ready to Record
          </span>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-3">
        <button
          onClick={() => { setConsent("granted"); setWarn(false); }}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "granted" ? "bg-mint text-navy border-mint" : "bg-card text-navy border-mint/40 hover:bg-mint/10"
          }`}
        >
          <Check className="h-3.5 w-3.5" /> Patient Consented
        </button>
        <button
          onClick={() => { setConsent("declined"); setWarn(false); }}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "declined" ? "bg-foreground text-background border-foreground" : "bg-card text-muted-foreground border-border hover:bg-muted"
          }`}
        >
          Patient Declined
        </button>
      </div>

      {warn && (
        <div className="mb-4 mx-auto inline-flex items-center gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2 w-fit">
          <AlertTriangle className="h-3.5 w-3.5" /> Please record patient consent before starting the session.
        </div>
      )}

      {patientRef && (
        <p className="text-center text-xs text-muted-foreground mb-6">Patient: <span className="font-mono">{patientRef}</span></p>
      )}

      <div className="bg-card border border-border rounded-2xl shadow-premium p-12 flex flex-col items-center">
        <button
          onClick={toggleRecording}
          className={`relative h-24 w-24 rounded-full flex items-center justify-center transition duration-300 ${
            recording
              ? "bg-mint text-navy shadow-[0_8px_30px_-8px_rgba(0,212,170,0.6)] animate-pulse-ring"
              : "bg-navy text-white shadow-md hover:brightness-110"
          }`}
          aria-label={recording ? "Pause" : "Start recording"}
        >
          <Mic className="h-8 w-8" />
        </button>

        <p className="mt-6 text-sm text-muted-foreground text-center max-w-xs">
          {recording ? "Clarinote is listening. Speak naturally with your patient." : "Tap the microphone to begin recording."}
        </p>

        {recording && (
          <>
            <div className="mt-7 flex items-end h-12" aria-hidden="true">
              {[0.1, 0.25, 0.05, 0.35, 0.15, 0.4, 0.2, 0.3, 0.1, 0.28, 0.12, 0.2, 0.18, 0.32].map((d, i) => (
                <span key={i} className="wave-bar" style={{ animationDelay: `${d}s`, height: `${18 + (i % 4) * 8}px` }} />
              ))}
            </div>
            <div className="mt-4 font-mono text-2xl text-navy tabular-nums">{fmt(seconds)}</div>
          </>
        )}
      </div>

      <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
        <span>Recording: <span className="font-mono text-navy">{fmt(seconds)}</span></span>
        <span>·</span>
        <span>Total session: <span className="font-mono text-navy">{fmt(totalSec)}</span></span>
      </div>

      <div className="mt-6 flex justify-center">
        <button onClick={onEnd}
          className="h-11 px-8 rounded-lg bg-muted text-foreground font-medium hover:bg-muted/70 transition border border-border">
          End Session
        </button>
      </div>
    </div>
  );
}

/* ---------- STEP 3 ---------- */

const initialNote = {
  Subjective: "Patient reports persistent lower back pain rated 6/10, worsening over the past two weeks. Pain radiates intermittently to the right gluteal region.",
  Objective: "Lumbar flexion limited to 60°. Tenderness on palpation over right L4–L5 paraspinals. Negative straight leg raise bilaterally.",
  Assessment: "Mechanical lower back pain with myofascial involvement, likely secondary to prolonged sitting and reduced core engagement.",
  Plan: "Manual therapy 2x/week for 3 weeks. Core stabilization program. Patient education on posture and ergonomics. Reassess in 4 weeks.",
};

type FieldConfidence = "high" | "uncertain" | "missing";
const formFields: { label: string; value: string; confidence: FieldConfidence }[] = [
  { label: "Patient Reference", value: "PT-0423", confidence: "high" },
  { label: "Date", value: "May 8, 2026", confidence: "high" },
  { label: "Provider Name", value: "", confidence: "high" },
  { label: "Chief Complaint", value: "Lower back pain, 6/10", confidence: "high" },
  { label: "Treatment Notes", value: "Manual therapy lumbar spine; core stabilization education.", confidence: "high" },
  { label: "Diagnosis", value: "Mechanical lower back pain (suspected myofascial)", confidence: "uncertain" },
  { label: "Pain Scale", value: "6/10", confidence: "high" },
  { label: "Range of Motion", value: "Lumbar flexion 60°", confidence: "high" },
  { label: "Treatment Plan", value: "Manual therapy 2x/week × 3 weeks", confidence: "high" },
  { label: "Follow Up Date", value: "Jun 5, 2026", confidence: "high" },
  { label: "Billing Code", value: "98941", confidence: "high" },
  { label: "Insurance Provider", value: "", confidence: "missing" },
  { label: "Policy Number", value: "", confidence: "missing" },
  { label: "Modalities Used", value: "Manual therapy, education", confidence: "high" },
  { label: "Patient Education", value: "Ergonomics & core engagement", confidence: "high" },
  { label: "Goals", value: "Return to pain-free desk work in 4 weeks", confidence: "uncertain" },
  { label: "Home Exercise Program", value: "Pelvic tilts, dead bug, glute bridge × 10 ea", confidence: "high" },
  { label: "Subjective Notes", value: "Worsening 2 weeks; radiates R glute", confidence: "high" },
  { label: "Objective Notes", value: "Tender R L4–L5 paraspinals; SLR neg", confidence: "high" },
  { label: "Next Appointment", value: "May 12, 2026", confidence: "high" },
];

function Step3({ formName, specialty, patientRef, onFinalize }: { formName: string; specialty: string; patientRef: string; onFinalize: (status: "Completed" | "Draft") => void }) {
  const provider = useProvider();
  const fields = useMemo(() => formFields.map(f =>
    f.label === "Provider Name" ? { ...f, value: provider.name } :
    f.label === "Patient Reference" && patientRef ? { ...f, value: patientRef } : f
  ), [provider.name, patientRef]);
  const [sections, setSections] = useState(initialNote);
  const [editing, setEditing] = useState<keyof typeof initialNote | null>(null);
  const [showSig, setShowSig] = useState(false);
  const [signed, setSigned] = useState(false);
  const [confirmApprove, setConfirmApprove] = useState(false);
  const [justSigned, setJustSigned] = useState(false);
  const [followUp, setFollowUp] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });
  const [billing, setBilling] = useState<string | null>(null);
  const billingOptions = ["98941 — Spinal Manipulation", "97110 — Therapeutic Exercise", "97140 — Manual Therapy"];

  const filled = fields.filter((f) => f.confidence !== "missing" && f.value).length;
  const total = fields.length;
  const completion = Math.round((filled / total) * 100);
  const missing = fields.filter(f => f.confidence === "missing");
  const allHigh = fields.every(f => f.confidence === "high" && f.value);

  const downloadPdf = () => {
    const blob = new Blob(
      [`Clarinote — ${formName}\n\nGenerated note and form. (PDF export placeholder)\n\nSigned: ${signed ? "Yes" : "No"}`],
      { type: "application/pdf" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${formName.replace(/\s+/g, "-")}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        {/* LEFT — note */}
        <div className="overflow-y-auto p-6 md:p-8 border-r border-border">
          <h2 className="font-display text-xl font-bold text-navy mb-4">Generated Clinical Note</h2>
          <div className="space-y-5">
            {(Object.keys(sections) as (keyof typeof sections)[]).map((label) => {
              const isEditing = editing === label;
              return (
                <section key={label} className="group">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-base font-bold text-navy">{label}</h3>
                    <Pencil className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
                  </div>
                  <textarea
                    value={sections[label]}
                    onFocus={() => setEditing(label)}
                    onBlur={() => setEditing(null)}
                    onChange={(e) => setSections((s) => ({ ...s, [label]: e.target.value }))}
                    rows={3}
                    className={`w-full rounded-md border bg-card p-3 text-sm leading-relaxed resize-y transition focus:outline-none ${
                      isEditing ? "border-blue-400 ring-2 ring-blue-100" : "border-border"
                    }`}
                  />
                </section>
              );
            })}
          </div>
        </div>

        {/* RIGHT — completed form */}
        <div className="overflow-y-auto p-6 md:p-8 bg-muted/30">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold text-navy">Completed Form</h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-mint/20 text-navy text-xs font-bold">
              {completion}% Complete
            </span>
          </div>

          <div className="bg-card border border-border rounded-xl shadow-sm p-5">
            <div className="text-center mb-4 pb-3 border-b border-border">
              <h3 className="font-display text-lg font-bold text-navy">{formName}</h3>
            </div>
            <div className="space-y-3">
              {formFields.map((f) => {
                const cls =
                  f.confidence === "high"
                    ? "border-blue-100 bg-blue-50/40"
                    : f.confidence === "uncertain"
                      ? "border-amber-200 bg-amber-50"
                      : "border-red-200 bg-red-50";
                return (
                  <div key={f.label}>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-1 flex items-center gap-1">
                      {f.label}
                      {f.confidence === "uncertain" && <AlertTriangle className="h-3 w-3 text-amber-600" />}
                    </div>
                    <div className={`min-h-9 rounded-md border px-3 py-2 text-sm ${cls}`}>
                      {f.value || <span className="text-red-500 italic">Please fill manually</span>}
                    </div>
                  </div>
                );
              })}
            </div>
            {signed && (
              <div className="mt-5 pt-4 border-t border-border">
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-1">Signature</div>
                <div className="font-[cursive] text-2xl text-navy">Dr. A. Smith</div>
              </div>
            )}
          </div>

          <p className="mt-4 text-xs text-muted-foreground text-center">
            AI filled {filled} of {total} fields. Please review highlighted fields in yellow and red.
          </p>
        </div>
      </div>

      {/* Action bar */}
      <div className="px-6 md:px-8 py-4 border-t border-border bg-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => setShowSig(true)}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-navy text-white font-semibold hover:brightness-110 transition"
        >
          <PenLine className="h-4 w-4" /> {signed ? "Edit Signature" : "Add Signature"}
        </button>
        <button
          onClick={() => signed && setConfirmApprove(true)}
          disabled={!signed}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-mint text-white font-semibold hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Check className="h-4 w-4" /> Approve and Finalize
        </button>
        <button
          onClick={() => onFinalize("Draft")}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-muted text-foreground font-medium hover:bg-muted/70 transition"
        >
          Save Draft
        </button>
        <button
          onClick={downloadPdf}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border-2 border-navy text-navy font-semibold hover:bg-navy/5 transition"
        >
          <Download className="h-4 w-4" /> Download PDF
        </button>
      </div>

      {showSig && (
        <SignatureModal
          onCancel={() => setShowSig(false)}
          onSave={() => {
            setSigned(true);
            setShowSig(false);
            setJustSigned(true);
            setTimeout(() => setJustSigned(false), 1800);
          }}
        />
      )}

      {justSigned && (
        <div className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-mint text-navy px-4 py-3 rounded-lg shadow-xl font-semibold animate-fade-up">
          <Check className="h-4 w-4" /> Signature confirmed
        </div>
      )}

      {confirmApprove && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up">
          <div className="w-full max-w-md bg-card rounded-2xl shadow-xl border border-border p-6">
            <h3 className="font-display text-xl font-semibold text-navy">Approve and finalize?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Are you sure you want to approve and finalize this note and form? This will lock the record.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setConfirmApprove(false)} className="h-10 px-5 rounded-md text-sm text-muted-foreground hover:bg-muted">
                Cancel
              </button>
              <button onClick={() => onFinalize("Completed")} className="h-10 px-5 rounded-md bg-mint text-white text-sm font-semibold hover:brightness-110 inline-flex items-center gap-2">
                <Check className="h-4 w-4" /> Approve
              </button>
            </div>
          </div>
        </div>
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
    ctx.strokeStyle = "#0A1628";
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
    <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up">
      <div className="w-full max-w-lg bg-card rounded-2xl shadow-xl border border-border p-6">
        <h3 className="font-display text-xl font-semibold text-navy mb-1">Add Your Signature</h3>
        <p className="text-xs text-muted-foreground mb-4">Sign here using mouse or finger.</p>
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
              className="h-10 px-5 rounded-md bg-navy text-white font-semibold text-sm hover:brightness-110 disabled:opacity-40"
            >
              Confirm Signature
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
