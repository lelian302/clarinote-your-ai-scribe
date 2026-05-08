import { createFileRoute } from "@tanstack/react-router";
import { Upload, LayoutTemplate, Download, Printer } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { FormPreview } from "@/components/FormPreview";

export const Route = createFileRoute("/forms")({
  head: () => ({
    meta: [
      { title: "Forms — Clarinote" },
      { name: "description", content: "Upload your clinic form or choose a template — Clarinote auto-fills it from your sessions." },
    ],
  }),
  component: Forms,
});

function Forms() {
  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-navy">Forms</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload your own clinic form or pick from our template library. Clarinote will auto-fill it from each session.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <button className="group flex items-center gap-4 p-6 rounded-xl border border-border bg-card hover:border-navy hover:shadow-md transition text-left">
            <div className="h-12 w-12 rounded-lg bg-navy text-navy-foreground flex items-center justify-center shrink-0">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-navy">Upload Your Clinic Form</div>
              <div className="text-sm text-muted-foreground">PDF up to 10 MB</div>
            </div>
          </button>
          <button className="group flex items-center gap-4 p-6 rounded-xl border border-border bg-card hover:border-navy hover:shadow-md transition text-left">
            <div className="h-12 w-12 rounded-lg bg-navy text-navy-foreground flex items-center justify-center shrink-0">
              <LayoutTemplate className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-navy">Choose From Template Library</div>
              <div className="text-sm text-muted-foreground">Physio, chiro, dental and more</div>
            </div>
          </button>
        </div>

        <div className="rounded-xl border border-border bg-muted/30 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="text-lg font-semibold text-navy">Form Preview</h3>
            <span className="text-xs text-muted-foreground">
              Highlighted fields show where AI will fill information.
            </span>
          </div>
          <div className="max-w-2xl mx-auto">
            <FormPreview />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-navy text-navy-foreground font-medium hover:opacity-90 transition">
              <Download className="h-4 w-4" /> Download Completed Form
            </button>
            <button className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition border border-border">
              <Printer className="h-4 w-4" /> Print Form
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
