const fields = [
  { label: "Patient Reference", value: "PT-0423" },
  { label: "Date", value: "May 8, 2026" },
  { label: "Provider Name", value: "Dr. A. Smith, PT" },
  { label: "Treatment Notes", value: "Manual therapy lumbar spine; core stabilization education." },
  { label: "Diagnosis", value: "Mechanical lower back pain, myofascial." },
  { label: "Follow Up Date", value: "Jun 5, 2026" },
  { label: "Billing Code", value: "98941" },
];

export function FormPreview({ filled = false }: { filled?: boolean }) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6">
      <div className="text-center mb-6 pb-4 border-b border-border">
        <h3 className="text-lg font-bold text-navy">Clinical Encounter Form</h3>
        <p className="text-xs text-muted-foreground">Maple Health Clinic</p>
      </div>
      <div className="space-y-4">
        {fields.map((f) => (
          <div key={f.label}>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
              {f.label}
            </div>
            <div
              className={`min-h-10 rounded-md border px-3 py-2 text-sm transition ${
                filled
                  ? "border-success/40 bg-success/5 text-foreground"
                  : "border-dashed border-warning/50 bg-warning/5 text-muted-foreground italic"
              }`}
            >
              {filled ? f.value : "AI will fill this field"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
