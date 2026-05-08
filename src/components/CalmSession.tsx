import { useState } from "react";
import { Mic, Check, X } from "lucide-react";

type Consent = "none" | "granted" | "declined";

export function CalmSession({
  patientRef,
  onPatientRefChange,
  onEnd,
}: {
  patientRef: string;
  onPatientRefChange: (v: string) => void;
  onEnd: () => void;
}) {
  const [consent, setConsent] = useState<Consent>("none");
  const [listening, setListening] = useState(true);

  return (
    <div className="w-full max-w-xl">
      <div className="flex justify-center mb-6">
        <span className="inline-flex items-center gap-2 px-3 h-7 rounded-full bg-success/10 border border-success/30 text-success text-xs font-medium">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success animate-soft-pulse" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
          </span>
          Session Active
        </span>
      </div>

      <div className="mb-5">
        <label className="block text-xs uppercase tracking-wider text-muted-foreground font-medium mb-2">
          Patient Reference
        </label>
        <input
          value={patientRef}
          onChange={(e) => onPatientRefChange(e.target.value)}
          placeholder="e.g. JD-0421 or initials"
          className="w-full h-11 px-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-navy"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setConsent("granted")}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "granted"
              ? "bg-success text-success-foreground border-success"
              : "bg-background text-success border-success/40 hover:bg-success/10"
          }`}
        >
          <Check className="h-3.5 w-3.5" /> Consented
        </button>
        <button
          onClick={() => setConsent("declined")}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "declined"
              ? "bg-foreground text-background border-foreground"
              : "bg-background text-muted-foreground border-border hover:bg-muted"
          }`}
        >
          <X className="h-3.5 w-3.5" /> Declined
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm p-10 flex flex-col items-center">
        <button
          onClick={() => setListening((l) => !l)}
          className="h-20 w-20 rounded-full bg-white border border-border text-navy shadow-md flex items-center justify-center hover:shadow-lg transition"
          aria-label={listening ? "Pause" : "Resume"}
        >
          <Mic className="h-7 w-7" />
        </button>
        <p className="mt-5 text-sm text-muted-foreground text-center">
          {listening ? "Clarinote is listening. Speak naturally." : "Paused. Tap the microphone to resume."}
        </p>

        {listening && (
          <div className="mt-6 flex items-end h-10" aria-hidden="true">
            {[0.1, 0.25, 0.05, 0.35, 0.15, 0.4, 0.2, 0.3, 0.1, 0.28, 0.12, 0.2].map((d, i) => (
              <span
                key={i}
                className="wave-bar"
                style={{ animationDelay: `${d}s`, height: `${20 + (i % 3) * 8}px` }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={onEnd}
          className="h-11 px-8 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition"
        >
          End Session
        </button>
      </div>
    </div>
  );
}
