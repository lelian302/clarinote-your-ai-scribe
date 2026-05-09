import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Upload, Eye, Trash2, Star, FileText, X, Check } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { FormPreview } from "@/components/FormPreview";
import { useSavedForms, type SavedForm } from "@/lib/forms-store";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/forms")({
  head: () => ({
    meta: [
      { title: "Forms — Clarinote" },
      { name: "description", content: "Upload, manage, and set defaults for clinic forms." },
    ],
  }),
  component: Forms,
});

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
}

function Forms() {
  const navigate = useNavigate();
  const { forms, addForm, deleteForm, setDefault } = useSavedForms();
  const fileInput = useRef<HTMLInputElement>(null);
  const [pendingFile, setPendingFile] = useState<string | null>(null);
  const [formName, setFormName] = useState("");
  const [previewing, setPreviewing] = useState<SavedForm | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<SavedForm | null>(null);

  const onPick = () => fileInput.current?.click();

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPendingFile(file.name);
    setFormName(file.name.replace(/\.pdf$/i, ""));
    e.target.value = "";
  };

  const confirmAdd = () => {
    if (!formName.trim()) return;
    addForm(formName.trim());
    setPendingFile(null);
    setFormName("");
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-10">
        <div className="mb-8">
          <h2 className="font-display text-4xl font-bold text-navy">Forms</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Upload your clinic forms once. Clarinote auto-fills them from every recorded session.
          </p>
        </div>

        <button
          onClick={onPick}
          className="w-full md:w-auto inline-flex items-center gap-3 h-14 px-8 rounded-xl bg-navy text-white font-semibold shadow-premium hover:brightness-110 transition mb-8"
        >
          <Upload className="h-5 w-5" /> Upload New Form
        </button>
        <input ref={fileInput} type="file" accept="application/pdf,.pdf" onChange={onFile} className="hidden" />

        <div className="rounded-xl border border-border bg-card shadow-premium overflow-hidden">
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-navy">Saved Forms</h3>
            <span className="text-xs text-muted-foreground">{forms.length} total</span>
          </div>

          {forms.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted-foreground">
              No forms uploaded yet. Click "Upload New Form" to get started.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {forms.map((f) => (
                <li key={f.id} className="px-6 py-5 flex flex-wrap items-center gap-4">
                  <div className="h-12 w-10 rounded-md bg-muted border border-border flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-navy" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-navy truncate">{f.name}</span>
                      {f.isDefault && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-mint/20 text-navy text-[10px] font-bold uppercase tracking-wider">
                          Default
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Uploaded {fmtDate(f.uploadedAt)} · <span className="text-mint font-semibold">Used {f.timesUsed}×</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate({ to: "/session" })}
                      className="h-9 px-4 rounded-md bg-navy text-white text-sm font-medium hover:brightness-110 transition"
                    >
                      Use This Form
                    </button>
                    <button
                      onClick={() => setPreviewing(f)}
                      className="h-9 px-3 rounded-md bg-muted text-foreground text-sm font-medium hover:bg-muted/70 transition inline-flex items-center gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" /> Preview
                    </button>
                    <button
                      onClick={() => setConfirmDelete(f)}
                      className="h-9 px-3 rounded-md bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition inline-flex items-center gap-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>

                  <button
                    onClick={() => setDefault(f.id)}
                    title={f.isDefault ? "Default form" : "Set as default"}
                    className={`ml-2 inline-flex items-center gap-2 h-9 px-3 rounded-full border text-xs font-medium transition ${
                      f.isDefault
                        ? "bg-mint text-navy border-mint"
                        : "bg-card text-muted-foreground border-border hover:border-mint hover:text-navy"
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${f.isDefault ? "fill-navy" : ""}`} />
                    {f.isDefault ? "Default" : "Set Default"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {/* Name-after-upload modal */}
      {pendingFile && (
        <Modal onClose={() => setPendingFile(null)}>
          <h3 className="font-display text-2xl font-semibold text-navy">Name Your Form</h3>
          <p className="mt-1 text-sm text-muted-foreground">Give this form a clear name so your team can find it later.</p>
          <p className="mt-3 text-xs text-muted-foreground">Uploaded file: <span className="font-mono">{pendingFile}</span></p>
          <input
            autoFocus
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="e.g. WSIB Initial Assessment"
            className="mt-4 w-full h-11 px-4 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-mint"
          />
          <div className="mt-6 flex justify-end gap-2">
            <button onClick={() => setPendingFile(null)} className="h-10 px-5 rounded-md text-sm text-muted-foreground hover:bg-muted">
              Cancel
            </button>
            <button onClick={confirmAdd} disabled={!formName.trim()} className="h-10 px-5 rounded-md bg-navy text-white text-sm font-semibold hover:brightness-110 disabled:opacity-40">
              Save Form
            </button>
          </div>
        </Modal>
      )}

      {previewing && (
        <Modal onClose={() => setPreviewing(null)} wide>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-2xl font-semibold text-navy">{previewing.name}</h3>
            <button onClick={() => setPreviewing(null)} className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center">
              <X className="h-4 w-4" />
            </button>
          </div>
          <FormPreview />
        </Modal>
      )}

      {confirmDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <h3 className="font-display text-xl font-semibold text-navy">Delete this form?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            "{confirmDelete.name}" will be permanently removed. This cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button onClick={() => setConfirmDelete(null)} className="h-10 px-5 rounded-md text-sm text-muted-foreground hover:bg-muted">
              Cancel
            </button>
            <button
              onClick={() => { deleteForm(confirmDelete.id); setConfirmDelete(null); }}
              className="h-10 px-5 rounded-md bg-red-500 text-white text-sm font-semibold hover:bg-red-600 inline-flex items-center gap-2"
            >
              <Check className="h-4 w-4" /> Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose, wide }: { children: React.ReactNode; onClose: () => void; wide?: boolean }) {
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up">
      <div onClick={(e) => e.stopPropagation()} className={`w-full ${wide ? "max-w-2xl" : "max-w-md"} bg-card rounded-2xl shadow-xl border border-border p-6`}>
        {children}
      </div>
    </div>
  );
}
