import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mic, Square, Check, X } from "lucide-react";

export const Route = createFileRoute("/record")({
  head: () => ({
    meta: [
      { title: "New Session — Clarinote" },
      { name: "description", content: "Record a patient session and let Clarinote generate the clinical note." },
    ],
  }),
  component: Record,
});

type Consent = "none" | "granted" | "declined";

function Record() {
  const navigate = useNavigate();
  const [consent, setConsent] = useState<Consent>("none");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (recording) {
      intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [recording]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  const canRecord = consent === "granted";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="px-6 py-5 border-b border-border flex flex-wrap gap-3 items-center justify-center">
        <button
          onClick={() => setConsent("granted")}
          className={`inline-flex items-center gap-2 px-5 h-11 rounded-md font-medium transition border ${
            consent === "granted"
              ? "bg-success text-success-foreground border-success"
              : "bg-background text-success border-success hover:bg-success/10"
          }`}
        >
          <Check className="h-4 w-4" /> Patient Consented
        </button>
        <button
          onClick={() => {
            setConsent("declined");
            setRecording(false);
          }}
          className={`inline-flex items-center gap-2 px-5 h-11 rounded-md font-medium transition border ${
            consent === "declined"
              ? "bg-danger text-danger-foreground border-danger"
              : "bg-background text-danger border-danger hover:bg-danger/10"
          }`}
        >
          <X className="h-4 w-4" /> Patient Declined
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {consent === "declined" && (
          <p className="mb-8 text-sm text-danger">Recording is disabled — patient declined consent.</p>
        )}

        <button
          disabled={!canRecord}
          onClick={() => canRecord && setRecording((r) => !r)}
          className={`relative h-44 w-44 rounded-full flex items-center justify-center transition shadow-xl disabled:opacity-40 disabled:cursor-not-allowed ${
            recording ? "bg-danger animate-pulse-ring" : "bg-navy hover:opacity-90"
          }`}
          aria-label={recording ? "Recording" : "Start recording"}
        >
          <Mic className="h-16 w-16 text-white" />
        </button>

        <div className="mt-10 text-6xl font-mono font-bold text-navy tabular-nums">
          {mm}:{ss}
        </div>

        <p className="mt-6 text-base text-muted-foreground text-center max-w-md">
          Speak naturally during the session. Clarinote will handle the rest.
        </p>

        {recording && (
          <button
            onClick={() => {
              setRecording(false);
              navigate({ to: "/note" });
            }}
            className="mt-12 inline-flex items-center gap-2 h-12 px-8 rounded-md bg-foreground text-background font-semibold hover:opacity-90 transition"
          >
            <Square className="h-4 w-4" /> Stop Recording
          </button>
        )}
      </div>
    </div>
  );
}
