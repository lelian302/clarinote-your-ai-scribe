import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CalmSession } from "@/components/CalmSession";

export const Route = createFileRoute("/record")({
  head: () => ({
    meta: [
      { title: "Active Session — Clarinote" },
      { name: "description", content: "Calm, minimal session recording with Clarinote." },
    ],
  }),
  component: Record,
});

function Record() {
  const navigate = useNavigate();
  const [ref, setRef] = useState("");
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <CalmSession
        patientRef={ref}
        onPatientRefChange={setRef}
        onEnd={() => navigate({ to: "/note" })}
      />
    </div>
  );
}
