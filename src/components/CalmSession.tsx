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
    <div className="w-full max-w-xl bg-card border border-border rounded-2xl shadow-sm p-8 md:p-10">
      <div className="flex items-center justify-center gap-2 mb-8">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-success animate-soft-pulse" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
        </span>
        <span className="text-sm font-medium text-foreground">Session Active</span>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        <button
          onClick={() => setConsent("granted")}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "granted"
              ? "bg-success text-success-foreground border-success"
              : "bg-background text-success border-success/40 hover:bg-success/10"
          }`}
        >
          <Check className="h-3.5 w-3.5" /> Patient Consented
        </button>
        <button
          onClick={() => setConsent("declined")}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "declined"
              ? "bg-foreground text-background border-foreground"
              : "bg-background text-muted-foreground border-border hover:bg-muted"
          }`}
        >
          <X className="h-3.5 w-3.5" /> Patient Declined
        </button>
      </div>

      <div className="mb-8">
        <label className="block text-xs uppercase tracking-wider text-muted-foreground font-medium mb-2">
          Patient Reference
        </label>
        <input
          value={patientRef}
          onChange={(e) => onPatientRefChange(e.target.value)}
          placeholder="e.g. JD-0421 or initials"
          className="w-full h-11 px-4 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-navy"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Initials or reference only — no full patient names are ever stored.
        </p>
      </div>

      <div className="flex flex-col items-center">
        <button
          onClick={() => setListening((l) => !l)}
          className="h-16 w-16 rounded-full bg-navy text-navy-foreground flex items-center justify-center shadow-md hover:opacity-90 transition"
          aria-label={listening ? "Pause" : "Resume"}
        >
          <Mic className="h-6 w-6" />
        </button>
        <p className="mt-4 text-sm text-muted-foreground text-center max-w-sm">
          {listening
            ? "Clarinote is listening. Speak naturally with your patient."
            : "Paused. Tap the microphone to resume."}
        </p>
      </div>

      <div className="mt-10 flex justify-center">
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
