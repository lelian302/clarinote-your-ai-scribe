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
      <div className="flex justify-center mb-8">
        <span className="inline-flex items-center gap-2 px-4 h-8 rounded-full bg-mint/15 border border-mint/40 text-mint-foreground text-xs font-semibold tracking-wide uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-mint animate-soft-pulse" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-mint" />
          </span>
          <span className="text-navy">Session Active</span>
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
          className="w-full h-11 px-4 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint transition"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setConsent("granted")}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "granted"
              ? "bg-mint text-navy border-mint"
              : "bg-card text-navy border-mint/40 hover:bg-mint/10"
          }`}
        >
          <Check className="h-3.5 w-3.5" /> Consented
        </button>
        <button
          onClick={() => setConsent("declined")}
          className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition border ${
            consent === "declined"
              ? "bg-foreground text-background border-foreground"
              : "bg-card text-muted-foreground border-border hover:bg-muted"
          }`}
        >
          <X className="h-3.5 w-3.5" /> Declined
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-premium p-12 flex flex-col items-center">
        <button
          onClick={() => setListening((l) => !l)}
          className={`relative h-24 w-24 rounded-full flex items-center justify-center transition duration-300 ${
            listening
              ? "bg-mint text-navy shadow-[0_8px_30px_-8px_rgba(0,212,170,0.6)] animate-pulse-ring"
              : "bg-white border border-border text-navy shadow-md hover:shadow-lg"
          }`}
          aria-label={listening ? "Pause" : "Resume"}
        >
          <Mic className="h-8 w-8" />
        </button>
        <p className="mt-6 text-sm text-muted-foreground text-center max-w-xs">
          {listening ? "Clarinote is listening. Speak naturally." : "Paused. Tap the microphone to resume."}
        </p>

        {listening && (
          <div className="mt-7 flex items-end h-12" aria-hidden="true">
            {[0.1, 0.25, 0.05, 0.35, 0.15, 0.4, 0.2, 0.3, 0.1, 0.28, 0.12, 0.2, 0.18, 0.32].map((d, i) => (
              <span
                key={i}
                className="wave-bar"
                style={{ animationDelay: `${d}s`, height: `${18 + (i % 4) * 8}px` }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={onEnd}
          className="h-11 px-8 rounded-lg bg-white border border-navy/20 text-navy font-medium hover:bg-navy/5 transition duration-200"
        >
          End Session
        </button>
      </div>
    </div>
  );
}
